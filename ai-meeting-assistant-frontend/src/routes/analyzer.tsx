import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Upload,
  FileText,
  Loader2,
  Wand2,
  Copy,
  CheckCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { PriorityBadge } from "@/components/priority-badge";
import { AvatarChip } from "@/components/avatar-chip";
import { aiExtracted } from "@/lib/mock-data";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/analyzer")({
  head: () => ({
    meta: [
      { title: "Meeting Analyzer — Synap" },
      { name: "description", content: "Paste a transcript and let AI extract tasks, owners, and deadlines." },
    ],
  }),
  component: Analyzer,
});

const SAMPLE = `Sarah: Let's lock the Acme renewal. We need a proposal by Friday.
Priya: I'll have the AI summarization MVP behind a flag by Monday.
Jamie: Drafting the press release for v2 launch — should be ready Wednesday.
Alex: I'll grant infra access to the new hire by Monday.
Diego: Final onboarding specs land Friday. Dropping the third step.`;

const steps = [
  "Reading transcript...",
  "Identifying speakers and intents...",
  "Extracting action items...",
  "Detecting deadlines and priorities...",
  "Generating summary...",
];

function Analyzer() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [done, setDone] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const run = async () => {
    if (!text.trim()) {
      toast.error("Paste a transcript first or load the sample.");
      return;
    }
    setLoading(true);
    setDone(false);
    setStepIdx(0);
    for (let i = 0; i < steps.length; i++) {
      await new Promise((r) => setTimeout(r, 650));
      setStepIdx(i + 1);
    }
    setLoading(false);
    setDone(true);
    toast.success("Analysis complete · 5 tasks extracted");
  };

  const handleFile = (f: File) => {
    const reader = new FileReader();
    reader.onload = () => setText(String(reader.result || ""));
    reader.readAsText(f);
  };

  return (
    <div className="mx-auto max-w-7xl p-4 md:p-6 lg:p-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Meeting Analyzer</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Drop a transcript. Synap turns it into summaries and tasks in seconds.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setText(SAMPLE)}
          className="gap-1.5"
        >
          <Wand2 className="h-3.5 w-3.5" /> Load sample
        </Button>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* INPUT */}
        <Card className="border-border/60 shadow-soft">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <FileText className="h-4 w-4 text-muted-foreground" /> Input
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault(); setDragging(false);
                const f = e.dataTransfer.files?.[0];
                if (f) handleFile(f);
              }}
              onClick={() => fileRef.current?.click()}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed py-6 text-center transition",
                dragging
                  ? "border-primary bg-accent/40 ai-glow-ring"
                  : "border-border hover:border-primary/50 hover:bg-accent/30",
              )}
            >
              <Upload className="h-5 w-5 text-muted-foreground" />
              <div className="text-sm">
                <span className="font-medium">Drop a file</span>{" "}
                <span className="text-muted-foreground">or click to upload · TXT, PDF, DOCX</span>
              </div>
              <input
                ref={fileRef}
                type="file"
                accept=".txt,.pdf,.docx,text/plain"
                className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
              />
            </div>

            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your meeting transcript here..."
              className="min-h-[300px] resize-none font-mono text-xs leading-relaxed"
            />

            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{text.length.toLocaleString()} chars</p>
              <Button
                onClick={run}
                disabled={loading}
                className="bg-gradient-ai text-ai-foreground shadow-ai hover:opacity-95"
              >
                {loading ? (
                  <><Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> Analyzing...</>
                ) : (
                  <><Sparkles className="mr-1.5 h-4 w-4" /> Analyze meeting</>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* RESULTS */}
        <Card className="border-border/60 shadow-soft">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-primary" />
              <span>AI results</span>
              {done && (
                <Badge variant="secondary" className="ml-1 gap-1 bg-success/15 text-success">
                  <CheckCheck className="h-3 w-3" /> ready
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[420px] flex-col items-center justify-center gap-6 rounded-xl bg-gradient-to-br from-accent/30 to-transparent p-8"
                >
                  <div className="relative">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-ai shadow-ai">
                      <Sparkles className="h-7 w-7 text-ai-foreground" />
                    </div>
                    <div className="absolute -inset-2 rounded-2xl border border-primary/30 animate-ai-pulse" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-gradient-ai">
                      Synap is understanding your meeting...
                    </p>
                    <div className="mt-3 flex items-center justify-center gap-1">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="h-1.5 w-1.5 rounded-full bg-primary animate-ai-pulse"
                          style={{ animationDelay: `${i * 0.18}s` }}
                        />
                      ))}
                    </div>
                  </div>
                  <ul className="w-full max-w-xs space-y-1.5 text-xs">
                    {steps.map((s, i) => (
                      <li
                        key={s}
                        className={cn(
                          "flex items-center gap-2 transition-opacity",
                          i < stepIdx ? "text-foreground" : "text-muted-foreground/50",
                        )}
                      >
                        {i < stepIdx ? (
                          <CheckCheck className="h-3.5 w-3.5 text-success" />
                        ) : i === stepIdx ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                        ) : (
                          <span className="h-3.5 w-3.5 rounded-full border border-current/30" />
                        )}
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {!loading && done && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap gap-1.5">
                    {aiExtracted.insights.map((c) => (
                      <span
                        key={c.label}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ring-inset",
                          c.tone === "danger" && "bg-danger/10 text-danger ring-danger/20",
                          c.tone === "warning" && "bg-warning/15 text-[oklch(0.45_0.16_70)] ring-warning/30",
                          c.tone === "ai" && "bg-accent text-accent-foreground ring-primary/20",
                        )}
                      >
                        <Sparkles className="h-2.5 w-2.5" />
                        {c.label}
                      </span>
                    ))}
                  </div>

                  <div className="rounded-xl border border-border/60 bg-gradient-to-br from-accent/40 to-transparent p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">Summary</span>
                      <button
                        onClick={() => { navigator.clipboard.writeText(aiExtracted.summary); toast.success("Copied"); }}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-sm leading-relaxed">
                      {aiExtracted.summary.split(/(Acme|November|Friday|Monday)/g).map((part, i) =>
                        ["Acme", "November", "Friday", "Monday"].includes(part) ? (
                          <span key={i} className="rounded bg-primary/10 px-1 font-medium text-primary">{part}</span>
                        ) : (
                          <span key={i}>{part}</span>
                        ),
                      )}
                    </p>
                    <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
                      {aiExtracted.keyPoints.map((k) => (
                        <li key={k} className="flex gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {k}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Action items ({aiExtracted.tasks.length})
                    </h4>
                    <div className="space-y-2">
                      {aiExtracted.tasks.map((t, i) => (
                        <motion.div
                          key={t.id}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.06 }}
                          className="rounded-xl border border-border/60 bg-card p-3 shadow-soft transition hover:border-primary/40"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-medium leading-snug">{t.title}</p>
                            <PriorityBadge priority={t.priority} />
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                            <AvatarChip name={t.assignee} />
                            <span>· Due {t.due}</span>
                            <span className="ml-auto inline-flex items-center gap-1.5">
                              <span className="text-[10px] uppercase tracking-wider">AI</span>
                              <span className="h-1 w-12 overflow-hidden rounded-full bg-muted">
                                <span
                                  className="block h-full bg-gradient-ai"
                                  style={{ width: `${t.confidence}%` }}
                                />
                              </span>
                              <span className="tabular-nums">{t.confidence}%</span>
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {!loading && !done && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex min-h-[420px] flex-col items-center justify-center rounded-xl border border-dashed border-border/60 p-8 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-sm font-medium">No analysis yet</p>
                  <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                    Paste a transcript and hit Analyze — Synap will surface the summary, key points and tasks here.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
