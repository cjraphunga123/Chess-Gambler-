# Chess Gambler

A real-time online head-to-head chess MVP with private six-character rooms, White/Black player assignment, server-validated legal moves, live board updates, and a health endpoint.

## Run locally
- Node.js 20+
- `npm install`
- `npm start`
- Open `http://localhost:3000` in two browser windows/devices.
- Create a room on one device and join with the room code on the other.

## Deploy
Deploy as a Node web service (not a static site). Build command: `npm install`; start command: `npm start`; health check path: `/health`.

## Implemented
- Black-and-gold responsive interface and interactive chessboard.
- Private room creation and joining using a six-character code.
- Two-player assignment (White/Black) and server-side legal move validation.
- Live room/game state broadcast through Socket.IO.

## Limitations before public launch
Rooms and games are in server memory and are lost on restart. There are no user accounts, durable game history, reconnect recovery, matchmaking queue, game clocks, chat, rate limits, monitoring or automated tests yet. Add these before a public production launch.

This release is for chess gameplay only. Coin purchases, deposits, wagers, entry fees, withdrawals and cash prizes are not implemented. Do not enable paid competitions until South African and each target market's applicable gambling, payments, consumer-protection, tax and age-verification requirements have been reviewed.
