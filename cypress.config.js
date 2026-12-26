module.exports = {
video: true, // video recorder
reporter: 'cypress-mochawesome-reporter', // for reporter
  e2e: {
    baseUrl: 'https://opensource-demo.orangehrmlive.com',
    defaultCommandTimeout: 15000, // the public demo site can be slow
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on);
    },
    testIsolation: false // for regression testing or intgration testing btw files
  },
};
