import Stripe from "stripe";
import * as fs from "fs";
import * as path from "path";

// Extract Stripe Secret Key from .env
const envPath = path.resolve(process.cwd(), ".env");
const envContent = fs.readFileSync(envPath, "utf-8");
const match = envContent.match(/STRIPE_SECRET_KEY="([^"]+)"/);
const secretKey = match ? match[1] : null;

if (!secretKey) {
  console.error("STRIPE_SECRET_KEY not found in .env");
  process.exit(1);
}

const stripe = new Stripe(secretKey);

async function main() {
  console.log("Setting up Stripe Products and Prices...");

  // Create PRO Product
  const proProduct = await stripe.products.create({
    name: "FinanceFlow PRO",
    description: "Unlimited debts, AI Coach, spending tracker and priority support.",
  });

  const proMonthly = await stripe.prices.create({
    product: proProduct.id,
    unit_amount: 1200, // $12.00
    currency: "usd",
    recurring: { interval: "month" },
  });

  const proAnnual = await stripe.prices.create({
    product: proProduct.id,
    unit_amount: 9600, // $96.00
    currency: "usd",
    recurring: { interval: "year" },
  });

  // Create FAMILY Product
  const familyProduct = await stripe.products.create({
    name: "FinanceFlow FAMILY",
    description: "Up to 5 family accounts, shared goals, and joint debt tracking.",
  });

  const familyMonthly = await stripe.prices.create({
    product: familyProduct.id,
    unit_amount: 2200, // $22.00
    currency: "usd",
    recurring: { interval: "month" },
  });

  const familyAnnual = await stripe.prices.create({
    product: familyProduct.id,
    unit_amount: 17200, // $172.00
    currency: "usd",
    recurring: { interval: "year" },
  });

  console.log("Created successfully!");
  console.log("");
  console.log(`NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID="${proMonthly.id}"`);
  console.log(`NEXT_PUBLIC_STRIPE_PRO_ANNUAL_PRICE_ID="${proAnnual.id}"`);
  console.log(`NEXT_PUBLIC_STRIPE_FAMILY_MONTHLY_PRICE_ID="${familyMonthly.id}"`);
  console.log(`NEXT_PUBLIC_STRIPE_FAMILY_ANNUAL_PRICE_ID="${familyAnnual.id}"`);

  // Append to .env
  fs.appendFileSync(
    envPath,
    `\n# Stripe Prices\nNEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID="${proMonthly.id}"\nNEXT_PUBLIC_STRIPE_PRO_ANNUAL_PRICE_ID="${proAnnual.id}"\nNEXT_PUBLIC_STRIPE_FAMILY_MONTHLY_PRICE_ID="${familyMonthly.id}"\nNEXT_PUBLIC_STRIPE_FAMILY_ANNUAL_PRICE_ID="${familyAnnual.id}"\n`
  );
  
  console.log("Appended to .env file successfully.");
}

main().catch(console.error);
