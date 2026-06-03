"use client";

import { useState } from "react";
import NextLink from "next/link";
import { ArrowRight, Zap, Play, Star, CheckCircle2, TrendingDown } from "lucide-react";

function DebtCalculator() {
  const [totalDebt, setTotalDebt] = useState(25000);
  const [interestRate, setInterestRate] = useState(19);
  const [monthlyPayment, setMonthlyPayment] = useState(800);

  const r = interestRate / 100 / 12;
  let months = 0, interest = 0, tooLow = false;
  if (monthlyPayment <= totalDebt * r) { tooLow = true; }
  else {
    months = Math.ceil(Math.log(monthlyPayment / (monthlyPayment - totalDebt * r)) / Math.log(1 + r));
    interest = Math.round(months * monthlyPayment - totalDebt);
  }
  const y = Math.floor(months / 12), m = months % 12;

  const sliders = [
    { label: "Total Debt", value: totalDebt, min: 1000, max: 200000, step: 1000, set: setTotalDebt, fmt: (v: number) => `$${v.toLocaleString()}` },
    { label: "Interest Rate", value: interestRate, min: 1, max: 50, step: 0.5, set: setInterestRate, fmt: (v: number) => `${v}%` },
    { label: "Monthly Payment", value: monthlyPayment, min: 50, max: 10000, step: 50, set: setMonthlyPayment, fmt: (v: number) => `$${v.toLocaleString()}` },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-2xl shadow-indigo-500/10 border border-slate-100 overflow-hidden w-full">
      <div className="gradient-card p-5">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center"><Zap className="w-4 h-4 text-white" /></div>
          <span className="text-white/90 text-sm font-medium">Live Calculator</span>
        </div>
        <h3 className="text-white text-xl font-bold">See your payoff date instantly</h3>
      </div>
      <div className="p-5 space-y-5">
        {sliders.map(({ label, value, min, max, step, set, fmt }) => (
          <div key={label} className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm font-medium text-slate-600">{label}</span>
              <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-lg">{fmt(value)}</span>
            </div>
            <input type="range" min={min} max={max} step={step} value={value}
              onChange={e => set(Number(e.target.value))}
              className="w-full h-2 bg-slate-100 rounded-full appearance-none cursor-pointer accent-indigo-600" />
          </div>
        ))}
        <div className={`rounded-2xl p-4 ${tooLow ? "bg-red-50 border border-red-100" : "bg-indigo-50 border border-indigo-100"}`}>
          {tooLow ? <p className="text-red-600 font-semibold text-center text-sm">Payment too low to cover interest!</p> : (
            <>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="bg-white rounded-xl p-3 text-center shadow-sm">
                  <div className="text-xs text-slate-400 font-medium mb-1">DEBT-FREE IN</div>
                  <div className="text-2xl font-black text-slate-900">{y > 0 ? `${y}y ` : ""}{m}m</div>
                </div>
                <div className="bg-white rounded-xl p-3 text-center shadow-sm">
                  <div className="text-xs text-slate-400 font-medium mb-1">INTEREST PAID</div>
                  <div className="text-2xl font-black text-red-500">${interest.toLocaleString()}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white rounded-xl px-3 py-2.5 border border-indigo-100">
                <Zap className="w-4 h-4 text-indigo-500 shrink-0" />
                <p className="text-sm text-indigo-700 font-medium">AI strategy could save you <strong>30% more</strong></p>
                <ArrowRight className="w-4 h-4 text-indigo-400 ml-auto shrink-0" />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="gradient-hero pt-16 sm:pt-24 pb-20 sm:pb-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-sm font-semibold">
              <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
              AI-Powered Debt Freedom Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.05]">
              Know exactly when<br />you&apos;ll be{" "}
              <span className="text-gradient">debt-free</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Enter your debts. Our AI instantly calculates your freedom date, picks the optimal payoff strategy, and coaches you every month.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <NextLink href="/en/auth/register"
                className="inline-flex items-center justify-center gap-2 text-white font-bold gradient-primary px-7 py-4 rounded-2xl hover:opacity-90 transition-all shadow-xl shadow-indigo-500/30 text-base">
                Get my freedom date <ArrowRight className="w-5 h-5" />
              </NextLink>
              <NextLink href="/en/how-it-works"
                className="inline-flex items-center justify-center gap-2 text-slate-700 font-semibold bg-white border border-slate-200 px-7 py-4 rounded-2xl hover:border-slate-300 transition-all text-base shadow-sm">
                <Play className="w-4 h-4 text-indigo-500" /> How it works
              </NextLink>
            </div>
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {["#6366f1","#8b5cf6","#06b6d4","#10b981","#f59e0b"].map((c,i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white shrink-0" style={{ background: c }} />
                ))}
              </div>
              <p className="text-sm text-slate-500"><span className="font-bold text-slate-900">4,200+</span> on their path to freedom</p>
            </div>
          </div>
          <div className="relative w-full max-w-md mx-auto lg:max-w-none">
            <div className="absolute -inset-6 bg-gradient-to-tr from-indigo-200/40 to-purple-200/40 rounded-[3rem] blur-3xl" />
            <div className="relative"><DebtCalculator /></div>
          </div>
        </div>
      </section>

      {/* ── LOGOS ── */}
      <section className="py-8 border-y border-slate-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">As seen in</p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4">
            {["Forbes","TechCrunch","ProductHunt","The Guardian","Wired"].map(b => (
              <span key={b} className="text-slate-300 font-black text-xl tracking-tight">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── MINI FEATURES ── */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">Everything in one place</h2>
            <p className="text-slate-500">No more spreadsheets. No more panic. Just clarity.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { emoji: "🎯", title: "Smart Strategies", desc: "Snowball, Avalanche, or AI-optimized. We show you which saves the most in your specific situation.", href: "/en/features" },
              { emoji: "🤖", title: "AI Coach", desc: "Ask anything. Get real, personalized answers based on your actual balances, income, and spending.", href: "/en/features" },
              { emoji: "📅", title: "Payment Calendar", desc: "Never miss a payment. Smart reminders, overdue alerts, and a full payment timeline at a glance.", href: "/en/features" },
            ].map(({ emoji, title, desc, href }) => (
              <NextLink key={title} href={href}
                className="group p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:bg-white hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-500/5 transition-all">
                <div className="text-3xl mb-4">{emoji}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-700 transition-colors">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                <div className="mt-4 flex items-center gap-1 text-indigo-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ArrowRight className="w-4 h-4" />
                </div>
              </NextLink>
            ))}
          </div>
          <div className="text-center mt-10">
            <NextLink href="/en/features"
              className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-800 transition-colors">
              View all features <ArrowRight className="w-4 h-4" />
            </NextLink>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS STRIP ── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-center text-slate-900 mb-10">What our users say</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { name: "Anna K.", text: "Currently 14 months ahead of schedule. FinanceFlow changed everything.", rating: 5 },
              { name: "Marcus R.", text: "The AI coach's advice was counterintuitive but perfect. The psychological win kept me going.", rating: 5 },
              { name: "Olena V.", text: "Saving $160/month just from reordering my debt payments. Wild.", rating: 5 },
            ].map(({ name, text, rating }) => (
              <div key={name} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex gap-0.5 mb-3">
                  {Array(rating).fill(0).map((_,i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-4">&quot;{text}&quot;</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 gradient-primary rounded-full shrink-0" />
                  <span className="text-sm font-bold text-slate-900">{name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="gradient-card rounded-3xl p-10 sm:p-14 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 20% 80%, white 0%, transparent 50%)" }} />
            <div className="relative z-10 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-black text-white">Your freedom date is waiting</h2>
              <p className="text-white/80">Join 4,200+ people who finally know when they&apos;ll be debt-free.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <NextLink href="/en/auth/register"
                  className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 font-black px-8 py-4 rounded-2xl hover:bg-indigo-50 transition-colors shadow-xl text-base">
                  Get started free <ArrowRight className="w-5 h-5" />
                </NextLink>
                <NextLink href="/en/pricing"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/20 transition-colors text-base border border-white/20">
                  <CheckCircle2 className="w-4 h-4" /> View pricing
                </NextLink>
              </div>
              <p className="text-white/60 text-sm">14-day trial · No credit card · Cancel anytime</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
