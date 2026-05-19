import { cn } from "@/lib/utils";
import type { Priority } from "@/lib/mock-data";

const map: Record<Priority, { label: string; cls: string }> = {
  high: { label: "High", cls: "bg-danger/10 text-danger ring-danger/20" },
  medium: { label: "Medium", cls: "bg-warning/15 text-[oklch(0.45_0.16_70)] ring-warning/30" },
  low: { label: "Low", cls: "bg-success/10 text-success ring-success/25" },
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { label, cls } = map[priority];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ring-1 ring-inset",
        cls,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
