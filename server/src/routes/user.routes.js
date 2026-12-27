import { Router } from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
  changeCurrentPassword,
  currentUser,
  updateProfileDetails,
} from "../controllers/user.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  changePasswordSchema,
  updateProfileSchema,
} from "../validators/auth.validator.js";

const router = Router();

router.route("/register").post(validate({ body: registerSchema }), registerUser);
router.route("/login").post(validate({ body: loginSchema }), loginUser);
router
  .route("/refresh-token")
  .post(validate({ body: refreshTokenSchema }), refreshAccessToken);

router.route("/logout").post(verifyJWT, logoutUser);
router.route("/current-user").get(verifyJWT, currentUser);
router
  .route("/change-password")
  .patch(verifyJWT, validate({ body: changePasswordSchema }), changeCurrentPassword);
router
  .route("/update-profile")
  .patch(verifyJWT, validate({ body: updateProfileSchema }), updateProfileDetails);

export default router;
