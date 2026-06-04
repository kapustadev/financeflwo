import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Pooled connection (PgBouncer) — used by Prisma Client for queries
    url: process.env["DATABASE_URL"] || process.env["POSTGRES_PRISMA_URL"],
  },
});
