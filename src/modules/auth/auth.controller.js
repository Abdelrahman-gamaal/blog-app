import {
  signupService,
  signinService,
  refreshTokenService,
  logoutService,
  changePasswordService,
  forgetPasswordService,
  verifyResetOtpService,
  resetPasswordService,
} from "./auth.service.js";
import successResponse from "../../utils/successResponse.js";

// controllers

// sign up
export const signup = async (req, res) => {
  const result = await signupService(
    req.body.name,
    req.body.email,
    req.body.password,
  );
  successResponse(res, 201, result);
};

// sign in
export const signin = async (req, res) => {
  const result = await signinService(req.body.email, req.body.password);
  successResponse(res, 200, result.message, result.data);
};

export const refresh = async (req, res) => {
  const refreshTokenValue = req.headers["x-refresh-token"];

  const result = await refreshTokenService(refreshTokenValue);

  successResponse(res, 200, result.message, result.data);
};
export const logout = async (req, res) => {
  const refreshTokenValue = req.headers["x-refresh-token"];
  console.log("user id", req.user.id);

  const result = await logoutService(
    refreshTokenValue,
    req.user.id,
    req.auth.jti,
    req.auth.exp,
  );

  successResponse(res, 200, result);
};
export const changePassword = async (req, res) => {
  const result = await changePasswordService(
    req.user.id,
    req.body.current_password,
    req.body.new_password,
  );

  successResponse(res, 200, result);
};

export const forgetPassword = async (req, res) => {
  const email = req.body.email;
  const result = await forgetPasswordService(email);

  successResponse(res, 202, result);
};

export const verifyResetOtp = async (req, res) => {
  const { email, otp } = req.body;

  const result = await verifyResetOtpService(email, otp);

  successResponse(res, 200, result.message, {
    resetToken: result.resetToken,
  });
};

export const resetPassword = async (req, res) => {
  const { email, resetToken, newPassword } = req.body;

  const result = await resetPasswordService(email, resetToken, newPassword);

  successResponse(res, 200, result);
};
