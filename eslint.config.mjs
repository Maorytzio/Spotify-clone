import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextCoreWebVitals,
  {
    // New in eslint-config-next 16. Existing code predates it, so warn only.
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  { ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"] },
];

export default eslintConfig;
