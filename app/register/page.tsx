import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import AuthShell from "../components/auth/AuthShell";
import RegisterForm from "./RegisterForm";

export const metadata: Metadata = { title: "Gumawa ng account | SariTally" };

export default function RegisterPage() {
  return (
    <AuthShell
      title="Simulan ang tindahan mo"
      subtitle="Mga 2 minuto lang. Libre para sa isang tindahan."
      footer={
        <>
          May account ka na?{" "}
          <Link href="/login" className="font-medium text-ink underline underline-offset-4">
            Mag-log in
          </Link>
        </>
      }
    >
      <Suspense>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
