import NextLink from "next/link";
import { ArrowRight, Target, Bot, TrendingDown, Shield, Zap, CheckCircle2, Calendar, BarChart3, Users, Bell, Download } from "lucide-react";

const features = [
  {
    category: "Debt Payoff",
    items: [
      { icon: Target, color: "indigo", title: "Snowball Method", desc: "Pay minimums on all debts, then throw everything at the smallest one first. Fast psychological wins that keep you motivated." },
      { icon: TrendingDown, color: "purple", title: "Avalanche Method", desc: "Mathematically optimal — attack the highest interest rate first. Minimizes total interest paid over time." },
      { icon: Zap, color: "amber", title: "AI Strategy", desc: "Our AI analyzes your entire financial picture and creates a hybrid plan that beats both Snowball and Avalanche in most cases." },
      { icon: BarChart3, color: "emerald", title: "Freedom Date", desc: "A live, updating countdown to the exact month you'll be 100% debt-free — recalculates instantly when you make any change." },
    ],
  },
  {
    category: "AI Coach",
    items: [
      { icon: Bot, color: "blue", title: "Personal Finance Chat", desc: "Ask anything about your money situation. 'If I pay $100 extra this month, how many months do I save?' Get exact answers." },
      { icon: CheckCircle2, color: "emerald", title: "Weekly Action Plans", desc: "Every Monday, your AI coach sends a specific action plan based on your current situation, income, and upcoming payment dates." },
      { icon: Bell, color: "rose", title: "Smart Alerts", desc: "Get warned before you overspend, before a payment is due, and when you're at risk of missing a due date." },
      { icon: BarChart3, color: "indigo", title: "Monthly Reports", desc: "Detailed monthly summaries: how much interest you saved, how your freedom date moved, and what to focus on next month." },
    ],
  },
  {
    category: "Finance Tracker",
    items: [
      { icon: Zap, color: "amber", title: "Income Tracking", desc: "Log salary, freelance, investments — multiple income streams. See your real monthly cash flow at a glance." },
      { icon: TrendingDown, color: "rose", title: "Expense Categories", desc: "Track spending by category: housing, food, transport, subscriptions. The AI identifies your biggest money drains." },
      { icon: Calendar, color: "sky", title: "Payment Calendar", desc: "A full calendar of all debt due dates, automatic bill reminders, and a running total of what's due this month." },
      { icon: Download, color: "slate", title: "CSV & PDF Export", desc: "Export your full financial history, debt payoff schedule, and monthly reports in CSV or PDF. Perfect for tax season." },
    ],
  },
  {
    category: "Security & Privacy",
    items: [
      { icon: Shield, color: "emerald", title: "AES-256 Encryption", desc: "All your financial data is encrypted at rest and in transit with bank-grade AES-256 encryption." },
      { icon: Users, color: "indigo", title: "No Bank Connection", desc: "We never ask for your bank credentials. You manually enter numbers, so your actual accounts are always safe." },
      { icon: CheckCircle2, color: "sky", title: "GDPR Compliant", desc: "Full data portability and right to deletion. Export or delete all your data at any time with one click." },
      { icon: Zap, color: "purple", title: "Two-Factor Auth", desc: "Optional 2FA for extra account security. Protect your financial data with an extra layer." },
    ],
  },
];

const colorMap: Record<string, string> = {
  indigo: "bg-indigo-100 text-indigo-600",
  purple: "bg-purple-100 text-purple-600",
  emerald: "bg-emerald-100 text-emerald-600",
  amber: "bg-amber-100 text-amber-600",
  sky: "bg-sky-100 text-sky-600",
  rose: "bg-rose-100 text-rose-600",
  blue: "bg-blue-100 text-blue-600",
  slate: "bg-slate-100 text-slate-600",
};

export default function FeaturesPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="gradient-hero pt-16 sm:pt-24 pb-16 sm:pb-20 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-sm font-semibold">
            Features
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Everything you need to escape debt — and stay out
          </h1>
          <p className="text-slate-500 text-lg leading-relaxed max-w-2xl mx-auto">
            FinanceFlow is not just a calculator. It&apos;s a complete financial operating system that thinks, plans, and adapts with you.
          </p>
          <NextLink href="/en/auth/register"
            className="inline-flex items-center gap-2 text-white font-bold gradient-primary px-7 py-4 rounded-2xl hover:opacity-90 shadow-xl shadow-indigo-500/30 text-base">
            Try all features free <ArrowRight className="w-5 h-5" />
          </NextLink>
        </div>
      </section>

      {/* Feature sections */}
      {features.map(({ category, items }, ci) => (
        <section key={category} className={`py-16 sm:py-20 px-4 sm:px-6 ${ci % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{category}</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {items.map(({ icon: Icon, color, title, desc }) => (
                <div key={title} className="group p-5 bg-white rounded-2xl border border-slate-100 hover:border-indigo-100 hover:shadow-md hover:shadow-indigo-500/5 transition-all">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${colorMap[color] ?? "bg-slate-100 text-slate-600"}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2 group-hover:text-indigo-700 transition-colors">{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Compare CTA */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h2 className="text-3xl font-black text-slate-900">Ready to see which plan fits you?</h2>
          <p className="text-slate-500">All features are available in the Pro trial. Start free, no credit card needed.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <NextLink href="/en/pricing"
              className="inline-flex items-center justify-center gap-2 text-white font-bold gradient-primary px-7 py-4 rounded-2xl hover:opacity-90 shadow-xl shadow-indigo-500/30">
              Compare plans <ArrowRight className="w-5 h-5" />
            </NextLink>
            <NextLink href="/en/auth/register"
              className="inline-flex items-center justify-center gap-2 text-slate-700 font-semibold bg-white border border-slate-200 px-7 py-4 rounded-2xl hover:border-slate-300 transition-all">
              Start free trial
            </NextLink>
          </div>
        </div>
      </section>
    </div>
  );
}
