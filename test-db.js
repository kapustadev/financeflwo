require("dotenv/config");
const { Pool } = require("pg");
const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("@prisma/client");

async function main() {
  try {
    let connectionString = process.env.DATABASE_URL || process.env.POSTGRES_PRISMA_URL;
    // Fix pg SSL connection issue
    connectionString = connectionString.replace("sslmode=require", "sslmode=no-verify");

    console.log("Using URL:", connectionString);
    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);
    const prisma = new PrismaClient({ adapter });

    console.log("Connecting...");
    const existingUser = await prisma.user.findFirst();
    console.log("First user:", existingUser);
    process.exit(0);
  } catch (e) {
    console.error("Prisma error:", e);
    process.exit(1);
  }
}
main();
