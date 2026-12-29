"use client";

import { useState } from "react";
import {
  methodologyContent,
  methodologyLanguages,
  type MethodologyLang,
} from "@/lib/methodology-content";

export function MethodologySection() {
  const [lang, setLang] = useState<MethodologyLang>("en");
  const [open, setOpen] = useState(false);
  const content = methodologyContent[lang];

  function handleTabKeyDown(e: React.KeyboardEvent, index: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : -1;
    const next =
      methodologyLanguages[
        (index + step + methodologyLanguages.length) % methodologyLanguages.length
      ];
    setLang(next.code);
    document.getElementById(`methodology-tab-${next.code}`)?.focus();
  }

  return (
    <div className="rounded border px-5 py-6 sm:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 lang={lang} className="text-2xl font-semibold">
            {content.title}
          </h2>
          <p lang={lang} className="mt-2 max-w-xl text-sm text-neutral-600 break-keep">
            {content.teaser}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Language"
          className="flex shrink-0 gap-1 self-start rounded-full border p-1 text-sm"
        >
          {methodologyLanguages.map((l, i) => (
            <button
              key={l.code}
              id={`methodology-tab-${l.code}`}
              role="tab"
              type="button"
              aria-selected={lang === l.code}
              aria-controls="methodology-panel"
              tabIndex={lang === l.code ? 0 : -1}
              onClick={() => setLang(l.code)}
              onKeyDown={(e) => handleTabKeyDown(e, i)}
              className={`rounded-full px-3 py-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 ${
                lang === l.code
                  ? "bg-brand-600 text-white"
                  : "text-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-900"
              }`}
            >
              {l.tabLabel}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        lang={lang}
        aria-expanded={open}
        aria-controls="methodology-panel"
        onClick={() => setOpen((v) => !v)}
        className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-700 transition-colors hover:text-brand-700 dark:hover:text-brand-300 dark:text-brand-300 dark:hover:text-brand-200"
      >
        {open ? content.close : content.open}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
          className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div
        id="methodology-panel"
        role="tabpanel"
        aria-labelledby={`methodology-tab-${lang}`}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div
            lang={lang}
            className="space-y-4 pt-5 text-sm leading-relaxed text-neutral-700 break-keep dark:text-neutral-300"
          >
            {content.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
