"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress, ProgressTrack, ProgressIndicator } from "@/components/ui/progress";
import { Plus, Wallet, TrendingDown, Target, Bot, CreditCard, Sparkles } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-slate-500">Welcome back! Here&apos;s your financial situation.</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Debt
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Block 1: Finances Overview */}
        <Card className="col-span-1 border-0 shadow-sm shadow-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 flex items-center gap-2">
              <Wallet className="w-4 h-4 text-indigo-500" />
              Monthly Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">$1,250</div>
            <div className="text-sm text-emerald-600 font-medium mt-1">+15% from last month</div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Income</span>
                <span className="font-medium">$5,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Expenses</span>
                <span className="font-medium">$3,750</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Block 2: Debts (Main) */}
        <Card className="col-span-1 md:col-span-2 border-0 shadow-sm shadow-slate-200 bg-gradient-to-br from-indigo-600 to-blue-700 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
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
                <div className="text-4xl font-bold">$12,450</div>
                <div className="text-sm text-indigo-100 mt-1">out of $15,000 originally</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-indigo-100">Next payment</div>
                <div className="font-semibold text-lg">Oct 15 ($450)</div>
              </div>
            </div>
            <Progress value={17}>
              <ProgressTrack className="h-2 bg-indigo-900/50 w-full">
                <ProgressIndicator className="bg-white" />
              </ProgressTrack>
            </Progress>
            <div className="flex justify-between text-xs mt-2 text-indigo-100">
              <span>17% paid off</span>
              <span>Est. completion: Mar 2028</span>
            </div>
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
            <div className="p-4 bg-white rounded-xl border border-indigo-100 flex gap-4">
              <div className="bg-emerald-100 text-emerald-600 p-2 rounded-lg h-fit">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">Pay extra $50 towards Credit Card</h4>
                <p className="text-sm text-slate-600 mt-1">
                  By reallocating your entertainment budget this week, you can save $120 in total interest and finish 1 month earlier.
                </p>
                <Button size="sm" variant="outline" className="mt-3 text-indigo-600 border-indigo-200 hover:bg-indigo-50">
                  Apply Strategy
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Block 4: Quick Actions */}
        <Card className="col-span-1 border-0 shadow-sm shadow-slate-200">
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
            <Button variant="outline" className="justify-start h-12 border-slate-200 hover:bg-slate-50 hover:text-slate-900">
              <CreditCard className="w-4 h-4 mr-3 text-indigo-500" />
              Add new debt
            </Button>
            <Button variant="outline" className="justify-start h-12 border-slate-200 hover:bg-slate-50 hover:text-slate-900">
              <TrendingDown className="w-4 h-4 mr-3 text-rose-500" />
              Log expense
            </Button>
            <Button variant="outline" className="justify-start h-12 border-slate-200 hover:bg-slate-50 hover:text-slate-900">
              <Wallet className="w-4 h-4 mr-3 text-emerald-500" />
              Log income
            </Button>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
