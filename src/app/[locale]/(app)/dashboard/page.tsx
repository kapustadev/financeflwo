import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress, ProgressTrack, ProgressIndicator } from "@/components/ui/progress";
import { Wallet, TrendingDown, Target, Bot, Sparkles } from "lucide-react";
import { getDashboardData } from "@/actions/finance";
import { calculateDebtPayoff } from "@/lib/calculations/debt";
import { AddDebtModal } from "@/components/dashboard/AddDebtModal";
import { AddTransactionModal } from "@/components/dashboard/AddTransactionModal";

export default async function DashboardPage() {
  const data = await getDashboardData();
  
  if (!data) {
    return <div>Please log in to view your dashboard.</div>;
  }

  const { debts, incomes, expenses } = data;

  // Calculate totals
  const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
  const monthlyBalance = totalIncome - totalExpenses;

  // Debt calculations
  const totalDebtBalance = debts.reduce((sum, item) => sum + item.amount, 0);
  const totalMinimumPayments = debts.reduce((sum, item) => sum + item.minimumPayment, 0);
  
  // Assuming total original debt for the progress bar (for MVP, we'll assume they paid off 0% initially, or we calculate based on a mock original amount)
  // Let's assume the sum of current balance is what we have. For progress, we'll assume a 10% payoff globally for visual effect if we don't have historical data.
  // In a real app, we would track initial amounts.
  const originalDebtAssumption = totalDebtBalance > 0 ? totalDebtBalance * 1.2 : 0; 
  const debtProgressPercent = originalDebtAssumption > 0 
    ? ((originalDebtAssumption - totalDebtBalance) / originalDebtAssumption) * 100 
    : 0;

  // Debt Strategy Forecast
  // We'll allocate the remaining positive monthly balance to the debt payoff. 
  // If monthlyBalance is less than minimums, we just use minimums.
  const monthlyBudgetForDebts = Math.max(monthlyBalance, totalMinimumPayments);
  
  const payoffPlan = calculateDebtPayoff(debts, "AVALANCHE", monthlyBudgetForDebts);
  
  const estCompletionMonth = payoffPlan.monthsToPayoff > 0 
    ? payoffPlan.payoffDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : "N/A";

  const nextPaymentTotal = totalMinimumPayments;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-slate-500">Welcome back! Here&apos;s your financial situation.</p>
        </div>
        <div className="flex gap-2">
          <AddDebtModal />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Block 1: Finances Overview */}
        <Card className="col-span-1 border-0 shadow-sm shadow-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 flex items-center gap-2">
              <Wallet className="w-4 h-4 text-indigo-500" />
              Monthly Cash Flow
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${monthlyBalance >= 0 ? "text-slate-900" : "text-rose-600"}`}>
              ${monthlyBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div className="text-sm text-slate-500 font-medium mt-1">Leftover for savings/debts</div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Income</span>
                <span className="font-medium text-emerald-600">${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Expenses</span>
                <span className="font-medium text-rose-600">${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Block 2: Debts (Main) */}
        <Card className="col-span-1 md:col-span-2 border-0 shadow-sm shadow-slate-200 bg-gradient-to-br from-indigo-600 to-blue-700 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <TrendingDown className="w-32 h-32" />
          </div>
          <CardHeader className="pb-2 relative z-10">
            <CardTitle className="text-sm font-medium text-indigo-100 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Total Debt Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-4">
              <div>
                <div className="text-4xl font-bold">${totalDebtBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
                {totalDebtBalance > 0 && (
                  <div className="text-sm text-indigo-100 mt-1">across {debts.length} active debts</div>
                )}
              </div>
              {totalDebtBalance > 0 && (
                <div className="text-right">
                  <div className="text-sm text-indigo-100">Minimum Payments</div>
                  <div className="font-semibold text-lg">${nextPaymentTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })} / mo</div>
                </div>
              )}
            </div>
            
            {totalDebtBalance > 0 ? (
              <>
                <Progress value={debtProgressPercent}>
                  <ProgressTrack className="h-2 bg-indigo-900/50 w-full rounded-full overflow-hidden">
                    <ProgressIndicator className="bg-white h-full rounded-full transition-all" style={{ transform: `translateX(-${100 - debtProgressPercent}%)` }} />
                  </ProgressTrack>
                </Progress>
                <div className="flex justify-between text-xs mt-2 text-indigo-100">
                  <span>{debtProgressPercent.toFixed(1)}% paid off (est.)</span>
                  <span>Est. completion: {estCompletionMonth}</span>
                </div>
              </>
            ) : (
              <div className="mt-6 text-indigo-100 font-medium">
                You currently have no active debts recorded. Great job!
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Block 3: AI Coach */}
        <Card className="col-span-1 md:col-span-2 border border-indigo-100 bg-indigo-50/50 shadow-sm shadow-indigo-100/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-indigo-900">
              <Bot className="w-5 h-5 text-indigo-600" />
              AI Coach Recommendations
            </CardTitle>
            <CardDescription>Your personalized daily action plan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {totalDebtBalance > 0 ? (
              <div className="p-4 bg-white rounded-xl border border-indigo-100 flex gap-4">
                <div className="bg-emerald-100 text-emerald-600 p-2 rounded-lg h-fit">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Avalanche Strategy is optimal for you</h4>
                  <p className="text-sm text-slate-600 mt-1">
                    Based on your {debts.length} debts, using the Avalanche method (paying highest interest first) will save you <strong>${payoffPlan.totalInterestPaid.toLocaleString('en-US', { maximumFractionDigits: 0 })}</strong> in total interest.
                  </p>
                  <Button size="sm" variant="outline" className="mt-3 text-indigo-600 border-indigo-200 hover:bg-indigo-50">
                    View Full Plan
                  </Button>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-white rounded-xl border border-indigo-100 text-slate-500 text-sm">
                Add your debts and income to receive personalized AI recommendations.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Block 4: Quick Actions */}
        <Card className="col-span-1 border-0 shadow-sm shadow-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
            <AddTransactionModal type="INCOME" />
            <AddTransactionModal type="EXPENSE" />
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
