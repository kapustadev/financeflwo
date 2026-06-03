import { SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-4 border-b border-slate-100 bg-white/80 backdrop-blur-md px-4 sm:px-6">
      <SidebarTrigger className="-ml-1" />
      <div className="flex-1" />
      
      <div className="flex items-center gap-4">
        {/* Profile Avatar placeholder */}
        <Avatar className="h-8 w-8 cursor-pointer ring-2 ring-slate-100 hover:ring-indigo-100 transition-all">
          <AvatarImage src="" alt="User" />
          <AvatarFallback className="bg-indigo-50 text-indigo-600 font-medium">U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
