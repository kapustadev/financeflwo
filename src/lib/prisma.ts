import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

// Instantiate pg pool and adapter using Vercel's Supabase env vars if DATABASE_URL is missing
let connectionString = process.env.DATABASE_URL || process.env.POSTGRES_PRISMA_URL || "";
// Supabase pooler has self-signed cert issues with pg strict sslmode. We must disable strict verification.
connectionString = connectionString.replace("sslmode=require", "sslmode=no-verify");

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

export const prisma =
  globalForPrisma.prisma || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
