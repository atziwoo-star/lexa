// Lexa Lab brand mark: a speech bubble holding an "L", with a coral dot.
// Colors come from the brand tokens in globals.css (--color-brand-700 / --color-accent-500).
export function LexaMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M24 8H76A18 18 0 0 1 94 26V54A18 18 0 0 1 76 72H44L24 94V72H24A18 18 0 0 1 6 54V26A18 18 0 0 1 24 8Z"
        className="fill-brand-700"
      />
      <path
        d="M36 28V56H66"
        fill="none"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-background"
      />
      <circle cx="74" cy="27" r="8" className="fill-accent-500" />
    </svg>
  );
}

// Wordmark used in headers: "lexa" in teal, "lab" in coral.
export function LexaWordmark({ size = 26 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2">
      <LexaMark size={size} />
      <span className="text-lg font-semibold leading-none tracking-tight">
        <span className="text-brand-700 dark:text-brand-300">lexa</span>{" "}
        <span className="text-accent-600 dark:text-accent-400">lab</span>
      </span>
    </span>
  );
}
