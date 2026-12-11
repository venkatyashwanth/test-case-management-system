import "dotenv/config";

const getRequiredValue = (name: string): string => {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

const getPort = (name: string, defaultValue: number): number => {
  const value = (process.env[name] ?? String(defaultValue)).trim();
  const port = Number(value);

  if (
    !/^\d+$/.test(value) ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    throw new Error(`${name} must be an integer between 1 and 65535`);
  }

  return port;
};

export const env = {
  port: getPort("PORT", 5000),
  database: {
    host: getRequiredValue("DB_HOST"),
    port: getPort("DB_PORT", 3306),
    user: getRequiredValue("DB_USER"),
    password: getRequiredValue("DB_PASSWORD"),
    name: getRequiredValue("DB_NAME"),
  },
};
