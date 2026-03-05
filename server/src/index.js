const WebSocket = require("ws");

const PORT = 8081;
const wss = new WebSocket.Server({ port: PORT });

console.log(`[server] WebSocket server is running on ws://localhost:${PORT}`);

wss.on("connection", (socket, request) => {
  const clientAddress = request.socket.remoteAddress || "unknown";
  console.log(`[server] client connected from ${clientAddress}`);

  socket.send("hello");

  socket.on("close", () => {
    console.log(`[server] client disconnected from ${clientAddress}`);
  });
});

process.on("SIGINT", () => {
  console.log("[server] shutting down...");
  wss.close(() => process.exit(0));
});

