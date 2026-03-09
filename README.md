# Starseeker

Browser-based 3D multiplayer space game built with `Vite + Three.js` on the client and `Node.js + ws` on the server.

## What is already in this build
- server-authoritative flight and multiplayer
- bonuses, cargo deposit loop, stations, party/private rooms
- world events: hotspots, comet, anomaly
- asteroid mining, resources, progression, contracts, multiple bases
- ambient music and procedural SFX

## Local development
```bash
npm install
npm run dev
```

Client:
- [http://localhost:5173](http://localhost:5173)

Server:
- `ws://localhost:8081`

## Production build
```bash
npm run build
npm run start
```

In production the Node server:
- serves `client/dist`
- exposes WebSocket on `/ws`

That means one deployed Node service is enough for the whole game if `client/dist` exists.

## GitHub -> internet deployment
Recommended simplest path:
1. Push this repository to GitHub.
2. Deploy the repo as a Node web service on Render / Railway / Fly.io / VPS.
3. The service should run:
   - build: `npm install && npm run build`
   - start: `npm run start`

The client will then be served by the same Node process, and the browser will connect to `wss://<your-domain>/ws` automatically.

## Audio credits
- `client/public/audio/music/gameplay-calm-ambient-1.mp3`
  - source: OpenGameArt, "Calm Ambient 1 (Synthwave 4k)"
- `client/public/audio/music/gameplay-ambient-relaxing-loop.ogg`
  - source: OpenGameArt, "Ambient Relaxing Loop"
- `client/public/audio/music/preflight-spacyloop.ogg`
  - source: OpenGameArt, "SpacyLoop"

Keep the original author/license notes from the source pages when publishing the public build or repository.

## Documentation
Full project and manual QA notes:
- [Documentation.md](./Documentation.md)
