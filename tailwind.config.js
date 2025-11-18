module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Playfair Display", "sans-serif", "Space Grotesk"],
        body: ["Inter", "sans-serif"],
        accent: ["Poppins", "sans-serif"],
      },

      keyframes: {
        /* ✅ Your original animations */
        starPulse: {
          "0%": { transform: "scale(1)", opacity: "0.9", filter: "blur(0px)" },
          "50%": { transform: "scale(1.5)", opacity: "0.5", filter: "blur(2px)" },
          "100%": { transform: "scale(1)", opacity: "0.9", filter: "blur(4px)" },
        },
        rotateGradient: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        glowPulse: {
          "0%": { filter: "drop-shadow(0 0 5px #3b82f6)" },
          "50%": { filter: "drop-shadow(0 0 15px #60a5fa)" },
          "100%": { filter: "drop-shadow(0 0 5px #3b82f6)" },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },

        /* ✅ New animations for card floating + shine sweep */
        float: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
          "100%": { transform: "translateY(0px)" },
        },
        shine: {
          "0%": { transform: "translateX(-120%) skewX(-15deg)" },
          "100%": { transform: "translateX(120%) skewX(-15deg)" },
        },
      },

      animation: {
        starPulse: "starPulse 4s ease-in-out infinite",
        rotateGradient: "rotateGradient 4s ease infinite",
        glowPulse: "glowPulse 2s infinite",
        fadeUp: "fadeUp 1s ease forwards",
        float: "float 4s ease-in-out infinite",
        shine: "shine 3s ease-in-out infinite",
      },
      
    },
  },
  plugins: [],
};
