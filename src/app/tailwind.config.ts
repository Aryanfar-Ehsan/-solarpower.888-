/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",        // تمام فایل‌های داخل app
    "./components/**/*.{js,ts,jsx,tsx}", // تمام فایل‌های داخل components
    "./pages/**/*.{js,ts,jsx,tsx}",      // اگه فولدر pages داری
    "./src/**/*.{js,ts,jsx,tsx}",        // اگه فایل‌ها داخل src هستن
  ],
  theme: {
    extend: {
      colors: {
        background: "#252525",
        foreground: "#ffffff",
      },
      borderRadius: {
        xl: "24px",
      },
    },
  },
  plugins: [],
};
