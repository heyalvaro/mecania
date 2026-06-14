export default function MetricCard({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: string;
  hint?: string;
  accent?: "primary" | "warn" | "accent";
}) {
  const accentClass =
    accent === "warn"
      ? "text-warn"
      : accent === "accent"
      ? "text-accent"
      : "text-white";

  return (
    <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-1">
      <span className="text-xs uppercase tracking-wide text-muted">{label}</span>
      <span className={`text-3xl font-extrabold ${accentClass}`}>{value}</span>
      {hint && <span className="text-xs text-muted">{hint}</span>}
    </div>
  );
}
