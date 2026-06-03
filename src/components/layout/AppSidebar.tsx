"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/navigation"; // Wait, I haven't setup next-intl navigation yet. Let's use next/link for MVP or just generic links.
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Home, PieChart, WalletCards, Target, Calendar, Settings } from "lucide-react";
import NextLink from "next/link"; // Next.js link with locale prefix will be tricky without next-intl/navigation, but I will use a simple workaround for now by just prepending locale if needed, or use next-intl routing. Actually next-intl routing is better. I will create navigation.ts later, but for now let's just use "a" tags or regular Link.
import { useParams } from "next/navigation";

export function AppSidebar() {
  const { locale } = useParams();
  const getHref = (path: string) => `/${locale}${path}`;

  return (
    <Sidebar className="border-r border-slate-100 bg-white">
      <SidebarHeader className="p-4">
        <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          FinanceFlow
        </h2>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<NextLink href={getHref("/")} />}>
                  <Home />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<NextLink href={getHref("/debts")} />}>
                  <WalletCards />
                  <span>Debts</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<NextLink href={getHref("/tracker")} />}>
                  <PieChart />
                  <span>Tracker</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<NextLink href={getHref("/goals")} />}>
                  <Target />
                  <span>Goals</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<NextLink href={getHref("/calendar")} />}>
                  <Calendar />
                  <span>Calendar</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton render={<NextLink href={getHref("/settings")} />}>
              <Settings />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
