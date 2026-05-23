import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#F8F5F0",
        surface: "#EDE8E0",
        "dust-grey": "#1A1714",
        "dusty-taupe": "#8B6F5E",
        "stone-brown": "#9E8E82",
        silver: "#5C4F47",
        "coffee-bean": "#7A5C4E",
        gold: "#C9A96E",
        "gold-light": "#E8D5A3",
      },
      fontFamily: {
        clash: ["'Clash Display'", "sans-serif"],
        satoshi: ["'Satoshi'", "sans-serif"],
        jakarta: ["var(--font-jakarta)", "sans-serif"],
      },
      screens: {
        xs: "375px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        "3xl": "1920px",
      },
      backgroundImage: {
        "warm-vignette":
          "radial-gradient(ellipse at center, transparent 40%, rgba(139,111,94,0.08) 100%)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      borderColor: {
        warm: "rgba(26, 23, 20, 0.1)",
        DEFAULT: "rgba(26, 23, 20, 0.1)",
      },
      divideColor: {
        warm: "rgba(26, 23, 20, 0.1)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
