import type { Metadata } from "next";
import { AuthShell } from "@/components/auth-shell";
import { LoginForm } from "@/components/login-form";
import { getT } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Log in",
  robots: { index: false, follow: true },
};

export default async function LoginPage() {
  const { t } = await getT();
  return (
    <AuthShell title={t("auth.loginTitle")}>
      <LoginForm />
    </AuthShell>
  );
}
