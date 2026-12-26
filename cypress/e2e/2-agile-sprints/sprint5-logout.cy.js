it('Sprint 5: Logout', () => {
  // Logout (support/commands.js) logs out and checks that the login page is back
  cy.Logout();

  // A logged-out user cannot open the Dashboard
  cy.visit('/web/index.php/dashboard/index');
  cy.url().should('include', '/auth/login');
});
