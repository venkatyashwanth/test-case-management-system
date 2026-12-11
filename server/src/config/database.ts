import { createPool } from "mysql2/promise";
import { env } from "./env.js";

export const databasePool = createPool({
  host: env.database.host,
  port: env.database.port,
  user: env.database.user,
  password: env.database.password,
  database: env.database.name,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export const verifyDatabaseConnection = async (): Promise<void> => {
  await databasePool.query("SELECT 1");
};
