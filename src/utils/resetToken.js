import { randomBytes, createHash } from "node:crypto";

export const generateResetToken = () => {
  return randomBytes(32).toString("hex");
};

export const hashResetToken = (token) => {
  return createHash("sha256").update(token).digest("hex");
};
