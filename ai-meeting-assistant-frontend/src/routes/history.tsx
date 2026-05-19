import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, FileText, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { meetings } from "@/lib/mock-data";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Meeting History — Synap" },
      { name: "description", content: "Browse, search and filter previously analyzed meetings." },
    ],
  }),
  component: History,
});

function History() {
  const [q, setQ] = useState("");
  const list = useMemo(
    () => meetings.filter((m) => (m.title + m.summary).toLowerCase().includes(q.toLowerCase())),
    [q],
  );

  return (
    <div className="mx-auto max-w-7xl space-y-5 p-4 md:p-6 lg:p-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Meeting history</h2>
        <p className="mt-1 text-sm text-muted-foreground">Every transcript Synap has analyzed.</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search meetings..."
            className="h-10 pl-9"
          />
        </div>
        {["All", "This week", "High priority", "Acme"].map((f, i) => (
          <Button key={f} variant={i === 0 ? "secondary" : "outline"} size="sm" className="gap-1.5">
            <Filter className="h-3.5 w-3.5" /> {f}
          </Button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Card className="group h-full cursor-pointer border-border/60 shadow-soft transition hover:border-primary/40 hover:shadow-ai/30">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <FileText className="h-4 w-4" />
                  </div>
                  <span className="rounded-full bg-accent/60 px-2 py-0.5 text-[11px] font-medium text-accent-foreground">
                    {m.taskCount} tasks
                  </span>
                </div>
                <h3 className="mt-3 line-clamp-1 text-sm font-semibold transition group-hover:text-primary">
                  {m.title}
                </h3>
                <p className="mt-1 text-[11px] text-muted-foreground">{m.createdAt}</p>
                <p className="mt-2 line-clamp-3 text-xs text-muted-foreground">{m.summary}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        {list.length === 0 && (
          <div className="col-span-full rounded-xl border border-dashed py-10 text-center text-sm text-muted-foreground">
            No meetings match &quot;{q}&quot;
          </div>
        )}
      </div>
    </div>
  );
}
