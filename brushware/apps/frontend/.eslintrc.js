// module.exports = {
//   plugins: ["security", "performance", "best-practices"],
//   rules: {
//     // Security Rules
//     "security/detect-non-literal-fs-filename": "error",
//     "security/detect-object-injection": "error",

//     // Performance Rules
//     "performance/js-frameworks-dom-changes": "error",
//     "performance/js-frameworks-no-new-wrappers": "error",

//     // Best Practices Rules
//     "best-practices/no-unused-vars": "warn",
//     "best-practices/no-unused-functions": "warn",
//     "best-practices/no-else-return": "warn",
//   },
//   overrides: [
//     {
//       files: ["*.js"],
//       plugins: ["node", "unicorn"],
//       rules: {
//         // Security Rules from ESLint Node.js Plugin
//         "node/no-unsupported-features/es-builtins": "error",
//         "node/no-unsupported-features/es-syntax": "error",
//       },
//     },
//   ],
// };
