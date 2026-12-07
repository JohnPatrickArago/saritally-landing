"use client";

import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";

export const inputClass =
  "w-full rounded-2xl border border-ink/12 bg-white px-4 py-3 text-[15px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-faint hover:border-ink/25 focus:border-leaf focus:shadow-[0_0_0_3px_rgba(13,107,71,0.15)]";

function Label({ label, aside }: { label: string; aside?: ReactNode }) {
  return (
    <span className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-ink">
      {label}
      {aside}
    </span>
  );
}

export function Field({
  label,
  hint,
  aside,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; aside?: ReactNode }) {
  return (
    <label className="block">
      <Label label={label} aside={aside} />
      <input {...props} className={inputClass} />
      {hint && <span className="mt-1.5 block text-xs text-faint">{hint}</span>}
    </label>
  );
}

/** Philippine mobile number: fixed +63 prefix, 10 digits after it. */
export function PhoneField({ label = "Mobile number", ...props }: InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  return (
    <label className="block">
      <Label label={label} />
      <span className="flex items-center rounded-2xl border border-ink/12 bg-white transition-[border-color,box-shadow] hover:border-ink/25 focus-within:border-leaf focus-within:shadow-[0_0_0_3px_rgba(13,107,71,0.15)]">
        <span className="num border-r border-ink/10 py-3 pl-4 pr-3 text-[15px] font-semibold text-faint">+63</span>
        <input
          {...props}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="917 123 4567"
          className="num w-full bg-transparent px-3 py-3 text-[15px] text-ink outline-none placeholder:text-faint"
        />
      </span>
    </label>
  );
}

/** 4-digit PIN with show/hide, like the MPIN people already use for e-wallets. */
export function PinField({
  label = "PIN",
  hint,
  aside,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string; aside?: ReactNode }) {
  const [show, setShow] = useState(false);
  return (
    <label className="block">
      <Label label={label} aside={aside} />
      <span className="relative block">
        <input
          {...props}
          type={show ? "text" : "password"}
          inputMode="numeric"
          maxLength={4}
          placeholder="••••"
          className={`${inputClass} num pr-12 tracking-[0.5em]`}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Itago ang PIN" : "Ipakita ang PIN"}
          className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-2xl text-faint hover:text-ink"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </span>
      {hint && <span className="mt-1.5 block text-xs text-faint">{hint}</span>}
    </label>
  );
}

export function SubmitButton({ children }: { children: ReactNode }) {
  return (
    <button
      type="submit"
      className="w-full rounded-full bg-leaf px-5 py-3.5 text-sm font-semibold text-white transition-[background-color,transform] hover:bg-leaf-dark active:scale-[0.99]"
    >
      {children}
    </button>
  );
}
