/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-poppins)", "Poppins", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "IBM Plex Mono", "monospace"],
      },
      colors: {
        panda: {
          blue: "#48A3FE",
          blueInk: "#1667C2",
          blue100: "#D3E8FF",
          blue50: "#EAF4FF",
          ink: "#222429",
          ink2: "#4A505C",
          muted: "#7B8291",
          panel: "#F2F5F9",
          panel2: "#E9EEF5",
          footer: "#F8F9FB",
          line: "#E5E8EE",
          line2: "#D6DBE4",
          green: "#2F9E6A",
          greenTint: "#D8F3E5",
          amber: "#F0A02B",
          amberInk: "#94590A",
          amber50: "#FFF3DF",
        },
      },
    },
  },
  plugins: [],
};
