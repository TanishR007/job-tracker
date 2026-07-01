import dotenv from "dotenv";
dotenv.config();

export const env = {
    PORT: process.env.PORT || 5000,
    JWT_SECRET: process.env.JWT_SECRET,
    DB_PORT: process.env.DB_PORT || 5432,
};