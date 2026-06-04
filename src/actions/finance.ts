"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth";
import { revalidatePath } from "next/cache";

async function getUserId() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }
  return session.user.id as string;
}

export async function addDebt(data: {
  name: string;
  type: string;
  amount: number;
  interestRate: number;
  minimumPayment: number;
  dueDateDay?: number;
}) {
  const userId = await getUserId();
  
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { debts: true },
  });

  if (!user) throw new Error("User not found");

  const hasActiveSubscription = user.stripeCurrentPeriodEnd && user.stripeCurrentPeriodEnd.getTime() > Date.now();
  
  if (!hasActiveSubscription && user.debts.length >= 3) {
    throw new Error("Free plan is limited to 3 debts. Please upgrade to Pro.");
  }

  await prisma.debt.create({
    data: {
      ...data,
      userId,
    },
  });

  revalidatePath("/[locale]/(app)/dashboard", "page");
  return { success: true };
}

export async function addIncome(data: { name: string; amount: number }) {
  const userId = await getUserId();

  await prisma.income.create({
    data: {
      ...data,
      userId,
    },
  });

  revalidatePath("/[locale]/(app)/dashboard", "page");
  return { success: true };
}

export async function addExpense(data: { category: string; amount: number }) {
  const userId = await getUserId();

  await prisma.expense.create({
    data: {
      ...data,
      userId,
    },
  });

  revalidatePath("/[locale]/(app)/dashboard", "page");
  return { success: true };
}

export async function getDashboardData() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;
  const userId = session.user.id as string;

  const [debts, incomes, expenses] = await Promise.all([
    prisma.debt.findMany({ where: { userId } }),
    prisma.income.findMany({ where: { userId } }),
    prisma.expense.findMany({ where: { userId } }),
  ]);

  return {
    debts,
    incomes,
    expenses,
  };
}
