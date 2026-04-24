import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        cafe: {
          cream: "#F7EFE2",
          linen: "#FBF7EF",
          warmWhite: "#FFFDF8",
          latte: "#D9B98F",
          caramel: "#B77A44",
          mocha: "#5B3824",
          espresso: "#24150F",
          olive: "#81775F",
          copper: "#C8844D"
        }
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        luxe: "0 30px 80px -35px rgba(91, 56, 36, 0.55)",
        glow: "0 0 60px rgba(201, 132, 77, 0.28)"
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(91,56,36,.10) 1px, transparent 0)",
        radialWarm: "radial-gradient(circle at top left, rgba(217,185,143,.35), transparent 36rem)"
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } }
      },
      animation: { float: "float 6s ease-in-out infinite" }
    }
  },
  plugins: [animate]
};
export default config;
