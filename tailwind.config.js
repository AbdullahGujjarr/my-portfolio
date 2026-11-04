/** @type {import('tailwindcss').Config} */

const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      sm: "480px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    colors: {
      bg: token("bg"),
      surface: token("surface"),
      raised: token("raised"),
      line: token("line"),
      ink: token("ink"),
      muted: token("muted"),
      accent: token("accent"),
      onAccent: token("on-accent"),
      cyan: token("cyan"),
      white: "#ffffff",
      black: "#000000",
      transparent: "transparent",
      current: "currentColor",
    },
    fontFamily: {
      display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
      body: ['"DM Sans"', "system-ui", "sans-serif"],
      mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
    },
    extend: {
      boxShadow: {
        card: "0 1px 2px rgb(0 0 0 / 0.12), 0 12px 32px -16px rgb(0 0 0 / 0.35)",
        lift: "0 2px 4px rgb(0 0 0 / 0.14), 0 28px 56px -24px rgb(0 0 0 / 0.5)",
      },
      animation: {
        marquee: "marquee 40s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
