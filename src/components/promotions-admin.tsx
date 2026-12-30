"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useT } from "@/components/i18n-provider";
import type { PromocionEstado } from "@/lib/promociones";

export type PromocionForAdmin = {
  id: string;
  nombre: string;
  horas: number;
  precioUsd: number;
  activa: boolean;
  desde: string | null;
  hasta: string | null;
  estado: PromocionEstado;
};

type Draft = {
  id: string;
  nombre: string;
  horas: string;
  precioUsd: string;
  desde: string;
  hasta: string;
};

const fieldClass =
  "rounded border px-3 py-2 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30";

// Converts a datetime-local value (the admin's local time) to an ISO string.
function toIso(value: string) {
  return value ? new Date(value).toISOString() : null;
}

// Reverse of toIso: ISO string to the value a datetime-local input expects.
function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

export function PromotionsAdmin({ promociones }: { promociones: PromocionForAdmin[] }) {
  const router = useRouter();
  const { t } = useT();
  const [nombre, setNombre] = useState("");
  const [horas, setHoras] = useState("");
  const [precioUsd, setPrecioUsd] = useState("");
  const [activa, setActiva] = useState(false);
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);

  const statusLabel: Record<PromocionEstado, string> = {
    live: t("promo.statusLive"),
    hidden: t("promo.statusHidden"),
    scheduled: t("promo.statusScheduled"),
    expired: t("promo.statusExpired"),
  };

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (desde && hasta && new Date(desde) > new Date(hasta)) {
      setError(t("promo.endBeforeStart"));
      return;
    }

    setSaving(true);
    const res = await fetch("/api/admin/promociones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre,
        horas: Number(horas),
        precioUsd: Number(precioUsd),
        activa,
        desde: toIso(desde),
        hasta: toIso(hasta),
      }),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);

    if (!res.ok) {
      setError(data.error ?? t("promo.createFailed"));
      return;
    }

    setNombre("");
    setHoras("");
    setPrecioUsd("");
    setActiva(false);
    setDesde("");
    setHasta("");
    router.refresh();
  }

  function startEdit(promo: PromocionForAdmin) {
    setError(null);
    setDraft({
      id: promo.id,
      nombre: promo.nombre,
      horas: String(promo.horas),
      precioUsd: String(promo.precioUsd),
      desde: toLocalInput(promo.desde),
      hasta: toLocalInput(promo.hasta),
    });
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft) return;
    setError(null);

    if (draft.desde && draft.hasta && new Date(draft.desde) > new Date(draft.hasta)) {
      setError(t("promo.endBeforeStart"));
      return;
    }

    setBusyId(draft.id);
    const res = await fetch(`/api/admin/promociones/${draft.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: draft.nombre,
        horas: Number(draft.horas),
        precioUsd: Number(draft.precioUsd),
        desde: toIso(draft.desde),
        hasta: toIso(draft.hasta),
      }),
    });
    const data = await res.json().catch(() => ({}));
    setBusyId(null);

    if (!res.ok) {
      setError(data.error ?? t("promo.saveFailed"));
      return;
    }

    setDraft(null);
    router.refresh();
  }

  async function handleToggle(promo: PromocionForAdmin) {
    setBusyId(promo.id);
    setError(null);
    const res = await fetch(`/api/admin/promociones/${promo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ activa: !promo.activa }),
    });
    setBusyId(null);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? t("admin.saveFailed"));
      return;
    }
    router.refresh();
  }

  async function handleDelete(promo: PromocionForAdmin) {
    if (!window.confirm(t("promo.deleteConfirm"))) return;
    setBusyId(promo.id);
    setError(null);
    const res = await fetch(`/api/admin/promociones/${promo.id}`, { method: "DELETE" });
    setBusyId(null);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? t("admin.deleteFailed"));
      return;
    }
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleCreate} className="flex flex-col gap-3 rounded border p-4">
        <h3 className="text-sm font-medium">{t("promo.createTitle")}</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <label className="flex flex-col gap-1 text-sm font-medium">
            <span>{t("promo.name")}</span>
            <input
              required
              maxLength={80}
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            <span>{t("common.hours")}</span>
            <input
              required
              type="number"
              min={1}
              max={100}
              step={1}
              value={horas}
              onChange={(e) => setHoras(e.target.value)}
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            <span>{t("promo.price")}</span>
            <input
              required
              type="number"
              min={0.01}
              step={0.01}
              value={precioUsd}
              onChange={(e) => setPrecioUsd(e.target.value)}
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            <span>{t("promo.from")}</span>
            <input
              type="datetime-local"
              value={desde}
              onChange={(e) => setDesde(e.target.value)}
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            <span>{t("promo.until")}</span>
            <input
              type="datetime-local"
              value={hasta}
              onChange={(e) => setHasta(e.target.value)}
              className={fieldClass}
            />
          </label>
          <label className="flex items-center gap-2 self-end text-sm">
            <input
              type="checkbox"
              checked={activa}
              onChange={(e) => setActiva(e.target.checked)}
            />
            {t("promo.active")}
          </label>
        </div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={saving}
          className="self-start rounded bg-brand-600 px-3 py-1.5 text-sm text-white transition-all hover:scale-[1.03] hover:bg-brand-700 active:scale-95 disabled:opacity-50"
        >
          {saving ? t("common.saving") : t("promo.create")}
        </button>
      </form>

      {promociones.length === 0 ? (
        <p className="text-sm text-neutral-600">{t("promo.empty")}</p>
      ) : (
        <div className="overflow-x-auto rounded border">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-neutral-50 text-xs text-neutral-600 dark:bg-neutral-900">
              <tr>
                <th scope="col" className="px-3 py-2 font-medium">{t("promo.colOffer")}</th>
                <th scope="col" className="px-3 py-2 font-medium">{t("common.hours")}</th>
                <th scope="col" className="px-3 py-2 font-medium">{t("promo.price")}</th>
                <th scope="col" className="px-3 py-2 font-medium">{t("promo.colStatus")}</th>
                <th scope="col" className="px-3 py-2 font-medium">{t("admin.colActions")}</th>
              </tr>
            </thead>
            <tbody>
              {promociones.map((promo) =>
                draft?.id === promo.id ? (
                  <tr key={promo.id} className="border-b last:border-0">
                    <td colSpan={5} className="px-3 py-3">
                      <form onSubmit={handleSaveEdit} className="flex flex-col gap-3">
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          <label className="flex flex-col gap-1 text-sm font-medium">
                            <span>{t("promo.name")}</span>
                            <input
                              required
                              maxLength={80}
                              value={draft.nombre}
                              onChange={(e) => setDraft({ ...draft, nombre: e.target.value })}
                              className={fieldClass}
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-sm font-medium">
                            <span>{t("common.hours")}</span>
                            <input
                              required
                              type="number"
                              min={1}
                              max={100}
                              step={1}
                              value={draft.horas}
                              onChange={(e) => setDraft({ ...draft, horas: e.target.value })}
                              className={fieldClass}
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-sm font-medium">
                            <span>{t("promo.price")}</span>
                            <input
                              required
                              type="number"
                              min={0.01}
                              step={0.01}
                              value={draft.precioUsd}
                              onChange={(e) => setDraft({ ...draft, precioUsd: e.target.value })}
                              className={fieldClass}
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-sm font-medium">
                            <span>{t("promo.from")}</span>
                            <input
                              type="datetime-local"
                              value={draft.desde}
                              onChange={(e) => setDraft({ ...draft, desde: e.target.value })}
                              className={fieldClass}
                            />
                          </label>
                          <label className="flex flex-col gap-1 text-sm font-medium">
                            <span>{t("promo.until")}</span>
                            <input
                              type="datetime-local"
                              value={draft.hasta}
                              onChange={(e) => setDraft({ ...draft, hasta: e.target.value })}
                              className={fieldClass}
                            />
                          </label>
                        </div>
                        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                        <div className="flex gap-2">
                          <button
                            type="submit"
                            disabled={busyId === promo.id}
                            className="rounded bg-brand-600 px-3 py-1.5 text-sm text-white transition-all hover:scale-[1.03] hover:bg-brand-700 active:scale-95 disabled:opacity-50"
                          >
                            {busyId === promo.id ? t("common.saving") : t("promo.saveChanges")}
                          </button>
                          <button
                            type="button"
                            onClick={() => setDraft(null)}
                            className="rounded border px-3 py-1.5 text-sm transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900"
                          >
                            {t("promo.cancel")}
                          </button>
                        </div>
                      </form>
                    </td>
                  </tr>
                ) : (
                <tr key={promo.id} className="border-b last:border-0">
                  <td className="px-3 py-2 font-medium">{promo.nombre}</td>
                  <td className="px-3 py-2">{promo.horas}</td>
                  <td className="px-3 py-2">${promo.precioUsd.toFixed(2)}</td>
                  <td className="px-3 py-2">{statusLabel[promo.estado]}</td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => startEdit(promo)}
                        disabled={busyId === promo.id}
                        className="text-xs text-brand-600 underline transition-colors hover:text-brand-700 disabled:opacity-50 dark:hover:text-brand-300"
                      >
                        {t("promo.edit")}
                      </button>
                      <button
                        onClick={() => handleToggle(promo)}
                        disabled={busyId === promo.id}
                        className="text-xs text-brand-600 underline transition-colors hover:text-brand-700 disabled:opacity-50 dark:hover:text-brand-300"
                      >
                        {promo.activa ? t("promo.hide") : t("promo.show")}
                      </button>
                      <button
                        onClick={() => handleDelete(promo)}
                        disabled={busyId === promo.id}
                        className="text-xs text-red-600 underline transition-colors hover:text-red-500 disabled:opacity-50"
                      >
                        {t("common.delete")}
                      </button>
                    </div>
                  </td>
                </tr>
                ),
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
