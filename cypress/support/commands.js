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



Cypress.Commands.add('Visitlogin',  ()=>{
    // Login
cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
cy.wait(2000) //wait for 4 seconds to load the list of employees
cy.get('[name="username"]').type('Admin'); 
cy.get('[name="password"]').type('admin123');
cy.get('.oxd-button').click('bottom');
cy.wait(2000) //wait for 4 seconds to load the list of employees
    
})


Cypress.Commands.add('Logout',  ()=>{
cy.get('.oxd-userdropdown-tab > .oxd-icon').click() // click on user dropdown
cy.get(':nth-child(4) > .oxd-userdropdown-link').click() // click on logout

})

// 3. Navigate through the sidebar menu by name
Cypress.Commands.add('openMenu', (menuName) => {
  cy.get('.oxd-main-menu-item').contains(menuName).click();
});

// 4. Delete a table row after asserting it exists
Cypress.Commands.add('deleteTableRow', (textToDelete) => {
  cy.get('.oxd-table-body')
    .should('contain', textToDelete)
    .then(() => cy.log(`${textToDelete} exists`));
  cy.wait(2000);

  cy.contains('.oxd-table-row', textToDelete)
    .scrollIntoView({ duration: 300 })
    .should('exist')
    .within(() => {
      // Click checkbox
      cy.get(':nth-child(1) > .oxd-table-card-cell-checkbox .oxd-icon').click({ force: true });
      // Click delete (trash) icon
      cy.get(':nth-child(1) > .oxd-icon').should('be.visible').click({ force: true, multiple: true });
    });

  cy.wait(1000);
  // Confirm delete in modal
  cy.get('.orangehrm-modal-footer > .oxd-button--label-danger').click();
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

