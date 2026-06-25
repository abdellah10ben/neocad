export const env = {
	NODE_ENV: process.env.NODE_ENV,
	PORT: process.env.PORT,
	MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27017/neocad-testdb",
	DB_NAME: "neocad-testdb",
	JWT_SECRET: process.env.JWT_TOKEN_SECRET,
	JWT_LIFETIME: process.env.JWT_TOKEN_LIFETIME
};
