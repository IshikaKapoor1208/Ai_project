import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        steel: "#8b98a7",
        frost: "#d9e4f2",
        accent: "#b4884c"
      },
      backgroundImage: {
        "spotlight-radial":
          "radial-gradient(circle at center, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 35%, rgba(5,5,5,0.82) 100%)"
      },
      boxShadow: {
        halo: "0 0 120px rgba(180, 136, 76, 0.14)"
      },
      letterSpacing: {
        label: "0.3em"
      }
    }
  },
  plugins: []
};

export default config;
