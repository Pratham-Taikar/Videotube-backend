import { Redis } from "ioredis";

let redisClient = null;

export const getRedisClient = () => {
	if (!redisClient && process.env.REDIS_URL) {
		redisClient = new Redis(process.env.REDIS_URL, {
			lazyConnect: true,
			maxRetriesPerRequest: 3,
		});
	}

	return redisClient;
};

export const connectRedis = async () => {
	const client = getRedisClient();
	if (!client) return null;

	if (client.status !== "ready") {
		await client.connect();
	}

	return client;
};

export const getCache = async (key) => {
	const client = await connectRedis();
	if (!client) return null;

	const value = await client.get(key);
	return value ? JSON.parse(value) : null;
};

export const setCache = async (key, value, ttlSeconds = 300) => {
	const client = await connectRedis();
	if (!client) return false;

	await client.set(key, JSON.stringify(value), "EX", ttlSeconds);
	return true;
};

export const deleteCache = async (key) => {
	const client = await connectRedis();
	if (!client) return false;

	await client.del(key);
	return true;
};
