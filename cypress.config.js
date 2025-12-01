const { defineConfig } = require("cypress");

module.exports = defineConfig({
  env: {
    password: "Password123",
  },
  e2e: {
    setupNodeEvents(on, config) {
      // do nothing
    },
    specPattern: "cypress/e2e/**/*.spec.js"
  },
});
