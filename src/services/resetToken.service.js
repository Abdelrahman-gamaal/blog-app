import redisClient from "../config/redis.js";

const CONSUME_RESET_TOKEN_SCRIPT = `
  local storedHash = redis.call("GET", KEYS[1])

  if not storedHash then
    return 0
  end

  if storedHash ~= ARGV[1] then
    return 0
  end

  redis.call("DEL", KEYS[1])

  return 1
`;

export const consumeResetToken = async (userId, resetTokenHash) => {
  const key = `reset-token:password-reset:${userId}`;

  const result = await redisClient.eval(CONSUME_RESET_TOKEN_SCRIPT, {
    keys: [key],
    arguments: [resetTokenHash],
  });

  return result === 1;
};
