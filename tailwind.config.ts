import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1f2933",
        paper: "#fbfaf7",
        line: "#dedbd2",
        moss: "#637568",
        clay: "#a45d43",
        brass: "#b38b35"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "PingFang SC", "Microsoft YaHei", "sans-serif"],
        serif: ["Noto Serif SC", "Source Han Serif SC", "ui-serif", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 16px 45px rgba(31, 41, 51, 0.08)"
      }
    }
  },
  plugins: [require("@tailwindcss/typography")]
};

export default config;
