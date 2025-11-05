import { config } from "dotenv";
import { PrismaClient } from "../generated/prisma/client";
import { join, resolve } from "path";
import { existsSync } from "fs";

// Find .env file by walking up the directory tree
const findEnvFile = (): string | undefined => {
  let currentDir = process.cwd();
  const root = resolve(currentDir, "/");
  
  while (currentDir !== root) {
    const envPath = join(currentDir, ".env");
    if (existsSync(envPath)) {
      return envPath;
    }
    currentDir = resolve(currentDir, "..");
  }
  
  return undefined;
};

// Load environment variables from .env file
const envPath = findEnvFile();
if (envPath) {
  config({ path: envPath });
} else {
  // Fallback: try loading from current directory
  config({ path: ".env" });
}

// Verify DATABASE_URL is loaded before creating client
if (!process.env.DATABASE_URL) {
  console.warn("Warning: DATABASE_URL not found in environment variables");
}

export const client = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
});   