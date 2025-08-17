/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "../../packages/**/*.{js,jsx}"  // pick up @starter/ui and any JSX in packages
  ],
  theme: { extend: {} },
  plugins: []
};
