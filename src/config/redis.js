import { createClient } from "redis";
import env from "./env.js";

let hasConnected = false;

const redis = createClient({
  url: env.redis.url,

  disableOfflineQueue: true,

  socket: {
    connectTimeout: 5000,

    reconnectStrategy: (retries) => {
      // Startup phase
      if (!hasConnected && retries >= 5) {
        return new Error("Redis startup connection failed");
      }

      // Exponential Backoff + Jitter
      const delay = Math.min(1000 * 2 ** retries, 30000);
      const jitter = Math.floor(Math.random() * 500);

      return delay + jitter;
    },
  },
});

redis.on("ready", () => {
  hasConnected = true;
  console.log("Redis is ready.");
});

redis.on("error", (error) => {
  console.error("Redis Client Error:", error.message);
});

redis.on("reconnecting", () => {
  console.log("Attempting to reconnect to Redis...");
});

export default redis;
