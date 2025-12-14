import dotenv from "dotenv";
import { connectDB } from "./db/index.js";
import { app } from "./app.js";

dotenv.config(
	{
		path: "./.env",
	}
);

const port = process.env.PORT;

connectDB()
	.then((res) => {
			app.listen(port,() => {
					console.log(
						`The Server is running on DOMAIN : https://localhost:${port}`
					);
				});
			})
	.catch((err) => {
			throw err;
			console.log(
				"MongoDB connection failed ",
				err
			);
		});
