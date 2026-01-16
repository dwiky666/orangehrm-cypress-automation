const { defineConfig } = require('cypress')
module.exports = defineConfig({
  e2e: {
    pageLoadTimeout: 120000,   // <- penting untuk OrangeHRM (SPA)
    defaultCommandTimeout: 10000,
  },
})
