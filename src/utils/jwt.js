import jwt from "jsonwebtoken";
import crypto from "node:crypto";

// Access Token
export const generateAccessToken = (userId, familyId) => {
  return jwt.sign(
    {
      jti: crypto.randomUUID(),
      id: userId,
      familyId,
    },
    process.env.JWT_ACCESS_SECRET,
    {
      expiresIn: "15m",
    },
  );
};

// Refresh Token
export const genrateRefreshToken = (userId) => {
  return jwt.sign(
    {
      jti: crypto.randomUUID(),
      id: userId,
    },
    process.env.JWT_REFRESH_SECRET,
    {
      expiresIn: "7d",
    },
  );
};
