module.exports = {
  plugins: ["security"],
  rules: {
    // Enable specific security rules from the plugin:
    "security/detect-non-literal-fs-filename": "error",
    "security/detect-object-injection": "error",
    // Add more security rules as needed
  },
};
