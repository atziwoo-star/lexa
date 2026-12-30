"use client";

import { useEffect, useState } from "react";
import { useT } from "@/components/i18n-provider";
import { urlBase64ToUint8Array } from "@/lib/push-client";

type Status = "unsupported" | "loading" | "denied" | "subscribed" | "unsubscribed";

export function PushNotificationsToggle() {
  const { t } = useT();
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function checkStatus() {
      if (
        typeof window === "undefined" ||
        !("serviceWorker" in navigator) ||
        !("PushManager" in window)
      ) {
        setStatus("unsupported");
        return;
      }

      if (Notification.permission === "denied") {
        setStatus("denied");
        return;
      }

      const registration = await navigator.serviceWorker.ready;
      const existing = await registration.pushManager.getSubscription();
      setStatus(existing ? "subscribed" : "unsubscribed");
    }

    checkStatus();
  }, []);

  async function handleEnable() {
    setError(null);
    setStatus("loading");

    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setStatus(permission === "denied" ? "denied" : "unsubscribed");
        return;
      }

      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(
          process.env.NEXT_PUBLIC_WEB_PUSH_PUBLIC_KEY!,
        ),
      });

      const res = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(subscription.toJSON()),
      });
      if (!res.ok) throw new Error("Could not save subscription");

      setStatus("subscribed");
    } catch {
      setError(t("push.enableError"));
      setStatus("unsubscribed");
    }
  }

  async function handleDisable() {
    setError(null);
    setStatus("loading");

    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();

      if (subscription) {
        await fetch("/api/push/unsubscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ endpoint: subscription.endpoint }),
        });
        await subscription.unsubscribe();
      }

      setStatus("unsubscribed");
    } catch {
      setError(t("push.disableError"));
      setStatus("subscribed");
    }
  }

  if (status === "unsupported") {
    return <p className="text-sm text-neutral-600">{t("push.unsupported")}</p>;
  }

  if (status === "denied") {
    return <p className="text-sm text-neutral-600">{t("push.denied")}</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-neutral-600">{t("push.hint")}</p>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {status === "subscribed" ? (
        <button
          onClick={handleDisable}
          className="self-start rounded border px-3 py-2 text-sm transition-all hover:scale-[1.02] hover:shadow-md active:scale-95"
        >
          {t("push.disable")}
        </button>
      ) : (
        <button
          onClick={handleEnable}
          disabled={status === "loading"}
          className="self-start rounded bg-brand-600 px-3 py-2 text-sm text-white transition-all hover:scale-[1.02] hover:bg-brand-700 hover:shadow-md active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
        >
          {status === "loading" ? t("common.loading") : t("push.enable")}
        </button>
      )}
    </div>
  );
}
