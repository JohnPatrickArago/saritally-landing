"use client";

import { PhoneField, PinField, SubmitButton } from "../components/auth/fields";

// UI only for now: submitting does nothing.
export default function LoginForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
      <PhoneField name="phone" required />
      <PinField
        name="pin"
        required
        aside={
          <a href="#" className="text-sm font-normal text-leaf hover:underline hover:underline-offset-4">
            Nakalimutan ang PIN?
          </a>
        }
      />
      <div className="pt-1">
        <SubmitButton>Mag-log in</SubmitButton>
      </div>
    </form>
  );
}
