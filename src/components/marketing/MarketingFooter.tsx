import NextLink from "next/link";
import { TrendingDown, MessageCircle, GitBranch, ExternalLink } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Pricing", "How it works", "Changelog"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  Support: ["Help Center", "Contact", "Status", "Community"],
};

export function MarketingFooter() {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <NextLink href="/en" className="flex items-center gap-2">
              <div className="w-8 h-8 gradient-primary rounded-xl flex items-center justify-center">
                <TrendingDown className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-black text-white">FinanceFlow</span>
            </NextLink>
            <p className="text-sm leading-relaxed">
              The AI-powered debt freedom platform. Know exactly when you'll be debt-free.
            </p>
            <div className="flex gap-3">
              {[MessageCircle, GitBranch, ExternalLink].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-bold text-sm mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-sm">
          <p>© 2026 FinanceFlow Inc. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
