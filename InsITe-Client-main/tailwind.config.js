/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        navbar: "var(--color-navbar)",
        navbar_hover: "var(--color-navbar-hover)",
        banner: "var(--color-banner)",
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",
        foreground_hover: "var(--color-foreground-hover)",
        foreground_dark: "var(--color-foreground-dark)",
        platform: "var(--color-platform)",
        platform_hover: "var(--color-platform-hover)",
        button: "var(--color-button)",
        button_hover: "var(--color-button-hover)",
        button_text: "var(--color-button-text)",
        muted:"var(--color-muted)",
        error:"var(--color-errors)",
        success: "var(--color-success)",
      },
    },
  },
  plugins: [],
}