export default function ProgressBar({
  value,
  color = "#C8392B",
  height = 8,
}: {
  value: number;
  color?: string;
  height?: number;
}) {
  return (
    <div className="w-full bg-line2 rounded-full overflow-hidden" style={{ height }}>
      <div
        className="rounded-full transition-all"
        style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: color, height }}
      />
    </div>
  );
}
