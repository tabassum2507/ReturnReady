import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        coral: "#E8523A",
        teal: "#0D7377",
        "off-white": "#FDF8F5",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
};

export default config;
