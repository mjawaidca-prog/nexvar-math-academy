export default function StatTile({
  label,
  value,
  delta,
  color = "#2A2520",
}: {
  label: string;
  value: string;
  delta?: string;
  color?: string;
}) {
  return (
    <div className="bg-white border border-line rounded-[18px] p-5 shadow-[0_6px_18px_rgba(42,37,32,0.05)]">
      <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink3">{label}</div>
      <div className="font-display font-extrabold text-[30px] mt-1.5" style={{ color }}>
        {value}
      </div>
      {delta && <div className="text-[13px] font-semibold text-ink2 mt-0.5">{delta}</div>}
    </div>
  );
}
