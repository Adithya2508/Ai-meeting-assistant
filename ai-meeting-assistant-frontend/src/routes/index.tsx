import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  ListChecks,
  Sparkles,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { meetings, tasks } from "@/lib/mock-data";
import { PriorityBadge } from "@/components/priority-badge";
import { AvatarChip } from "@/components/avatar-chip";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Synap" },
      { name: "description", content: "Overview of meetings, tasks and AI activity." },
    ],
  }),
  component: Dashboard,
});

function useCounter(target: number, duration = 900) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

function KpiCard({
  icon: Icon,
  label,
  value,
  delta,
  tint,
  delay,
}: {
  icon: typeof Sparkles;
  label: string;
  value: number;
  delta: string;
  tint: string;
  delay: number;
}) {
  const n = useCounter(value);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="relative overflow-hidden border-border/60 shadow-soft">
        <div
          className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-30 blur-2xl"
          style={{ background: tint }}
        />
        <CardContent className="relative p-5">
          <div className="flex items-start justify-between">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Icon className="h-4 w-4" />
            </div>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-success/10 px-1.5 py-0.5 text-[10px] font-medium text-success">
              <TrendingUp className="h-3 w-3" /> {delta}
            </span>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-semibold tracking-tight tabular-nums">{n.toLocaleString()}</div>
            <div className="mt-0.5 text-xs text-muted-foreground">{label}</div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function Dashboard() {
  const pending = tasks.filter((t) => t.status !== "done").length;
  const completed = tasks.filter((t) => t.status === "done").length;

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 md:p-6 lg:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Tuesday, May 19</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">
            Good morning, <span className="text-gradient-ai">Alex</span>
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Synap analyzed 14 meetings this week — here&apos;s what matters.
          </p>
        </div>
        <Button asChild className="bg-gradient-ai text-ai-foreground shadow-ai hover:opacity-95">
          <Link to="/analyzer">
            <Sparkles className="mr-1.5 h-4 w-4" /> Analyze a meeting
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard icon={Calendar} label="Total meetings" value={42} delta="+8" tint="oklch(0.7 0.2 285)" delay={0} />
        <KpiCard icon={ListChecks} label="Tasks extracted" value={128} delta="+23" tint="oklch(0.7 0.18 240)" delay={0.06} />
        <KpiCard icon={Clock} label="Pending tasks" value={pending * 8} delta="+4" tint="oklch(0.78 0.16 80)" delay={0.12} />
        <KpiCard icon={CheckCircle2} label="Completed" value={completed * 17} delta="+12" tint="oklch(0.65 0.16 155)" delay={0.18} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card className="border-border/60 shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <div>
                <CardTitle className="text-base">Recent meetings</CardTitle>
                <p className="mt-0.5 text-xs text-muted-foreground">Click any meeting to view AI extracts</p>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/history">View all <ArrowUpRight className="ml-1 h-3.5 w-3.5" /></Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2 pb-4">
              {meetings.slice(0, 4).map((m, i) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  className="group flex cursor-pointer items-start gap-3 rounded-xl border border-transparent p-3 transition hover:border-border hover:bg-muted/40"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="truncate text-sm font-medium">{m.title}</h4>
                      <span className="text-[11px] text-muted-foreground">· {m.createdAt}</span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{m.summary}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-accent/60 px-2 py-0.5 text-[11px] font-medium text-accent-foreground">
                    {m.taskCount} tasks
                  </span>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <Card className="relative overflow-hidden border-border/60 shadow-soft">
            <div className="absolute inset-0 bg-gradient-ai opacity-[0.06]" />
            <CardHeader className="relative pb-2">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-ai shadow-ai">
                  <Sparkles className="h-3.5 w-3.5 text-ai-foreground" />
                </div>
                <CardTitle className="text-base">AI activity</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="relative space-y-4 pb-5">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-semibold tabular-nums">14</span>
                  <span className="text-xs text-muted-foreground">meetings analyzed</span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">this week</p>
              </div>
              <div className="space-y-2.5 text-xs">
                {[
                  { l: "Tasks extracted", v: "32", w: "82%" },
                  { l: "Urgent items", v: "5", w: "24%" },
                  { l: "Avg. confidence", v: "91%", w: "91%" },
                ].map((r) => (
                  <div key={r.l}>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{r.l}</span>
                      <span className="font-medium tabular-nums">{r.v}</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: r.w }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="h-full rounded-full bg-gradient-ai"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
      >
        <Card className="border-border/60 shadow-soft">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <div>
              <CardTitle className="text-base">Upcoming tasks</CardTitle>
              <p className="mt-0.5 text-xs text-muted-foreground">From your latest meetings</p>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/tasks">Open board <ArrowUpRight className="ml-1 h-3.5 w-3.5" /></Link>
            </Button>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="divide-y divide-border/60">
              {tasks.filter((t) => t.status !== "done").slice(0, 5).map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.04 }}
                  className="flex flex-wrap items-center gap-3 py-2.5"
                >
                  <div className="h-2 w-2 rounded-full bg-gradient-ai" />
                  <span className="min-w-0 flex-1 truncate text-sm">{t.title}</span>
                  <AvatarChip name={t.assignee} />
                  <span className="text-xs text-muted-foreground">{t.due}</span>
                  <PriorityBadge priority={t.priority} />
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
