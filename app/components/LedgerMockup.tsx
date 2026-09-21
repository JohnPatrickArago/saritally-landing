const rows = [
  { name: "Aling Nena", amount: "₱120", type: "bayad" as const },
  { name: "Mang Jun", amount: "₱85", type: "utang" as const },
  { name: "Kuya Rey", amount: "₱240", type: "bayad" as const },
  { name: "Tita Baby", amount: "₱60", type: "utang" as const },
  { name: "Ate Vangie", amount: "₱150", type: "bayad" as const },
];

export default function LedgerMockup() {
  return (
    <div
      className="relative mx-auto w-70 -rotate-3 rounded-[2.5rem] border-8 border-[#0f1712] bg-[#0f1712] shadow-[0_35px_70px_-25px_rgba(15,23,18,0.45)] sm:w-80"
      style={{ aspectRatio: "9 / 19" }}
    >
      {/* notch/speaker */}
      <div className="absolute left-1/2 top-0 z-10 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-[#0f1712]">
        <div className="absolute left-1/2 top-1.5 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/60" />
      </div>

      {/* screen */}
      <div className="h-full w-full overflow-hidden rounded-4xl bg-white p-3.5">
        {/* app header */}
        <div className="mb-3 flex items-center justify-between pt-2">
          <div>
            <div className="h-2 w-16 rounded-full bg-[#0f1712]/80" />
            <div className="mt-1.5 h-1.5 w-10 rounded-full bg-[#c8d3cd]" />
          </div>
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-semibold text-[#059669]">
            Today
          </span>
        </div>

        {/* ledger rows */}
        <div className="space-y-1.5">
          {rows.map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-lg bg-[#f7fdfa] px-2.5 py-2"
            >
              <div className="flex items-center gap-1.5">
                <div className="h-5 w-5 shrink-0 rounded-full bg-[#c8d3cd]" />
                <span className="text-[9px] font-medium text-[#0f1712]">
                  {row.name}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-semibold text-[#0f1712]">
                  {row.amount}
                </span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide ${
                    row.type === "utang"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {row.type === "utang" ? "Utang" : "Bayad"}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* total summary */}
        <div className="mt-3 flex items-center justify-between rounded-xl bg-[#059669] px-3 py-3">
          <span className="text-[9px] font-medium text-white/80">
            Total Sales Today
          </span>
          <span className="text-sm font-bold tracking-tight text-white">
            ₱4,285
          </span>
        </div>
      </div>
    </div>
  );
}
