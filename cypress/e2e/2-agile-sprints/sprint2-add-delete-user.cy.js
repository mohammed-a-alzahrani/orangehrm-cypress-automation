it('Sprint 2: Add delete user', () => {
  // The demo site is public, so each run uses a new username
  const username = `asd${Date.now()}`;

  // Add a user in the Admin page
  cy.openMenu('Admin');
  cy.get('.orangehrm-header-container > .oxd-button').click(); // Add button

  cy.contains('.oxd-input-group', 'User Role').find('.oxd-select-text').click();
  cy.get('.oxd-select-dropdown').contains('Admin').click();

  cy.contains('.oxd-input-group', 'Status').find('.oxd-select-text').click();
  cy.get('.oxd-select-dropdown').contains('Enabled').click();

  cy.get('.oxd-autocomplete-text-input > input').type('A', { delay: 200 }); // employee name
  cy.wait(2000); // the suggestions list shows "Searching" first
  cy.get('.oxd-autocomplete-dropdown > :nth-child(1) > span').click();

  cy.contains('.oxd-input-group', 'Username').find('input').type(username);
  cy.get('input[type="password"]').eq(0).type('asd123456'); // password
  cy.get('input[type="password"]').eq(1).type('asd123456'); // confirm password
  cy.get('.oxd-button--secondary').click(); // Save

  // The user was saved
  cy.get('.oxd-toast').should('contain', 'Successfully Saved');

  // Delete the user and check that the row is gone
  cy.openMenu('Admin');
  cy.deleteTableRow(username);
});
