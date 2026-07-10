import { z } from "zod";

export const registerSchema = z.object({
	body: z.object({
		fullName: z.string().trim().min(2, "Full name is required"),
		email: z.string().trim().email("A valid email is required"),
		username: z.string().trim().min(3, "Username must be at least 3 characters").max(20).regex(/^[a-z0-9_]+$/, "Username can contain lowercase letters, numbers, and underscores"),
		password: z.string().min(8, "Password must be at least 8 characters"),
	}).strict(),
});

export const loginSchema = z.object({
	body: z.object({
		email: z.string().trim().optional(),
		username: z.string().trim().optional(),
		password: z.string().min(1, "Password is required"),
	}).refine((data) => data.email || data.username, {
		message: "Username or email is required",
		path: ["email"],
	}),
});

export const refreshTokenSchema = z.object({
	body: z.object({
		refreshToken: z.string().min(1, "Refresh token is required"),
	}),
});

export const changePasswordSchema = z.object({
	body: z.object({
		oldPassword: z.string().min(1, "Current password is required"),
		newPassword: z.string().min(8, "New password must be at least 8 characters"),
		confPassword: z.string().min(1, "Please confirm your new password"),
	}).refine((data) => data.newPassword === data.confPassword, {
		message: "Passwords do not match",
		path: ["confPassword"],
	}),
});

export const updateAccountSchema = z.object({
	body: z.object({
		fullName: z.string().trim().min(2, "Full name is required"),
		email: z.string().trim().email("A valid email is required"),
	}).strict(),
});
