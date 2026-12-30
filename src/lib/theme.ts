export const THEME_STORAGE_KEY = "lexa-theme";

// Runs before first paint (see layout.tsx) so the saved or system theme applies
// without a flash. Kept as a string because it has to run before React hydrates.
export const themeInitScript = `(function(){try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark");}catch(e){}})();`;
