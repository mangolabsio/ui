import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(["node_modules/**"]),
  {
    rules: {
      // This is a library, not an app: there are no pages here for the rule to
      // check a link against, and it warns on every run looking for them.
      "@next/next/no-html-link-for-pages": "off",
    },
  },
]);

export default eslintConfig;
