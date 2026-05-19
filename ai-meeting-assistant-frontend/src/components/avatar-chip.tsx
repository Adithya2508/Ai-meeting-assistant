export function AvatarChip({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
  // deterministic hue
  const hue = [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  return (
    <div className="flex items-center gap-1.5">
      <div
        className="flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-semibold text-white"
        style={{ background: `linear-gradient(135deg, hsl(${hue} 70% 55%), hsl(${(hue + 40) % 360} 75% 50%))` }}
      >
        {initials}
      </div>
      <span className="text-xs text-muted-foreground">{name}</span>
    </div>
  );
}
