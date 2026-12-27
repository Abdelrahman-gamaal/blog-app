import redis from "./redis.js";

async function connectRedis() {
  try {
    await redis.connect();

    const result = await redis.ping();

    console.log("Redis connection established successfully.");
    console.log("Redis response:", result);
  } catch (error) {
    console.error("Unable to connect to Redis:", error.message);

    process.exit(1);
  }
}

export default connectRedis;
