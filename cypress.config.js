const { defineConfig } = require('cypress');

module.exports = defineConfig({
  reporter: 'mochawesome',
  e2e: {
    defaultCommandTimeout: 10000, // Aumenta o tempo limite para comandos comuns
    baseUrl: 'https://automationpratice.com.br', // Define a URL base para os testes
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
  },
});
