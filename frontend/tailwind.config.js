import { readFileSync } from "node:fs";
// One shared palette for CSS and Tailwind, matching templates/DESIGN.md.
const tokens = readFileSync(
  new URL("./src/design-tokens.css", import.meta.url),
  "utf8",
);
const palette = Object.fromEntries(
  [...tokens.matchAll(/--color-([\w-]+):\s*(#[a-f\d]{6})/gi)].map(
    ([, name, value]) => [name, value],
  ),
);
export default {
  darkMode: "class",
  theme: {
    extend: {
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem",
      },
      spacing: {
        margin: "2rem",
        "space-xl": "2.5rem",
        "space-md": "1rem",
        "space-lg": "1.5rem",
        "gutter-mobile": "0.75rem",
        "space-sm": "0.5rem",
        "margin-mobile": "1rem",
        "space-xs": "0.25rem",
        gutter: "1.5rem",
        0.2: "0.05rem",
      },
      fontFamily: {
        "label-code-md": ["JetBrains Mono"],
        "body-lg": ["Inter"],
        "body-sm": ["Inter"],
        "body-md": ["Inter"],
        "label-code-lg": ["JetBrains Mono"],
        "headline-md": ["Inter"],
        "headline-xl-mobile": ["Inter"],
        "label-code-sm": ["JetBrains Mono"],
        "headline-lg-mobile": ["Inter"],
        "headline-xl": ["Inter"],
        "headline-lg": ["Inter"],
        mono: ["JetBrains Mono", "monospace"],
        sans: ["Inter", "sans-serif"],
      },
      fontSize: {
        "label-code-md": [
          "13px",
          {
            lineHeight: "18px",
            fontWeight: "500",
          },
        ],
        "body-lg": [
          "16px",
          {
            lineHeight: "24px",
            fontWeight: "400",
          },
        ],
        "body-sm": [
          "12px",
          {
            lineHeight: "16px",
            fontWeight: "400",
          },
        ],
        "body-md": [
          "14px",
          {
            lineHeight: "20px",
            fontWeight: "400",
          },
        ],
        "label-code-lg": [
          "16px",
          {
            lineHeight: "20px",
            letterSpacing: "-0.01em",
            fontWeight: "500",
          },
        ],
        "headline-md": [
          "20px",
          {
            lineHeight: "28px",
            fontWeight: "600",
          },
        ],
        "headline-xl-mobile": [
          "32px",
          {
            lineHeight: "40px",
            letterSpacing: "-0.01em",
            fontWeight: "700",
          },
        ],
        "label-code-sm": [
          "11px",
          {
            lineHeight: "14px",
            letterSpacing: "0.05em",
            fontWeight: "600",
          },
        ],
        "headline-lg-mobile": [
          "24px",
          {
            lineHeight: "32px",
            letterSpacing: "-0.01em",
            fontWeight: "600",
          },
        ],
        "headline-xl": [
          "48px",
          {
            lineHeight: "56px",
            letterSpacing: "-0.02em",
            fontWeight: "700",
          },
        ],
        "headline-lg": [
          "32px",
          {
            lineHeight: "40px",
            letterSpacing: "-0.015em",
            fontWeight: "600",
          },
        ],
      },
    },
    colors: {
      ...palette,
      transparent: "transparent",
      current: "currentColor",
      inherit: "inherit",
    },
  },
  content: {
    relative: true,
    files: ["./index.html", "./src/**/*.{js,jsx}"],
  },
};
