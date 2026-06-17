import type { Config } from "tailwindcss";

/** Token bridge lives in app/globals.css @theme inline — keep this file minimal. */
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
};

export default config;
