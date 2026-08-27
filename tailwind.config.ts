import type { Config } from "tailwindcss";

/**
 * Kratya design tokens.
 *
 * The live kratya.ai could not be reached from the build environment, so the
 * palette and type scale below are documented defaults chosen to match the
 * PRD's target feeling (editorial + enterprise software + operating system).
 * Swap the hex values here and the whole site follows.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#FBFAF7",
          sunk: "#F4F2ED",
          raised: "#FFFFFF",
        },
        ink: {
          DEFAULT: "#101211",
          70: "#4A4E4C",
          50: "#676B68",
          30: "#8E938F",
        },
        console: {
          DEFAULT: "#101312",
          raised: "#171B1A",
          hi: "#1F2422",
        },
        rule: {
          DEFAULT: "#E2DFD7",
          strong: "#CFCBC0",
          dark: "rgba(255,255,255,0.10)",
          "dark-strong": "rgba(255,255,255,0.18)",
        },
        clay: {
          DEFAULT: "#BE4A26",
          soft: "#F3E2DA",
          deep: "#8E3419",
        },
        signal: {
          good: "#2E6B4F",
          warn: "#A97A16",
          risk: "#9E2B23",
          info: "#2B5B7A",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(2.125rem, 4.6vw, 4.25rem)", { lineHeight: "0.98", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.25rem, 4.6vw, 3.75rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(1.75rem, 3.2vw, 2.75rem)", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.375rem, 2.2vw, 1.875rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        eyebrow: ["0.6875rem", { lineHeight: "1", letterSpacing: "0.16em" }],
        micro: ["0.6875rem", { lineHeight: "1.3", letterSpacing: "0.04em" }],
      },
      borderRadius: {
        none: "0",
        sm: "2px",
        DEFAULT: "3px",
        md: "4px",
        lg: "6px",
        xl: "8px",
      },
      maxWidth: {
        shell: "1240px",
        prose: "62ch",
      },
      spacing: {
        section: "clamp(4.5rem, 9vw, 8.5rem)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "rise-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "none" },
        },
        "caret-blink": { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: {
        "rise-in": "rise-in 0.5s cubic-bezier(0.16,1,0.3,1) both",
        "caret-blink": "caret-blink 1.05s steps(1) infinite",
        marquee: "marquee 42s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
