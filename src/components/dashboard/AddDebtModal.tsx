"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { addDebt } from "@/actions/finance";
import { Plus } from "lucide-react";

export function AddDebtModal() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [type, setType] = useState("CREDIT_CARD");
  const [amount, setAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [minimumPayment, setMinimumPayment] = useState("");

    const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      await addDebt({
        name,
        type,
        amount: parseFloat(amount),
        interestRate: parseFloat(interestRate),
        minimumPayment: parseFloat(minimumPayment),
      });
      setOpen(false);
      setName("");
      setAmount("");
      setInterestRate("");
      setMinimumPayment("");
      setType("CREDIT_CARD");
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || "Failed to add debt");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/20">
            <Plus className="w-4 h-4 mr-2" />
            Add Debt
          </Button>
        } 
      />
      <DialogContent className="sm:max-w-[425px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">Add New Debt</DialogTitle>
          <DialogDescription>
            Enter the details of your debt so we can track and optimize its payoff.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          {errorMsg && (
            <div className="p-3 bg-rose-50 text-rose-600 rounded-xl text-sm font-medium border border-rose-100 flex items-center justify-between">
              <span>{errorMsg}</span>
              {errorMsg.includes("Pro") && (
                <Button type="button" variant="link" className="text-rose-700 h-auto p-0" onClick={() => window.location.href = '/en/pricing'}>
                  Upgrade
                </Button>
              )}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="name">Debt Name</Label>
            <Input 
              id="name" 
              placeholder="e.g. Chase Sapphire Reserve" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type">Debt Type</Label>
            <Select value={type} onValueChange={(val) => setType(val || "CREDIT_CARD")}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="CREDIT_CARD">Credit Card</SelectItem>
                <SelectItem value="PERSONAL_LOAN">Personal Loan</SelectItem>
                <SelectItem value="AUTO_LOAN">Auto Loan</SelectItem>
                <SelectItem value="STUDENT_LOAN">Student Loan</SelectItem>
                <SelectItem value="MORTGAGE">Mortgage</SelectItem>
                <SelectItem value="OTHER">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Current Balance ($)</Label>
              <Input 
                id="amount" 
                type="number" 
                step="0.01" 
                min="0"
                placeholder="5000" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="interestRate">Interest Rate (%)</Label>
              <Input 
                id="interestRate" 
                type="number" 
                step="0.01" 
                min="0"
                placeholder="19.99" 
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                required 
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="minimumPayment">Minimum Monthly Payment ($)</Label>
            <Input 
              id="minimumPayment" 
              type="number" 
              step="0.01" 
              min="0"
              placeholder="150" 
              value={minimumPayment}
              onChange={(e) => setMinimumPayment(e.target.value)}
              required 
            />
          </div>
          <DialogFooter className="pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700" disabled={loading}>
              {loading ? "Saving..." : "Add Debt"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
