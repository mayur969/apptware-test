

import http from "http";
import app from "./app";
import { env } from "../env";
import { connectToDatabase } from "./lib/db";

// Connect to DBs
connectToDatabase();

console.log(env.PORT)
const port = env.PORT || 8000;

// Create HTTP server
const server = http.createServer(app);


// Start listening
server.listen(port, '0.0.0.0', () => {
  console.log(`Server running at http://localhost:${port}`);
});


// Graceful shutdown
const shutdown = async (signal: string) => {
  server.close(() => {
    console.log("HTTP server closed.");
    process.exit(0);
  });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
