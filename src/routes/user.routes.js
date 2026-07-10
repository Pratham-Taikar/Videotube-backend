import { Router } from "express";
import {
	UserRegister,
	userLogin,
	userLogout,
	refreshAccessToken,
	ChangeCurrentPassword,
	GetCurrentUser,
	UpdateAccountDetail,
	UpdateUserAvatar,
	UpdateCoverImage,
	GetUserChannelProfile,
	getWatchHistory,
} from "../controllers/user.controllers.js";
import { uploadUsingMulter } from "../middlewares/multer.middleware.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { registerSchema, loginSchema, refreshTokenSchema, changePasswordSchema, updateAccountSchema } from "../validations/user.validation.js";
import rateLimit from "express-rate-limit";

const authLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 20,
	standardHeaders: true,
	legacyHeaders: false,
});

const userRouter =
	Router();

userRouter
	.route(
		"/register"
	)
	.post(
		uploadUsingMulter.fields(
			[
				{
					name: "avatar",
					maxCount: 1,
				},
				{
					name: "coverImage",
					maxCount: 1,
				},
			]
		),
		validateRequest(registerSchema),
		UserRegister
	);

userRouter
	.route(
		"/login"
	)
	.post(
		authLimiter,
		validateRequest(loginSchema),
		userLogin
	);

// secured routes
userRouter
	.route(
		"/logout"
	)
	.post(
		verifyJwt,
		userLogout
	);
userRouter
	.route(
		"/refreshToken"
	)
	.post(
		authLimiter,
		validateRequest(refreshTokenSchema),
		refreshAccessToken
	);

userRouter
	.route(
		"/changeCurrentPassword"
	)
	.post(
		verifyJwt,
		validateRequest(changePasswordSchema),
		ChangeCurrentPassword
	);

userRouter
	.route(
		"/getCurrentUser"
	)
	.get(
		verifyJwt,
		GetCurrentUser
	);

userRouter
	.route(
		"/updateAccountDetails"
	)
	.patch(
		verifyJwt,
		validateRequest(updateAccountSchema),
		UpdateAccountDetail
	);

userRouter
	.route(
		"/updateAvatarImage"
	)
	.patch(
		verifyJwt,
		uploadUsingMulter.single(
			"avatar"
		),
		UpdateUserAvatar
	);

userRouter
	.route(
		"/changeCoverImage"
	)
	.patch(
		verifyJwt,
		uploadUsingMulter.single(
			"coverImage"
		),
		UpdateCoverImage
	);

userRouter
	.route(
		"/channel/:username"
	)
	.get(
		verifyJwt,
		GetUserChannelProfile
	);

userRouter
	.route(
		"/getWatchHistory"
	)
	.get(
		verifyJwt,
		getWatchHistory
	);

export { userRouter };
