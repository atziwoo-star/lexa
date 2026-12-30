// Simplified flags drawn in SVG, so they look the same on every OS
// (emoji flags show as letters on Windows).
import type { Locale } from "@/lib/i18n/locales";

export function FlagIcon({ locale, className = "" }: { locale: Locale; className?: string }) {
  const props = {
    viewBox: "0 0 36 24",
    className: `h-4 w-6 shrink-0 rounded-[2px] shadow-sm ring-1 ring-black/10 ${className}`,
    "aria-hidden": true as const,
    focusable: false as const,
  };

  switch (locale) {
    case "es":
      // Spain: red / yellow / red, 1:2:1.
      return (
        <svg {...props}>
          <rect width="36" height="24" fill="#c60b1e" />
          <rect y="6" width="36" height="12" fill="#ffc400" />
        </svg>
      );
    case "en":
      // United States: 13 stripes and a blue canton with white stars.
      return (
        <svg {...props}>
          <rect width="36" height="24" fill="#fff" />
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} y={i * 3.69 * 2} width="36" height="1.85" fill="#b22234" />
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={`b${i}`} y={i * 3.69 * 2 + 3.69} width="36" height="1.85" fill="#b22234" />
          ))}
          <rect width="16" height="12.9" fill="#3c3b6e" />
          {Array.from({ length: 12 }, (_, i) => (
            <circle
              key={i}
              cx={2 + (i % 4) * 3.8 + (Math.floor(i / 4) % 2) * 1.9}
              cy={2 + Math.floor(i / 4) * 3.4}
              r="0.7"
              fill="#fff"
            />
          ))}
        </svg>
      );
    case "ko":
      // South Korea: white field, red-and-blue taegeuk, four trigrams.
      return (
        <svg {...props}>
          <rect width="36" height="24" fill="#fff" />
          <circle cx="18" cy="12" r="5.6" fill="#cd2e3a" />
          <path d="M18 6.4a5.6 5.6 0 0 1 0 11.2a2.8 2.8 0 0 1 0-5.6a2.8 2.8 0 0 0 0-5.6z" fill="#0047a0" />
          <g stroke="#000" strokeWidth="1.1">
            <path d="M5 5h6M5 7.5h6M5 10h6" />
            <path d="M25 5h6M25 7.5h2.6M28.4 7.5h2.6M25 10h6" />
            <path d="M5 14h2.6M8.4 14h2.6M5 16.5h6M5 19h2.6M8.4 19h2.6" />
            <path d="M25 14h6M25 16.5h2.6M28.4 16.5h2.6M25 19h6" />
          </g>
        </svg>
      );
    case "ja":
      // Japan: white with a red disc.
      return (
        <svg {...props}>
          <rect width="36" height="24" fill="#fff" />
          <circle cx="18" cy="12" r="6" fill="#bc002d" />
        </svg>
      );
  }
}
