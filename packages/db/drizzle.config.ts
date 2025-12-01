import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";

// Load the .env file from the root
dotenv.config({ path: "../../.env" });

export default defineConfig({
  schema: "./src/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
