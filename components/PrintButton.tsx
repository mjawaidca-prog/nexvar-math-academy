"use client";

export default function PrintButton({
  label = "Print this worksheet",
}: {
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="bg-maple text-white font-bold text-[13.5px] px-4 py-2 rounded-[10px]"
    >
      {label}
    </button>
  );
}
