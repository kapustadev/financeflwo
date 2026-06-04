"use client";

import { useState } from "react";
import NextLink from "next/link";
import { ArrowRight, CheckCircle2, X, Zap, Users, HelpCircle, ChevronDown } from "lucide-react";

const plans = [
  {
    name: "Free",
    monthly: "$0",
    annual: "$0",
    tagline: "Great to get started",
    highlight: false,
    badge: null,
    icon: "🆓",
    cta: "Get started",
    included: [
      "Up to 3 debts",
      "Snowball & Avalanche strategies",
      "Freedom date calculator",
      "Basic payment calendar",
      "Basic analytics dashboard",
    ],
    excluded: [
      "AI Financial Coach",
      "AI Strategy (hybrid optimizer)",
      "Spending Tracker",
      "Weekly AI reports",
      "CSV / PDF Export",
      "Family accounts",
    ],
  },
  {
    name: "Pro",
    monthly: "$12",
    annual: "$10",
    tagline: "14-day free trial included",
    highlight: true,
    badge: "MOST POPULAR",
    icon: "⚡",
    cta: "Start free trial",
    included: [
      "Unlimited debts",
      "AI Financial Coach (chat)",
      "AI Strategy (beats Snowball & Avalanche)",
      "Full Spending Tracker",
      "Weekly AI progress reports",
      "Payment reminders & smart alerts",
      "CSV & PDF Export",
      "Priority support",
    ],
    excluded: ["Family accounts (up to 5)", "Joint debt tracking", "Shared goals"],
  },
  {
    name: "Family",
    monthly: "$22",
    annual: "$18",
    tagline: "Up to 5 family members",
    highlight: false,
    badge: "NEW",
    icon: "👨‍👩‍👧",
    cta: "Start family trial",
    included: [
      "Everything in Pro",
      "Up to 5 family accounts",
      "Shared family budget view",
      "Joint debt tracking",
      "Shared financial goals",
      "Family AI Coach",
      "Consolidated family reports",
      "Dedicated account manager",
    ],
    excluded: [],
  },
];

const comparison = [
  { feature: "Debts", free: "Up to 3", pro: "Unlimited", family: "Unlimited" },
  { feature: "Payoff strategies", free: "Snowball & Avalanche", pro: "Snowball, Avalanche & AI", family: "Snowball, Avalanche & AI" },
  { feature: "Freedom date", free: "✓", pro: "✓", family: "✓" },
  { feature: "AI Financial Coach", free: "–", pro: "✓", family: "✓" },
  { feature: "Spending Tracker", free: "–", pro: "✓", family: "✓" },
  { feature: "Weekly AI reports", free: "–", pro: "✓", family: "✓" },
  { feature: "Payment reminders", free: "Basic", pro: "Smart (AI-powered)", family: "Smart (AI-powered)" },
  { feature: "Export (CSV/PDF)", free: "–", pro: "✓", family: "✓" },
  { feature: "Family accounts", free: "–", pro: "–", family: "Up to 5" },
  { feature: "Joint debts", free: "–", pro: "–", family: "✓" },
  { feature: "Support", free: "Community", pro: "Priority email", family: "Dedicated manager" },
];

const faqs = [
  { q: "Is the free plan really free forever?", a: "Yes. The Free plan has no time limit. You can use the Snowball and Avalanche calculators and track up to 3 debts for free, forever." },
  { q: "What happens after my 14-day trial?", a: "After the trial, you're automatically downgraded to the Free plan — nothing is charged. You can upgrade to Pro any time." },
  { q: "Can I change plans at any time?", a: "Yes. Upgrade, downgrade, or cancel from your settings page at any time. Downgrades take effect at the next billing date." },
  { q: "Do you offer refunds?", a: "Yes. If you're unhappy in the first 30 days of a paid plan, contact us and we'll issue a full refund, no questions asked." },
  { q: "Is the annual plan billed upfront?", a: "Yes, annual plans are billed once per year. Pro annual is $96/year ($10/mo effective), Family annual is $172/year ($18/mo effective)." },
  { q: "Does the Family plan include 5 Pro accounts?", a: "Yes. Each family member gets their own full Pro account, plus you get a shared family dashboard to see everything together." },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="gradient-hero pt-16 sm:pt-24 pb-14 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-sm font-semibold">
            Pricing
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Simple, honest pricing
          </h1>
          <p className="text-slate-500 text-lg">Start free. No credit card needed. Upgrade when you&apos;re ready.</p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-2 bg-slate-100 rounded-2xl p-1">
            <button onClick={() => setAnnual(false)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${!annual ? "bg-white shadow text-slate-900" : "text-slate-500"}`}>
              Monthly
            </button>
            <button onClick={() => setAnnual(true)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${annual ? "bg-white shadow text-slate-900" : "text-slate-500"}`}>
              Annual <span className="text-emerald-600 font-bold ml-1">Save 20%</span>
            </button>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-16 sm:pb-20 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
            {plans.map((plan) => {
              const price = annual ? plan.annual : plan.monthly;
              const annualTotal = plan.name === "Pro" ? "$96" : plan.name === "Family" ? "$172" : null;

              return (
                <div key={plan.name} className={`relative rounded-3xl flex flex-col overflow-hidden ${
                  plan.highlight
                    ? "gradient-card ring-2 ring-indigo-400 ring-offset-2 shadow-2xl shadow-indigo-500/20 lg:scale-105"
                    : "bg-white border border-slate-200 shadow-sm"
                }`}>
                  {plan.badge && (
                    <div className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full ${
                      plan.highlight ? "bg-white/20 text-white" : "bg-indigo-50 text-indigo-700"
                    }`}>
                      {plan.badge}
                    </div>
                  )}

                  <div className="p-6 sm:p-8 flex flex-col flex-1">
                    <div className="mb-6">
                      <span className="text-3xl mb-3 block">{plan.icon}</span>
                      <h2 className={`text-xl font-bold mb-1 ${plan.highlight ? "text-white" : "text-slate-900"}`}>{plan.name}</h2>
                      <div className={`text-4xl font-black mb-1 ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                        {price}
                        <span className={`text-base font-medium ml-1 ${plan.highlight ? "text-white/60" : "text-slate-400"}`}>/ mo</span>
                      </div>
                      {annual && annualTotal && (
                        <div className={`text-xs font-medium mb-1 ${plan.highlight ? "text-white/70" : "text-slate-400"}`}>
                          Billed {annualTotal} / year
                        </div>
                      )}
                      <p className={`text-sm ${plan.highlight ? "text-white/70" : "text-slate-400"}`}>{plan.tagline}</p>
                    </div>

                    {/* Included */}
                    <ul className="space-y-2.5 flex-1 mb-6">
                      {plan.included.map(f => (
                        <li key={f} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${plan.highlight ? "text-white/80" : "text-emerald-500"}`} />
                          <span className={plan.highlight ? "text-white/90" : "text-slate-700"}>{f}</span>
                        </li>
                      ))}
                      {plan.excluded.map(f => (
                        <li key={f} className="flex items-start gap-2.5 text-sm opacity-35">
                          <X className={`w-4 h-4 mt-0.5 shrink-0 ${plan.highlight ? "text-white" : "text-slate-400"}`} />
                          <span className={plan.highlight ? "text-white" : "text-slate-500"}>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <button 
                      onClick={() => {
                        if (plan.name === "Free") {
                          window.location.href = "/en/auth/register";
                          return;
                        }
                        
                        // Pick correct price ID from env based on plan and billing interval
                        let priceId = "";
                        if (plan.name === "Pro") {
                          priceId = annual ? process.env.NEXT_PUBLIC_STRIPE_PRO_ANNUAL_PRICE_ID! : process.env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID!;
                        } else if (plan.name === "Family") {
                          priceId = annual ? process.env.NEXT_PUBLIC_STRIPE_FAMILY_ANNUAL_PRICE_ID! : process.env.NEXT_PUBLIC_STRIPE_FAMILY_MONTHLY_PRICE_ID!;
                        }
                        
                        if (!priceId) {
                          window.location.href = "/en/auth/register";
                          return;
                        }

                        // Call checkout
                        fetch("/api/stripe/checkout", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ priceId }),
                        })
                        .then(res => {
                          if (res.status === 401) {
                            window.location.href = "/en/auth/register";
                            return null;
                          }
                          return res.json();
                        })
                        .then(data => {
                          if (data?.url) {
                            window.location.href = data.url;
                          }
                        })
                        .catch(err => console.error(err));
                      }}
                      className={`block w-full text-center font-bold py-3.5 rounded-2xl transition-all text-sm sm:text-base ${
                        plan.highlight
                          ? "bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg"
                          : plan.name === "Family"
                          ? "bg-violet-600 text-white hover:bg-violet-700 shadow-md"
                          : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                      }`}>
                      {plan.cta}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-center text-slate-400 text-sm mt-8">
            All paid plans include a 14-day free trial · No credit card required · Cancel anytime
          </p>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 text-center mb-10">Full comparison</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="text-left p-4 font-semibold w-1/2">Feature</th>
                  <th className="text-center p-4 font-semibold">Free</th>
                  <th className="text-center p-4 font-semibold text-indigo-300">Pro</th>
                  <th className="text-center p-4 font-semibold">Family</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(({ feature, free, pro, family }, i) => (
                  <tr key={feature} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="p-4 font-medium text-slate-700 flex items-center gap-2">
                      {feature}
                    </td>
                    <td className="p-4 text-center text-slate-500">{free === "–" ? <span className="text-slate-300">—</span> : free === "✓" ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : free}</td>
                    <td className="p-4 text-center text-indigo-600 font-medium">{pro === "–" ? <span className="text-slate-300">—</span> : pro === "✓" ? <CheckCircle2 className="w-4 h-4 text-indigo-500 mx-auto" /> : pro}</td>
                    <td className="p-4 text-center text-slate-600">{family === "–" ? <span className="text-slate-300">—</span> : family === "✓" ? <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto" /> : family}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 text-center mb-10 flex items-center justify-center gap-2">
            <HelpCircle className="w-7 h-7 text-indigo-500" /> Pricing FAQ
          </h2>
          <div className="space-y-3">
            {faqs.map(({ q, a }, i) => (
              <div key={i} className={`border rounded-2xl overflow-hidden transition-all ${openFaq === i ? "border-indigo-200 bg-indigo-50" : "border-slate-200 bg-white"}`}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left">
                  <span className={`font-semibold text-sm sm:text-base ${openFaq === i ? "text-indigo-700" : "text-slate-900"}`}>{q}</span>
                  <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${openFaq === i ? "rotate-180 text-indigo-500" : "text-slate-400"}`} />
                </button>
                {openFaq === i && <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed">{a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center space-y-5">
          <div className="gradient-card rounded-3xl p-10 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(circle at 30% 70%, white 0%, transparent 50%)" }} />
            <div className="relative z-10 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black text-white">Start your free trial today</h2>
              <p className="text-white/80">14 days free, all Pro features, no card needed.</p>
              <NextLink href="/en/auth/register"
                className="inline-flex items-center gap-2 bg-white text-indigo-600 font-black px-8 py-4 rounded-2xl hover:bg-indigo-50 transition-colors shadow-xl text-base">
                Get started free <ArrowRight className="w-5 h-5" />
              </NextLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
