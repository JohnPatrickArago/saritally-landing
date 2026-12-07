"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";

/** Mobile-number signup. PH numbers: 10 digits after +63, starting with 9. */
export default function SignupForm({ dark = false }: { dark?: boolean }) {
  const id = useId();
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState<string | null>(null);

  const digits = value.replace(/\D/g, "").replace(/^(63|0)/, "");
  const pretty = (d: string) => `+63 ${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^9\d{9}$/.test(digits)) {
      setError("Ilagay ang 10 numero pagkatapos ng +63, halimbawa 917 123 4567.");
      return;
    }
    setError("");
    setDone(pretty(digits));
    router.push(`/register?phone=${digits}`);
  };

  if (done) {
    return (
      <div
        role="status"
        className={`row-in flex items-start gap-3 rounded-2xl px-5 py-4 ${dark ? "bg-white/10 text-white" : "bg-leaf-wash text-ink"}`}
      >
        <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${dark ? "bg-white text-ink" : "bg-leaf text-white"}`}>
          <Check size={14} strokeWidth={3} />
        </span>
        <p className="text-sm leading-relaxed">
          <span className="font-semibold">Nakalista ka na.</span> Kokontakin namin ang{" "}
          <span className="num font-semibold">{done}</span> kapag handa nang i-set up ang tindahan mo.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-md">
      <label htmlFor={id} className={`text-sm font-medium ${dark ? "text-white/75" : "text-body"}`}>
        Mobile number mo
      </label>
      <div
        className={`mt-2 flex items-center gap-2 rounded-full border-2 p-1.5 pl-5 transition-colors ${
          error
            ? dark
              ? "border-[#ffb68f] bg-white/5"
              : "border-utang"
            : dark
              ? "border-white/25 bg-white/5 focus-within:border-white"
              : "border-ink/15 bg-white focus-within:border-leaf"
        }`}
      >
        <span className={`num text-[15px] font-semibold ${dark ? "text-white/60" : "text-faint"}`}>+63</span>
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="917 123 4567"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError("");
          }}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={`num min-w-0 flex-1 bg-transparent text-[15px] outline-none ${
            dark ? "text-white placeholder:text-white/40" : "text-ink placeholder:text-faint"
          }`}
        />
        <button
          type="submit"
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
            dark ? "bg-white text-ink hover:bg-leaf-wash" : "bg-leaf text-white hover:bg-leaf-dark"
          }`}
        >
          Magsimula <ArrowRight size={15} />
        </button>
      </div>
      <p
        id={`${id}-err`}
        aria-live="polite"
        className={`mt-2 min-h-5 text-sm ${error ? (dark ? "text-[#ffb68f]" : "text-utang") : dark ? "text-white/55" : "text-faint"}`}
      >
        {error || "Mga 2 minuto lang ang pag-set up."}
      </p>
    </form>
  );
}
