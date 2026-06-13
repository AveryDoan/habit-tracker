import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/pages/**/*.{js,ts,jsx,tsx,mdx}', './src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f7f4',
          100: '#e8f0e8',
          200: '#d0e1d0',
          300: '#a8c8a8',
          400: '#7aaa7a',
          500: '#5a9060',
          600: '#467550',
          700: '#395f42',
          800: '#2f4d36',
          900: '#27402d',
        },
        cream: '#faf9f6',
        parchment: '#f0ede6',
        rust: '#b84c2e',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
export default config;
