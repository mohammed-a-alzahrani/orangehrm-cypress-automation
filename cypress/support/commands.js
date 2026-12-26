// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })



// 1. Log in and check that the Dashboard opens
Cypress.Commands.add('Visitlogin', () => {
  cy.visit('/web/index.php/auth/login');
  cy.get('[name="username"]').type('Admin');
  cy.get('[name="password"]').type('admin123');
  cy.get('button[type="submit"]').click();

  cy.url().should('include', '/dashboard');
  cy.get('.oxd-topbar-header-breadcrumb').should('contain', 'Dashboard');
});

// 2. Log out and check that the login page is back
Cypress.Commands.add('Logout', () => {
  cy.get('.oxd-userdropdown-tab').click();
  cy.get('.oxd-userdropdown-link').contains('Logout').click();

  cy.url().should('include', '/auth/login');
  cy.get('[name="username"]').should('be.visible');
});

// 3. Navigate through the sidebar menu by name
Cypress.Commands.add('openMenu', (menuName) => {
  cy.get('.oxd-main-menu-item').contains(menuName).click();
});

// 4. Delete a table row, then check that it is gone
Cypress.Commands.add('deleteTableRow', (textToDelete) => {
  cy.contains('.oxd-table-card', textToDelete)
    .scrollIntoView()
    .find('.bi-trash')
    .click();

  // Confirm delete in the dialog
  cy.get('.orangehrm-modal-footer > .oxd-button--label-danger').click();

  cy.get('.oxd-toast').should('contain', 'Successfully Deleted');
  cy.contains('.oxd-table-card', textToDelete).should('not.exist');
});

// 5. Upload a file from the fixtures folder
Cypress.Commands.add('uploadFixtureFile', (fileName) => {
  cy.get('input[type="file"]').selectFile(`cypress/fixtures/${fileName}`, { force: true });
});

// 6. Clear all enabled input fields on the page
Cypress.Commands.add('clearAllInputs', () => {
  cy.get('.oxd-input')
    .filter(':enabled')
    .each(($input) => {
      cy.wrap($input).scrollIntoView().clear({ force: true });
    });
});

