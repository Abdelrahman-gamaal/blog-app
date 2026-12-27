import redisClient from "../config/redis.js";

const OTP_TTL = 300;
const COOLDOWN_TTL = 60;
const MAX_ATTEMPTS = 5;
const RESET_TOKEN_TTL = 600;
const STORE_OTP_SCRIPT = `
  if redis.call("EXISTS", KEYS[2]) == 1 then
    return 0
  end

  redis.call("HSET", KEYS[1],
    "hash", ARGV[1],
    "attempts", 0
  )

  redis.call("EXPIRE", KEYS[1], ARGV[2])

  redis.call("SET", KEYS[2], "1", "EX", ARGV[3])

  return 1
`;

export const storeOTP = async (userId, purpose, otpHash) => {
  const otpKey = `otp:${purpose}:${userId}`;
  const cooldownKey = `otp:${purpose}:cooldown:${userId}`;

  const result = await redisClient.eval(STORE_OTP_SCRIPT, {
    keys: [otpKey, cooldownKey],
    arguments: [otpHash, String(OTP_TTL), String(COOLDOWN_TTL)],
  });

  return result === 1;
};

const VERIFY_OTP_SCRIPT = `
  local storedHash = redis.call("HGET", KEYS[1], "hash")

  if not storedHash then
    return 0
  end

  if storedHash ~= ARGV[1] then
    local attempts = redis.call("HINCRBY", KEYS[1], "attempts", 1)

    if attempts >= tonumber(ARGV[2]) then
      redis.call("DEL", KEYS[1])
    end

    return 0
  end

  redis.call("SET", KEYS[2], ARGV[3], "EX", ARGV[4])

  redis.call("DEL", KEYS[1])

  return 1
`;

export const verifyOTP = async (userId, purpose, otpHash, resetTokenHash) => {
  const otpKey = `otp:${purpose}:${userId}`;
  const resetTokenKey = `reset-token:${purpose}:${userId}`;

  const result = await redisClient.eval(VERIFY_OTP_SCRIPT, {
    keys: [otpKey, resetTokenKey],

    arguments: [
      otpHash,
      String(MAX_ATTEMPTS),
      resetTokenHash,
      String(RESET_TOKEN_TTL),
    ],
  });

  return result === 1;
};
