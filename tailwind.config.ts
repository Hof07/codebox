import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      fontFamily: {
        game: "var(--font-game)",
        inter: "var(--font-inter)",
      },
    },
  },
};

export default config;