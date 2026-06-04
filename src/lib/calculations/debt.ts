import { Debt } from "@prisma/client";

export type PayoffStrategy = "SNOWBALL" | "AVALANCHE";

export interface PayoffMonth {
  monthIndex: number;
  date: Date;
  totalPaidThisMonth: number;
  totalInterestPaidThisMonth: number;
  remainingBalances: Record<string, number>;
  totalRemainingBalance: number;
}

export interface PayoffPlan {
  strategy: PayoffStrategy;
  monthsToPayoff: number;
  totalInterestPaid: number;
  payoffDate: Date;
  schedule: PayoffMonth[];
}

/**
 * Calculates the payoff schedule for a list of debts given a specific strategy and a total monthly budget.
 * SNOWBALL: Lowest balance first
 * AVALANCHE: Highest interest rate first
 */
export function calculateDebtPayoff(
  debts: Debt[],
  strategy: PayoffStrategy,
  monthlyBudget: number
): PayoffPlan {
  if (!debts || debts.length === 0) {
    return {
      strategy,
      monthsToPayoff: 0,
      totalInterestPaid: 0,
      payoffDate: new Date(),
      schedule: [],
    };
  }

  // Clone debts to avoid mutating original
  let currentDebts = debts.map((d) => ({
    id: d.id,
    balance: d.amount,
    rate: d.interestRate / 100 / 12, // Monthly interest rate
    minPayment: d.minimumPayment,
  }));

  const totalMinimumPayments = currentDebts.reduce((sum, d) => sum + d.minPayment, 0);
  
  // If budget is less than minimums, we can't mathematically pay it off without default, 
  // so we'll just assume they pay the minimums exactly (budget = minimums) to avoid infinite loops,
  // or we throw an error. For simplicity, we clamp the budget.
  const actualBudget = Math.max(monthlyBudget, totalMinimumPayments);

  const schedule: PayoffMonth[] = [];
  let totalInterestPaid = 0;
  let monthIndex = 0;
  let currentDate = new Date();

  // Sort function based on strategy
  const sortDebts = (a: any, b: any) => {
    if (strategy === "SNOWBALL") {
      return a.balance - b.balance; // Lowest balance first
    } else {
      return b.rate - a.rate; // Highest interest first
    }
  };

  while (currentDebts.length > 0 && monthIndex < 1200) { // Max 100 years to prevent infinite loop
    monthIndex++;
    currentDate = new Date(currentDate.setMonth(currentDate.getMonth() + 1));
    
    let totalPaidThisMonth = 0;
    let totalInterestPaidThisMonth = 0;
    let extraPaymentAvailable = actualBudget;

    // Sort active debts according to strategy
    currentDebts.sort(sortDebts);

    // 1. Charge interest and pay minimums
    for (let i = 0; i < currentDebts.length; i++) {
      const debt = currentDebts[i];
      
      const interestCharge = debt.balance * debt.rate;
      totalInterestPaidThisMonth += interestCharge;
      totalInterestPaid += interestCharge;
      
      debt.balance += interestCharge;

      // Minimum payment for this debt
      let payment = Math.min(debt.minPayment, debt.balance);
      debt.balance -= payment;
      totalPaidThisMonth += payment;
      extraPaymentAvailable -= payment;
    }

    // 2. Apply extra payments according to strategy priority
    for (let i = 0; i < currentDebts.length; i++) {
      const debt = currentDebts[i];
      if (extraPaymentAvailable > 0 && debt.balance > 0) {
        let payment = Math.min(extraPaymentAvailable, debt.balance);
        debt.balance -= payment;
        totalPaidThisMonth += payment;
        extraPaymentAvailable -= payment;
      }
    }

    // Filter out paid off debts
    currentDebts = currentDebts.filter((d) => d.balance > 0.01);

    const remainingBalances: Record<string, number> = {};
    let totalRemainingBalance = 0;
    currentDebts.forEach((d) => {
      remainingBalances[d.id] = d.balance;
      totalRemainingBalance += d.balance;
    });

    schedule.push({
      monthIndex,
      date: new Date(currentDate),
      totalPaidThisMonth,
      totalInterestPaidThisMonth,
      remainingBalances,
      totalRemainingBalance,
    });
  }

  return {
    strategy,
    monthsToPayoff: monthIndex,
    totalInterestPaid,
    payoffDate: currentDate,
    schedule,
  };
}
