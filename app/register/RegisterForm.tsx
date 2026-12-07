"use client";

import { useSearchParams } from "next/navigation";
import { Field, PhoneField, PinField, SubmitButton } from "../components/auth/fields";

// UI only for now: submitting does nothing.
export default function RegisterForm() {
  const phone = useSearchParams().get("phone") ?? "";
  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
      <Field label="Pangalan mo" name="name" autoComplete="name" placeholder="Rosa Mendoza" required />
      <Field
        label="Pangalan ng tindahan"
        name="store"
        placeholder="Tindahan ni Aling Rosa"
        hint="Puwede mo itong palitan mamaya."
        required
      />
      <PhoneField name="phone" defaultValue={phone} required />
      <PinField
        label="Gumawa ng PIN"
        name="pin"
        autoComplete="new-password"
        hint="4 na numero. Gagamitin mo ito tuwing magla-log in."
        required
      />
      <label className="flex items-start gap-3 text-sm text-body">
        <input type="checkbox" name="terms" required className="mt-0.5 h-4 w-4 shrink-0 rounded" />
        <span>
          Sumasang-ayon ako sa{" "}
          <a href="#" className="font-medium text-ink underline underline-offset-4">Mga tuntunin</a> at{" "}
          <a href="#" className="font-medium text-ink underline underline-offset-4">Privacy policy</a>.
        </span>
      </label>
      <div className="pt-1">
        <SubmitButton>Gumawa ng account</SubmitButton>
      </div>
    </form>
  );
}
