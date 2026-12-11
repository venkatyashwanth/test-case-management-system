import app from "./app.js";
import { env } from "./config/env.js";
import { verifyDatabaseConnection } from "./config/database.js";

const startServer = async (): Promise<void> => {
  try {
    await verifyDatabaseConnection();
    console.log("MySQL database connection established successfully.");

    app.listen(env.port, () => {
      console.log(`TCMS Backend running on port ${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start the backend:", error);
    process.exit(1);
  }
};

void startServer();