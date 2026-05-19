import { SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Bell, Sparkles } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";

const titles: Record<string, string> = {
  "/": "Dashboard",
  "/analyzer": "Meeting Analyzer",
  "/history": "Meeting History",
  "/tasks": "Tasks",
};

export function TopNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const title = titles[path] ?? "Workspace";
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border/60 bg-background/70 px-4 backdrop-blur-xl">
      <SidebarTrigger />
      <div className="flex items-center gap-2">
        <h1 className="text-sm font-semibold tracking-tight">{title}</h1>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search meetings, tasks..."
            className="h-9 w-72 pl-8 text-sm"
          />
        </div>
        <Button variant="ghost" size="icon" className="h-9 w-9">
          <Bell className="h-4 w-4" />
        </Button>
        <Button size="sm" className="h-9 gap-1.5 bg-gradient-ai text-ai-foreground shadow-ai hover:opacity-95">
          <Sparkles className="h-3.5 w-3.5" />
          New analysis
        </Button>
      </div>
    </header>
  );
}
