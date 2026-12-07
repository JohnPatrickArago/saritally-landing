import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "../components/auth/AuthShell";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Mag-log in | SariTally" };

export default function LoginPage() {
  return (
    <AuthShell
      title="Maligayang pagbabalik"
      subtitle="Mag-log in para makita ang listahan ng utang at benta ng tindahan mo."
      footer={
        <>
          Wala ka pang account?{" "}
          <Link href="/register" className="font-medium text-ink underline underline-offset-4">
            Gumawa ng account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
