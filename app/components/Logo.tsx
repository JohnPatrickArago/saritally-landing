/** Four tally strokes and the fifth across them: a count of five, the way a store owner keeps it. */
export default function Logo({ light = false }: { light?: boolean }) {
  const stroke = light ? "#ffffff" : "#15181a";
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="26" height="22" viewBox="0 0 26 22" aria-hidden fill="none" strokeLinecap="round">
        {[3, 8, 13, 18].map((x) => (
          <line key={x} x1={x} y1="3" x2={x} y2="19" stroke={stroke} strokeWidth="2.6" />
        ))}
        <line x1="1" y1="16" x2="23" y2="5" stroke="#0d6b47" strokeWidth="2.6" />
      </svg>
      <span className={`text-lg font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>SariTally</span>
    </span>
  );
}
