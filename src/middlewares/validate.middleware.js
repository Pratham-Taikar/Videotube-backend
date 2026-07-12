import { ZodError } from "zod";
import { ApiError } from "../utils/ApiError.js";

export const validateRequest = (schema) => async (req, res, next) => {
	try {
		const validated = await schema.parseAsync({
			body: req.body,
			query: req.query,
			params: req.params,
		});

		req.body = validated.body ?? req.body;
		if (validated.query) {
			req.validatedQuery = validated.query;
		}
		req.params = validated.params ?? req.params;
		next();
	} catch (error) {
		if (error instanceof ZodError) {
			return next(new ApiError(400, "Validation failed", error.errors));
		}
		next(error);
	}
};
