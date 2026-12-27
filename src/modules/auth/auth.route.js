import { Router } from "express";
const authRouter = Router();

import {
  signupSchema,
  signInSchema,
  changePasswordSchema,
  emailSchema,
  verifyResetOtpSchema,
  resetPasswordSchema,
} from "./auth.validation.js";
import { validate } from "../../middleware/validate.middleware.js";
import {
  signup,
  signin,
  refresh,
  logout,
  changePassword,
  forgetPassword,
  verifyResetOtp,
  resetPassword,
} from "./auth.controller.js";
import { authenticate } from "../../middleware/authenticate.middleware.js";
import { authorizedMiddleware } from "../../middleware/authorized.middleware.js";
//==============================================================

authRouter.post("/signup", validate(signupSchema), signup);
authRouter.post("/signin", validate(signInSchema), signin);
authRouter.post("/refresh", refresh);
authRouter.post("/logout", authenticate, logout);
authRouter.patch(
  "/change-password",
  authenticate,
  validate(changePasswordSchema),
  changePassword,
);

authRouter.post("/forgot-password", validate(emailSchema), forgetPassword);
authRouter.post(
  "/verify-reset-otp",
  validate(verifyResetOtpSchema),
  verifyResetOtp,
);
authRouter.post(
  "/reset-password",
  validate(resetPasswordSchema),
  resetPassword,
);
authRouter.get(
  "/test-authorization",
  authenticate,
  authorizedMiddleware("delete_post_invalid"),
  (req, res) => {
    return res.status(200).json({
      success: true,
      message: "Authorization passed successfully",
    });
  },
);

export default authRouter;
