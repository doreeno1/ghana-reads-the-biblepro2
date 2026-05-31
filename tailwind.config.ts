import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ghanaRed: "#ce1126",
        ghanaGold: "#fcd116",
        ghanaGreen: "#006b3f"
      }
    }
  },
  plugins: []
};

export default config;
