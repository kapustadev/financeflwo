import NextLink from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create your free account",
    subtitle: "Takes 60 seconds",
    desc: "Sign up with your email. No credit card, no bank connection, no personal financial data required at sign-up. Just your name and email.",
    details: ["14-day Pro trial included", "No credit card required", "Works on any device"],
    visual: "📧",
  },
  {
    number: "02",
    title: "Enter your debts",
    subtitle: "2–5 minutes",
    desc: "Add each debt: name, balance, interest rate, minimum payment, and due date. You can add credit cards, personal loans, student loans, installment plans — anything.",
    details: ["5 debt types supported", "Manual entry — no bank link needed", "Edit or delete at any time"],
    visual: "💳",
  },
  {
    number: "03",
    title: "Get your freedom date",
    subtitle: "Instant",
    desc: "The moment you add your debts and monthly budget, FinanceFlow calculates your exact payoff date, total interest cost, and shows you three strategies side-by-side.",
    details: ["Snowball vs. Avalanche vs. AI strategy", "Total interest comparison", "Month-by-month payoff schedule"],
    visual: "📅",
  },
  {
    number: "04",
    title: "Follow your monthly plan",
    subtitle: "Every month",
    desc: "Each month, your AI coach gives you a specific action plan: which debt to attack, how much to pay, and where to cut spending. The plan updates if anything changes.",
    details: ["Personalized monthly actions", "Spending cut recommendations", "Updates when life changes"],
    visual: "🤖",
  },
  {
    number: "05",
    title: "Track, adjust & celebrate",
    subtitle: "Ongoing",
    desc: "Log payments as you make them. Your freedom date updates in real-time. See your debt shrink on the charts. Get weekly progress reports from your AI coach.",
    details: ["Live freedom date countdown", "Weekly AI progress emails", "Milestone celebrations"],
    visual: "🎉",
  },
];

const faqs = [
  { q: "Do I need to connect my bank account?", a: "No. FinanceFlow is 100% manual entry. This means your real bank credentials are never at risk. You type in the numbers, we do the math." },
  { q: "How accurate is the freedom date?", a: "Very accurate for fixed-rate debts (loans, installments). For variable-rate debts like credit cards, it's based on the rate you enter and updates whenever you change it." },
  { q: "What happens if I miss a payment?", a: "Just log the missed payment and the AI recalculates your new freedom date and recommends how to get back on track without panic." },
  { q: "Can I use it on my phone?", a: "Yes. FinanceFlow is fully responsive and works perfectly on mobile browsers. A native app is on our roadmap." },
];

export default function HowItWorksPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="gradient-hero pt-16 sm:pt-24 pb-16 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-sm font-semibold">
            How it works
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            From confused to debt-free in 5 steps
          </h1>
          <p className="text-slate-500 text-lg">
            No jargon. No complexity. Just a clear path from where you are to where you want to be.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-4xl mx-auto space-y-6">
          {steps.map(({ number, title, subtitle, desc, details, visual }, i) => (
            <div key={number}
              className={`flex flex-col lg:flex-row gap-6 sm:gap-8 p-6 sm:p-8 rounded-3xl border transition-all ${
                i % 2 === 0 ? "bg-white border-slate-100 shadow-sm" : "bg-indigo-50 border-indigo-100"
              }`}>
              {/* Left */}
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl sm:text-5xl font-black text-gradient">{number}</span>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900">{title}</h2>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{subtitle}</span>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">{desc}</p>
                <ul className="space-y-1.5">
                  {details.map(d => (
                    <li key={d} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              {/* Emoji visual */}
              <div className="lg:w-24 flex items-center justify-center">
                <span className="text-6xl sm:text-7xl">{visual}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 text-center mb-10">Common questions</h2>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <div key={q} className="bg-white rounded-2xl border border-slate-100 p-5 sm:p-6 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2">{q}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-2xl mx-auto text-center space-y-5">
          <h2 className="text-3xl font-black text-slate-900">Ready to start step 1?</h2>
          <p className="text-slate-500">It takes 60 seconds to create your account and see your first freedom date.</p>
          <NextLink href="/en/auth/register"
            className="inline-flex items-center gap-2 text-white font-bold gradient-primary px-8 py-4 rounded-2xl hover:opacity-90 shadow-xl shadow-indigo-500/30 text-base">
            Create my free account <ArrowRight className="w-5 h-5" />
          </NextLink>
          <p className="text-slate-400 text-sm">14-day Pro trial · No credit card required</p>
        </div>
      </section>
    </div>
  );
}
