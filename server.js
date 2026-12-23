const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { Chess } = require("chess.js");
const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
const rooms = new Map();
app.use(express.static("public"));
app.get("/health", (_req, res) => res.json({ ok: true, service: "chess-gambler" }));
function snapshot(room) { return { code: room.code, players: room.players.map(p => ({ name: p.name, color: p.color })), fen: room.game.fen(), pgn: room.game.pgn(), status: room.status }; }
function makeCode() { const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let code; do { code = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join(""); } while (rooms.has(code)); return code; }
function leave(socket) { const code = socket.data.roomCode; if (!code) return; const room = rooms.get(code); if (room) { room.players = room.players.filter(p => p.id !== socket.id); if (!room.players.length) rooms.delete(code); else { room.status = "waiting"; io.to(code).emit("room:update", snapshot(room)); } } socket.leave(code); socket.data.roomCode = null; }
io.on("connection", socket => {
 socket.on("room:create", (data = {}, done = () => {}) => { leave(socket); const code = makeCode(); const room = { code, game: new Chess(), players: [{ id: socket.id, name: String(data.name || "White").slice(0, 24), color: "w" }], status: "waiting" }; rooms.set(code, room); socket.join(code); socket.data.roomCode = code; done({ ok: true, room: snapshot(room), color: "w" }); });
 socket.on("room:join", (data = {}, done = () => {}) => { const code = String(data.code || "").trim().toUpperCase(); const room = rooms.get(code); if (!room) return done({ ok: false, error: "Room not found." }); if (room.players.length >= 2) return done({ ok: false, error: "Room is full." }); leave(socket); room.players.push({ id: socket.id, name: String(data.name || "Black").slice(0, 24), color: "b" }); room.status = "playing"; socket.join(code); socket.data.roomCode = code; io.to(code).emit("room:update", snapshot(room)); done({ ok: true, room: snapshot(room), color: "b" }); });
 socket.on("game:move", (data = {}, done = () => {}) => { const room = rooms.get(socket.data.roomCode); if (!room || room.status !== "playing") return done({ ok: false, error: "Waiting for a second player." }); const player = room.players.find(p => p.id === socket.id); if (!player || room.game.turn() !== player.color) return done({ ok: false, error: "It is not your turn." }); try { const move = room.game.move({ from: data.from, to: data.to, promotion: data.promotion || "q" }); if (!move) return done({ ok: false, error: "Illegal move." }); const result = room.game.isCheckmate() ? (room.game.turn() === "w" ? "Black wins by checkmate" : "White wins by checkmate") : room.game.isDraw() ? "Draw" : null; io.to(room.code).emit("game:state", { ...snapshot(room), lastMove: { from: move.from, to: move.to, san: move.san }, gameOver: room.game.isGameOver(), result }); done({ ok: true }); } catch (_) { done({ ok: false, error: "Invalid move." }); } });
 socket.on("disconnect", () => leave(socket));
});
server.listen(PORT, () => console.log("Chess Gambler listening on " + PORT));
