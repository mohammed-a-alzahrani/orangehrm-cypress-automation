before(() => {
  cy.clearCookies();
  cy.clearLocalStorage();
});

it('Sprint 1: visit login', () => {
  // Visitlogin (support/commands.js) logs in and checks that the Dashboard opens
  cy.Visitlogin();
});
