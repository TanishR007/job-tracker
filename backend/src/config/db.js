import { Pool } from "pg";
import { env } from "./env.js";



const pool = new Pool({
    host: "localhost",
    port: env.DB_PORT,
    database: "carrerpilot",
    user: "postgres",
    password: "admin",
});

export default pool;