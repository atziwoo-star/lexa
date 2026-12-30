import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { getHourlyPriceUsd } from "@/lib/settings";
import { getT } from "@/lib/i18n/server";
import { idiomaLabel } from "@/lib/i18n/translate";
import { SignOutButton } from "@/components/sign-out-button";
import { Reveal } from "@/components/reveal";
import { LexaWordmark } from "@/components/lexa-logo";
import { MethodologySection } from "@/components/methodology-section";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";

// Search results keep English; the page itself follows the visitor's language.
export async function generateMetadata(): Promise<Metadata> {
  const hourlyPriceUsd = await getHourlyPriceUsd();
  const description = `Live virtual English, Spanish, and Korean classes in small groups of up to 5 students, with real teachers. Book classes that fit your timezone, starting at $${hourlyPriceUsd}/hour.`;

  return {
    description,
    openGraph: { description },
    twitter: { description },
  };
}

export default async function Home() {
  const [user, hourlyPriceUsd, { t }] = await Promise.all([
    getCurrentUser(),
    getHourlyPriceUsd(),
    getT(),
  ]);
  const dashboardPath =
    user?.rol === "PROFESOR" ? "/teacher" : user?.rol === "ADMIN" ? "/admin" : "/student";
  const price = `$${hourlyPriceUsd}`;

  const steps = [
    { title: t("landing.step1Title"), body: t("landing.step1Body", { price }) },
    { title: t("landing.step2Title"), body: t("landing.step2Body") },
    { title: t("landing.step3Title"), body: t("landing.step3Body") },
  ];

  const languages = [
    { code: "EN", name: idiomaLabel(t, "INGLES"), tagline: t("landing.tagEN") },
    { code: "ES", name: idiomaLabel(t, "ESPANOL"), tagline: t("landing.tagES") },
    { code: "KO", name: idiomaLabel(t, "COREANO"), tagline: t("landing.tagKO") },
  ];

  const reasons = [
    {
      title: t("landing.whySmallTitle"),
      body: t("landing.whySmallBody"),
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 19.5a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3M9 12.75a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm10.5 6.75a2.5 2.5 0 0 0-2.24-2.49M16.5 12.5a2.5 2.5 0 1 0 0-5"
        />
      ),
    },
    {
      title: t("landing.whyLiveTitle"),
      body: t("landing.whyLiveBody"),
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 10.5 20.03 8a1 1 0 0 1 1.47.88v6.24a1 1 0 0 1-1.47.88l-4.28-2.5M4.5 6.75h9a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-9a1.5 1.5 0 0 1-1.5-1.5v-7.5a1.5 1.5 0 0 1 1.5-1.5Z"
        />
      ),
    },
    {
      title: t("landing.whyFlexTitle"),
      body: t("landing.whyFlexBody"),
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 7.5v5l3 1.5m6-1.5a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      ),
    },
    {
      title: t("landing.whyCancelTitle"),
      body: t("landing.whyCancelBody"),
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m9 12.75 2.25 2.25 4.5-4.5M12 3.75c2.53 1.53 4.94 1.79 6.75 1.5.4 4.83-.9 10.83-6.75 15-5.85-4.17-7.15-10.17-6.75-15 1.81.29 4.22.03 6.75-1.5Z"
        />
      ),
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Lexa",
    url: process.env.NEXT_PUBLIC_APP_URL ?? "https://www.lexalab.net",
    description:
      "Live virtual English, Spanish, and Korean classes in small groups of up to 5 students, with real teachers.",
    priceRange: `$${hourlyPriceUsd}/hour`,
    availableLanguage: ["English", "Spanish", "Korean"],
  };

  const heroCtaClass =
    "rounded bg-brand-600 px-5 py-2.5 text-white transition-all hover:scale-105 hover:bg-brand-700 hover:shadow-lg active:scale-95";

  return (
    <div className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="sticky top-0 z-10 border-b border-neutral-200 bg-background/80 backdrop-blur-md dark:border-neutral-800">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
          <LexaWordmark size={28} />
          <nav className="flex items-center gap-3 text-sm sm:gap-4">
            <LanguageSwitcher />
            <ThemeToggle />
            {user ? (
              <>
                <Link
                  href={dashboardPath}
                  className="text-neutral-600 transition-colors hover:text-foreground hover:underline"
                >
                  {t("common.dashboard")}
                </Link>
                <SignOutButton />
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-neutral-600 transition-colors hover:text-foreground hover:underline"
                >
                  {t("common.logIn")}
                </Link>
                <Link
                  href="/register"
                  className="rounded bg-brand-600 px-3 py-1.5 text-white transition-all hover:scale-105 hover:bg-brand-700 active:scale-95"
                >
                  {t("common.signUp")}
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="animate-blob pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-[80%] rounded-full bg-brand-400/20 blur-3xl dark:bg-brand-500/10"
          />
          <div
            aria-hidden
            className="animate-blob pointer-events-none absolute top-0 left-1/2 h-72 w-72 translate-x-[20%] rounded-full bg-accent-400/20 blur-3xl dark:bg-accent-500/10"
            style={{ animationDelay: "-7s" }}
          />
          <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-6 py-20 text-center">
            <p className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium tracking-wide text-brand-700 uppercase dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-500" />
              {t("landing.badge")}
            </p>
            <h1
              className="animate-fade-in-up text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
              style={{ animationDelay: "60ms" }}
            >
              {t("landing.heroLine1")}              <span className="text-accent-600 dark:text-accent-400">{t("landing.heroAccent")}</span>
            </h1>
            <p
              className="animate-fade-in-up max-w-xl text-lg text-neutral-600"
              style={{ animationDelay: "120ms" }}
            >
              {t("landing.heroBody")}
            </p>
            <div
              className="animate-fade-in-up flex gap-3"
              style={{ animationDelay: "240ms" }}
            >
              {user ? (
                <Link href={dashboardPath} className={heroCtaClass}>
                  {t("landing.goToDashboard")}
                </Link>
              ) : (
                <>
                  <Link href="/register" className={heroCtaClass}>
                    {t("landing.getStarted")}
                  </Link>
                  <Link
                    href="/login"
                    className="rounded border px-5 py-2.5 transition-all hover:scale-105 hover:bg-neutral-50 active:scale-95 dark:hover:bg-neutral-900"
                  >
                    {t("common.logIn")}
                  </Link>
                </>
              )}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-6 py-16">
          <Reveal>
            <h2 className="mb-8 text-center text-2xl font-semibold">
              {t("landing.howTitle")}
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="group h-full rounded border px-5 py-6 transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-md">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-medium text-white transition-transform group-hover:scale-110">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-medium">{step.title}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-6 py-16">
          <Reveal>
            <h2 className="mb-8 text-center text-2xl font-semibold">
              {t("landing.langTitle")}
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-3">
            {languages.map((lang, i) => (
              <Reveal key={lang.code} delay={i * 100}>
                <div className="group h-full rounded border bg-neutral-50 px-5 py-6 transition-all hover:-translate-y-1 hover:shadow-md dark:bg-neutral-900">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-semibold text-white transition-transform group-hover:scale-110">
                    {lang.code}
                  </span>
                  <h3 className="mt-3 text-lg font-medium">{lang.name}</h3>
                  <p className="mt-2 text-sm text-neutral-600">
                    {lang.tagline}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-6 py-16">
          <Reveal>
            <h2 className="mb-8 text-center text-2xl font-semibold">
              {t("landing.whyTitle")}
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {reasons.map((reason, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="group flex h-full gap-4 rounded border px-5 py-6 transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-md">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-transform group-hover:scale-110 dark:bg-brand-950">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      className="h-5 w-5"
                    >
                      {reason.icon}
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-lg font-medium">{reason.title}</h3>
                    <p className="mt-2 text-sm text-neutral-600">
                      {reason.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section
          id="methodology"
          className="mx-auto w-full max-w-5xl scroll-mt-24 px-6 py-16"
        >
          <Reveal>
            <MethodologySection />
          </Reveal>
        </section>

        <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-6 py-16 text-center">
          <Reveal className="flex w-full flex-col items-center gap-4">
            <h2 className="text-2xl font-semibold">{t("landing.pricingTitle")}</h2>
            <p className="max-w-xl text-neutral-600">
              {t("landing.pricingBody", { price })}
            </p>
            <Link href={user ? dashboardPath : "/register"} className={heroCtaClass}>
              {user ? t("landing.goToDashboard") : t("landing.getStarted")}
            </Link>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-neutral-200 px-6 py-10 text-sm text-neutral-500 dark:border-neutral-800">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-5 sm:flex-row sm:justify-between">
          <LexaWordmark size={22} />
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a href="#methodology" className="transition-colors hover:text-foreground hover:underline">
              {t("landing.methodology")}
            </a>
            {user ? (
              <Link href={dashboardPath} className="transition-colors hover:text-foreground hover:underline">
                {t("common.dashboard")}
              </Link>
            ) : (
              <>
                <Link href="/login" className="transition-colors hover:text-foreground hover:underline">
                  {t("common.logIn")}
                </Link>
                <Link href="/register" className="transition-colors hover:text-foreground hover:underline">
                  {t("common.signUp")}
                </Link>
              </>
            )}
          </nav>
        </div>
        <p className="mt-6 text-center">
          {t("landing.footer", { year: new Date().getFullYear() })}
        </p>
      </footer>
    </div>
  );
}
