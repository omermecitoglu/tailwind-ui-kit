import omer from "@omer-x/eslint-config";
import storybook from "eslint-plugin-storybook";

export default [
  ...omer,
  {
    rules: {
      "react/jsx-no-literals": "off",
      "jsx-a11y/media-has-caption": "off",
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parserOptions: {
        project: [
          "./tsconfig.app.json",
          "./tsconfig.node.json",
        ],
      },
    },
  },
  {
    ignores: ["dist", "storybook-static"],
  },
  ...storybook.configs["flat/recommended"],
];
