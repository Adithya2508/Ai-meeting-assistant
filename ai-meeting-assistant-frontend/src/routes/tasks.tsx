import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Sparkles, Plus, MoreHorizontal } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { tasks as seed, type Task, type TaskStatus } from "@/lib/mock-data";
import { PriorityBadge } from "@/components/priority-badge";
import { AvatarChip } from "@/components/avatar-chip";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/tasks")({
  head: () => ({
    meta: [
      { title: "Tasks — Synap" },
      { name: "description", content: "Kanban board of AI-extracted tasks from your meetings." },
    ],
  }),
  component: TasksPage,
});

const columns: { id: TaskStatus; label: string; accent: string }[] = [
  { id: "todo", label: "Todo", accent: "bg-muted-foreground/40" },
  { id: "in_progress", label: "In progress", accent: "bg-warning" },
  { id: "done", label: "Done", accent: "bg-success" },
];

function TaskCard({ task, onDragStart }: { task: Task; onDragStart: (e: React.DragEvent) => void }) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="group cursor-grab rounded-xl border border-border/60 bg-card p-3 shadow-soft transition hover:-translate-y-0.5 active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-snug">{task.title}</p>
        <button className="text-muted-foreground opacity-0 transition group-hover:opacity-100">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-1 line-clamp-1 text-[11px] text-muted-foreground">From: {task.meeting}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <PriorityBadge priority={task.priority} />
        <span className="inline-flex items-center gap-1 rounded-full bg-accent/60 px-2 py-0.5 text-[10px] font-medium text-accent-foreground">
          <Sparkles className="h-2.5 w-2.5" /> AI · {task.confidence}%
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <AvatarChip name={task.assignee} />
        <span className="text-[11px] text-muted-foreground">{task.due}</span>
      </div>
    </div>
  );
}

function TasksPage() {
  const [items, setItems] = useState<Task[]>(seed);
  const [over, setOver] = useState<TaskStatus | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);

  const drop = (status: TaskStatus) => {
    if (!dragId) return;
    setItems((arr) => arr.map((t) => (t.id === dragId ? { ...t, status } : t)));
    setDragId(null);
    setOver(null);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-5 p-4 md:p-6 lg:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Tasks</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Drag tasks between columns. Everything here was extracted by Synap.
          </p>
        </div>
        <Button className="bg-gradient-ai text-ai-foreground shadow-ai hover:opacity-95">
          <Plus className="mr-1.5 h-4 w-4" /> New task
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {columns.map((col) => {
          const colItems = items.filter((t) => t.status === col.id);
          return (
            <div
              key={col.id}
              onDragOver={(e) => { e.preventDefault(); setOver(col.id); }}
              onDragLeave={() => setOver((o) => (o === col.id ? null : o))}
              onDrop={() => drop(col.id)}
              className={cn(
                "rounded-2xl border bg-muted/30 p-3 transition",
                over === col.id ? "border-primary/50 bg-accent/40" : "border-border/60",
              )}
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className={cn("h-2 w-2 rounded-full", col.accent)} />
                  <h3 className="text-sm font-semibold">{col.label}</h3>
                  <span className="rounded-full bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {colItems.length}
                  </span>
                </div>
                <button className="text-muted-foreground hover:text-foreground">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <Card className="border-0 bg-transparent shadow-none">
                <CardContent className="space-y-2 p-0">
                  {colItems.map((t) => (
                    <TaskCard key={t.id} task={t} onDragStart={() => setDragId(t.id)} />
                  ))}
                  {colItems.length === 0 && (
                    <div className="rounded-xl border border-dashed border-border/60 py-8 text-center text-xs text-muted-foreground">
                      Drop tasks here
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}
