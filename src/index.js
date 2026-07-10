import dotenv from "dotenv";
import { connectDB } from "./db/index.js";
import { app } from "./app.js";
import { connectRedis } from "./utils/redis.js";

dotenv.config({ path: "./.env" });

const port = process.env.PORT || 8000;

const startServer = async () => {
	try {
		await connectDB();
		await connectRedis();
		app.listen(port, () => {
			console.log(`The Server is running on DOMAIN : http://localhost:${port}`);
		});
	} catch (err) {
		console.error("Server startup failed", err);
		process.exit(1);
	}
};

startServer();
