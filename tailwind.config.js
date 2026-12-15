/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    fontFamily: { sans: ["Outfit", "sans-serif"], mono: ["Space Mono", "monospace"] },
    colors: { ink: "#14061f", panel: "#200a38", neon: "#ff3d9a", violet: "#2de2e6", amber: "#ffa53c" },
    boxShadow: { glow: "0 0 45px rgba(255,61,154,.22)" }
  }},
  plugins: []
};
