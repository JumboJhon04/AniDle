import js from "@eslint/js";
import ts from "typescript-eslint";
export default [
  { ignores: ["dist/**", "coverage/**"] },
  js.configs.recommended,
  ...ts.configs.recommended,
  {
    files: ["**/*.mjs"],
    languageOptions: {
      globals: {
        Request: "readonly",
        console: "readonly",
        process: "readonly",
        navigator: "readonly",
        document: "readonly",
        localStorage: "readonly",
        innerWidth: "readonly",
      },
    },
  },
];
