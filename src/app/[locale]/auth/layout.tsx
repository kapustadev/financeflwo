import { AnimatedBackground } from "@/components/ui/animated-background";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen relative">
      <AnimatedBackground />
      <MarketingNav />
      <main className="flex-1 flex items-center justify-center p-4 relative z-10 w-full">
        <div className="w-full max-w-md">
          {children}
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
