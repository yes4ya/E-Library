/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // 🎨 Palet E-Library: indigo (utama) + amber (aksen) + ink (teks)
      colors: {
        primary: {
          50: "#EEF2FF",
          100: "#E0E7FF",
          200: "#C7D2FE",
          300: "#A5B4FC",
          400: "#818CF8",
          500: "#6366F1",
          600: "#4F46E5",
          700: "#4338CA",
          800: "#3730A3",
          900: "#312E81",
          950: "#1E1B4B",
        },
        accent: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#D97706",
          700: "#B45309",
        },
        ink: {
          DEFAULT: "#0F172A",
          soft: "#334155",
          muted: "#64748B",
        },
        cream: "#FFF7E6",
      },

      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },

      container: {
        center: true,
        padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
        screens: { "2xl": "1280px" },
      },

      fontSize: {
        display: ["clamp(2.25rem, 5vw, 4rem)", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
        h2: ["clamp(1.75rem, 3.2vw, 2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        lead: ["clamp(1rem, 1.4vw, 1.175rem)", { lineHeight: "1.7" }],
      },

      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,0.04), 0 4px 16px rgba(15,23,42,0.06)",
        "card-hover": "0 2px 4px rgba(15,23,42,0.06), 0 16px 32px rgba(15,23,42,0.10)",
        glow: "0 10px 30px -10px rgba(79,70,229,0.55)",
      },

      keyframes: {
        marquee: { "0%": { transform: "translateX(0%)" }, "100%": { transform: "translateX(-50%)" } },
        "marquee-reverse": { "0%": { transform: "translateX(-50%)" }, "100%": { transform: "translateX(0%)" } },
        "spin-reverse": { from: { transform: "rotate(360deg)" }, to: { transform: "rotate(0deg)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
      },
      animation: {
        "marquee-fast": "marquee 11s linear infinite",
        "marquee-medium": "marquee 18s linear infinite",
        "marquee-reverse-slow": "marquee-reverse 30s linear infinite",
        "spin-slow": "spin 10s linear infinite",
        "spin-reverse": "spin-reverse 10s linear infinite",
        float: "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
