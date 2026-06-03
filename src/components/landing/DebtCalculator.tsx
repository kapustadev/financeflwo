"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Calculator, ArrowRight } from "lucide-react";

export function DebtCalculator() {
  const [totalDebt, setTotalDebt] = useState<number>(10000);
  const [interestRate, setInterestRate] = useState<number>(15);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(500);

  // Simple calculation
  const monthlyRate = interestRate / 100 / 12;
  let monthsToPayoff = 0;
  let totalInterest = 0;

  if (monthlyPayment <= totalDebt * monthlyRate) {
    monthsToPayoff = -1; // Never pays off
  } else {
    monthsToPayoff =
      Math.log(monthlyPayment / (monthlyPayment - totalDebt * monthlyRate)) /
      Math.log(1 + monthlyRate);
    monthsToPayoff = Math.ceil(monthsToPayoff);
    totalInterest = monthsToPayoff * monthlyPayment - totalDebt;
  }

  return (
    <Card className="w-full max-w-xl mx-auto shadow-2xl shadow-indigo-100/50 border-0 bg-white/70 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-indigo-600" />
          See your payoff timeline
        </CardTitle>
        <CardDescription>Adjust the sliders to see how AI can help you save</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Total Debt ($)</Label>
              <span className="font-semibold text-slate-700">${totalDebt.toLocaleString()}</span>
            </div>
            <Slider
              value={[totalDebt]}
              max={100000}
              step={1000}
              onValueChange={(v) => setTotalDebt((v as number[])[0])}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Average Interest Rate (%)</Label>
              <span className="font-semibold text-slate-700">{interestRate}%</span>
            </div>
            <Slider
              value={[interestRate]}
              max={40}
              step={1}
              onValueChange={(v) => setInterestRate((v as number[])[0])}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>Monthly Payment ($)</Label>
              <span className="font-semibold text-slate-700">${monthlyPayment.toLocaleString()}</span>
            </div>
            <Slider
              value={[monthlyPayment]}
              max={5000}
              step={50}
              onValueChange={(v) => setMonthlyPayment((v as number[])[0])}
            />
          </div>
        </div>

        <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
          {monthsToPayoff === -1 ? (
            <div className="text-red-600 font-medium">Your monthly payment is too low to cover the interest!</div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-indigo-600/80 font-medium">Time to debt-free</div>
                <div className="text-2xl font-bold text-indigo-900">
                  {Math.floor(monthsToPayoff / 12)}y {monthsToPayoff % 12}m
                </div>
              </div>
              <div>
                <div className="text-sm text-indigo-600/80 font-medium">Total Interest Paid</div>
                <div className="text-2xl font-bold text-indigo-900">${Math.round(totalInterest).toLocaleString()}</div>
              </div>
            </div>
          )}
          <div className="mt-4 text-sm text-indigo-700 flex items-center gap-1 font-medium bg-white p-2 rounded-lg border border-indigo-100">
            <span>Our AI strategy could save you ~20% more</span>
            <ArrowRight className="w-4 h-4 ml-auto" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
