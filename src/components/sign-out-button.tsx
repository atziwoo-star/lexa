"use client";

import { useT } from "@/components/i18n-provider";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton() {
  const { t } = useT();
  return (
    <button
      className="text-sm text-neutral-600 underline transition-colors hover:text-foreground"
      onClick={async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        window.location.href = "/login";
      }}
    >
      {t("common.signOut")}
    </button>
  );
}
