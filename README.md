# World Wire — Firehose Prototype

Prototype frontend for a real-time reverse-chronological news firehose.

Quick start

1. Install dependencies

```bash
cd /workspaces/world-wire
npm install
```

2. Run dev server and dummy websocket

```bash
npm run start
```

This starts the dummy WebSocket server on `ws://localhost:8765` and the Vite dev server on port 5173.

What is implemented

- React + Vite prototype
- Tailwind CSS styling
- Virtualized feed via `react-virtuoso`
- Dummy WebSocket server streaming headlines
- Keyword filter, thumbnail toggle, connection status

Definition of Done coverage

- Frontend connects to dummy WebSocket and renders a list.
- Virtualization implemented to handle large lists.
- Headlines open in a new tab.
- Responsive layout and dark background supported.
# world-wire
A real-time, unfiltered global news aggregator. No algorithms, no ranking, no bias—just a raw chronological stream of headlines from around the world.
