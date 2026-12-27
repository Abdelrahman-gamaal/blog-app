import AppError from "../utils/AppError.js";
import jwt from "jsonwebtoken";
import { Op } from "sequelize";

import { revokedAccessToken, user, refreshToken } from "../models/index.js";

export const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. Check authorization header
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError("Authentication required", 401);
  }

  const token = authHeader.split(" ")[1];

  // 2. Verify access token
  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    throw new AppError("Invalid or expired access token", 401);
  }

  // 3. Validate required claims
  if (!decoded.id || !decoded.jti || !decoded.familyId) {
    throw new AppError("Invalid access token", 401);
  }

  // 4. Check access token blacklist
  const revokedAccess = await revokedAccessToken.findOne({
    where: {
      jti: decoded.jti,
    },
  });

  if (revokedAccess) {
    throw new AppError("Invalid or revoked access token", 401);
  }

  // 5. Check user existence
  const existingUser = await user.findOne({
    where: {
      id: decoded.id,
    },
  });

  if (!existingUser) {
    throw new AppError("Invalid or expired access token", 401);
  }

  // 6. Check active token family
  const activeSession = await refreshToken.findOne({
    where: {
      userId: decoded.id,
      familyId: decoded.familyId,
      revokedAt: null,
      expiresAt: {
        [Op.gt]: new Date(),
      },
    },
    attributes: ["id"],
  });

  if (!activeSession) {
    throw new AppError("Session expired or revoked", 401);
  }

  // 7. Attach authentication data
  req.user = existingUser;
  req.auth = decoded;

  next();
};
