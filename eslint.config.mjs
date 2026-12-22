import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import importPlugin from "eslint-plugin-import-x";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["build", "eslint.config.mjs"] },
  { linterOptions: { reportUnusedDisableDirectives: "off" } },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    extends: [tseslint.configs.recommendedTypeChecked, prettierRecommended],
    languageOptions: {
      globals: { ...globals.browser, ...globals.commonjs },
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: { import: importPlugin, "react-hooks": reactHooks },
    settings: {
      "import-x/resolver-next": [createTypeScriptImportResolver()],
    },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "error",

      "no-loss-of-precision": "error",

      "import/default": "error",
      "import/export": "error",
      "import/extensions": [
        "error",
        "ignorePackages",
        { ts: "never", tsx: "never" },
      ],
      "import/named": "error",
      "import/namespace": "error",
      "import/no-duplicates": "warn",
      "import/no-extraneous-dependencies": [
        "error",
        {
          devDependencies: ["vite.config.ts", "**/*.test.{ts,tsx}"],
        },
      ],
      "import/no-named-as-default": "warn",
      "import/no-named-as-default-member": "warn",
      "import/no-unresolved": "error",

      // The TypeScript rules of the Airbnb style guide, whose shared config
      // does not support flat configs.
      "@typescript-eslint/adjacent-overload-signatures": "error",
      "@typescript-eslint/default-param-last": "error",
      "@typescript-eslint/dot-notation": "error",
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "variable",
          format: ["camelCase", "PascalCase", "UPPER_CASE"],
        },
        { selector: "function", format: ["camelCase", "PascalCase"] },
        { selector: "typeLike", format: ["PascalCase"] },
      ],
      "@typescript-eslint/no-dupe-class-members": "error",
      "@typescript-eslint/no-empty-function": [
        "error",
        { allow: ["arrowFunctions", "functions", "methods"] },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-inferrable-types": "error",
      "@typescript-eslint/no-loop-func": "error",
      "@typescript-eslint/no-redeclare": "error",
      "@typescript-eslint/no-shadow": "error",
      "@typescript-eslint/no-unused-expressions": "error",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { args: "after-used", ignoreRestSiblings: true, vars: "all" },
      ],
      "@typescript-eslint/no-use-before-define": "error",
      "@typescript-eslint/no-useless-constructor": "error",
      "@typescript-eslint/return-await": ["error", "in-try-catch"],
    },
  },
);
