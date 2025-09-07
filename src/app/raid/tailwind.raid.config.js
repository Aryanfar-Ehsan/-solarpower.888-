import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: "class",
  content: [
    "./src/app/raid/**/*.{js,ts,jsx,tsx}", // فقط روی صفحات Raid اعمال بشه
  ],
  theme: {
    extend: {
      colors: {
        raidBg: "#252525",   // رنگ پس‌زمینه‌ی صفحه Raid
        raidBox: "#2a2a2a",  // رنگ باکس
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: ["light", "dark"],
  },
};

export default config;
