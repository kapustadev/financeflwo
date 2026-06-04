"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { addIncome, addExpense } from "@/actions/finance";
import { Wallet, TrendingDown } from "lucide-react";

interface AddTransactionModalProps {
  type: "INCOME" | "EXPENSE";
}

export function AddTransactionModal({ type }: AddTransactionModalProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const isIncome = type === "INCOME";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isIncome) {
        await addIncome({ name, amount: parseFloat(amount) });
      } else {
        await addExpense({ category: name, amount: parseFloat(amount) });
      }
      setOpen(false);
      setName("");
      setAmount("");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          isIncome ? (
            <Button variant="outline" className="justify-start h-12 border-slate-200 hover:bg-slate-50 hover:text-slate-900 shadow-sm">
              <Wallet className="w-4 h-4 mr-3 text-emerald-500" />
              Log income
            </Button>
          ) : (
            <Button variant="outline" className="justify-start h-12 border-slate-200 hover:bg-slate-50 hover:text-slate-900 shadow-sm">
              <TrendingDown className="w-4 h-4 mr-3 text-rose-500" />
              Log expense
            </Button>
          )
        }
      />
      <DialogContent className="sm:max-w-[400px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {isIncome ? "Add Income" : "Add Expense"}
          </DialogTitle>
          <DialogDescription>
            {isIncome 
              ? "Track your earnings to see your real cash flow." 
              : "Track your spending to see where your money goes."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="name">{isIncome ? "Source" : "Category"}</Label>
            <Input 
              id="name" 
              placeholder={isIncome ? "e.g. Salary, Side Hustle" : "e.g. Groceries, Rent"} 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="amount">Amount ($)</Label>
            <Input 
              id="amount" 
              type="number" 
              step="0.01" 
              min="0"
              placeholder="1000" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required 
            />
          </div>
          <DialogFooter className="pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" className={isIncome ? "bg-emerald-600 hover:bg-emerald-700" : "bg-rose-600 hover:bg-rose-700"} disabled={loading}>
              {loading ? "Saving..." : (isIncome ? "Add Income" : "Add Expense")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
