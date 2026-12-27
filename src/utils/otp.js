import { randomInt, createHmac } from "node:crypto";
import env from "../config/env.js";

export const generateOTP = () => {
  return randomInt(0, 1000000).toString().padStart(6, "0");
};

export const hashOTP = (otp, userId, purpose) => {
  const secretKey = Buffer.from(env.otp.secret, "hex");

  const data = JSON.stringify([String(userId), purpose, otp]);

  const hmac = createHmac("sha256", secretKey);

  hmac.update(data);

  const result = hmac.digest("hex");

  return result;
};
