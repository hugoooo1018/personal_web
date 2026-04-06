import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAF9F0',
          100: '#F0EEE4',
          200: '#E8E6DC',
          300: '#D4D3CB',
        },
        dark: {
          DEFAULT: '#141413',
          secondary: '#30302E',
          muted: '#6B6B69',
        },
        coral: {
          DEFAULT: '#D97757',
          light: '#E49A7F',
          dark: '#C4613F',
        },
        gold: {
          DEFAULT: '#EDA100',
          light: '#F5BE4F',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', '"Noto Serif SC"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
