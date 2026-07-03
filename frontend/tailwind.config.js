/** @type {import('tailwindcss').Config} */
export default {
  // "class" strategy: dark mode activates when a "dark" class is on <html>,
  // not based on OS settings. This lets our own toggle button control it.
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // These map to CSS variables defined in index.css, which change
      // value depending on whether the "dark" class is present.
      // This way our components just use bg-background, text-text, etc.
      // and never have to think about light/dark directly.
      colors: {
        background: "var(--color-background)",
        primary: "var(--color-primary)",
        text: "var(--color-text)",
        card: "var(--color-card)",
        accent: "var(--color-accent)",
        secondary: "var(--color-secondary)",
      },
    },
  },
  plugins: [],
};
