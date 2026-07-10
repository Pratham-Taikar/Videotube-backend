import { ApiError } from "../utils/ApiError.js";

export const notFoundHandler = (req, res, next) => {
	next(new ApiError(404, `Route ${req.originalUrl} not found`));
};

export const errorHandler = (err, req, res, next) => {
	console.error(`[${req.method}] ${req.originalUrl}`, err);

	if (err instanceof ApiError) {
		return res.status(err.statusCode).json({
			success: false,
			message: err.message,
			errors: err.errors,
			data: null,
		});
	}

	if (err.name === "CastError") {
		return res.status(400).json({
			success: false,
			message: "Invalid resource identifier",
			errors: [err.message],
			data: null,
		});
	}

	if (err.code === 11000) {
		return res.status(409).json({
			success: false,
			message: "Duplicate field value entered",
			errors: [err.message],
			data: null,
		});
	}

	if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
		return res.status(401).json({
			success: false,
			message: "Invalid or expired token",
			errors: [err.message],
			data: null,
		});
	}

	return res.status(500).json({
		success: false,
		message: "Internal server error",
		errors: [],
		data: null,
	});
};
