import type { Config } from "tailwindcss";
import { nextui } from "@nextui-org/react";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor: {
        inariam: {
          'header-background': 'var(--header-background)',
          'megamenu-background': 'var(--megamenu-background)',
          'line': 'var(--line)',
          'label-background': 'var(--label-background)',
          'light-white': 'var(--light-white)',
          'Demo-button': 'var(--Demo-button)',

          'discover-page-background': 'var(--discover-page-background)',
          

        },
      },
      textColor: {
        inariam: {
          'header-text': 'var(--header-text)',
          'text-gray': 'var(--text-gray)',
          'news-letter-background': 'var(--news-letter-background)',
          

        }
      },
      backgroundImage: {
        'hero-pattern': "url('/hero.svg')",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        'Demo-gradient': `
          linear-gradient(0deg, #114956, #114956), 
          radial-gradient(64.55% 101.8% at 83.68% 100%, rgba(144, 248, 198, 0.5) 0%, rgba(18, 73, 86, 0.275) 68.61%, rgba(18, 73, 86, 0.5) 100%),
          url('/hero.svg')
        `,
        'Demo-frame': "url('/Demo-Frame.svg')",

      },
    },
  },
  darkMode: "class",
  plugins: [
    nextui({
      prefix: "inariam",
      defaultExtendTheme: "light", // default theme to extend on custom themes
      defaultTheme: "light", // default theme from the themes object
      addCommonColors: true, // override common colors (e.g. "blue", "green", "pink").
    }),
  ],
};
export default config;
