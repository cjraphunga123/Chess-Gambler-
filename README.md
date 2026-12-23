# Chess Gambler

Real-time online head-to-head chess MVP. Planned first release: private six-character rooms, White/Black player assignment, server-validated legal moves, live board updates, and a health endpoint.

## Run locally
- Node.js 20+
- `npm install`
- `npm start`
- Open `http://localhost:3000` in two browser windows/devices.
- Create a room on one device and join with the room code on the other.

## Deployment
Deploy as a Node web service (not a static site). Build command: `npm install`; start command: `npm start`; health check: `/health`.

## Safety and current scope
This initial release is for chess gameplay only. Coin purchases, deposits, wagers, entry fees, withdrawals and cash prizes are not implemented. They must not be enabled until the applicable South African and target-market gambling, payments, consumer-protection, tax, and age-verification requirements have been reviewed.

Before public launch, add persistent storage, authenticated accounts, reconnect recovery, matchmaking, rate limits, game clocks, audit logs and automated tests.
