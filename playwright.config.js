const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './tests',

  use: {
    baseURL: 'https://storedemo.testdino.com',
    headless: false,

    screenshot: 'on',
    // screenshot: 'only-on-failure',

    trace: 'retain-on-failure'
  },
  
  reporter: [
    ['html']
  ]
});