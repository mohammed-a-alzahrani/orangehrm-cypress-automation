// Clear a field found by its label, then type the new value
const fillField = (label, value) => {
  cy.contains('.oxd-input-group', label).find('input').clear().type(value);
};

it('Sprint 4: My Info', () => {
  cy.openMenu('My Info');

  // Wait until the page has loaded the saved data
  cy.get('[name="firstName"]').should('not.have.value', '');
  cy.get('.oxd-form-loader').should('not.exist');

  cy.get('[name="firstName"]').clear().type('Mohammed');
  cy.get('[name="middleName"]').clear().type('Ahmed');
  cy.get('[name="lastName"]').clear().type('Alzahrani');
  fillField('Other Id', '0416');
  fillField('License Number', '04178888');

  // Save the personal details form (the first form in the page)
  cy.get('.orangehrm-edit-employee-content button[type="submit"]').first().click();
  cy.get('.oxd-toast').should('contain', 'Successfully Updated');

  // Reload and check that the new values were really saved
  cy.reload();
  cy.get('[name="firstName"]').should('have.value', 'Mohammed');
  cy.get('[name="lastName"]').should('have.value', 'Alzahrani');
  cy.contains('.oxd-input-group', 'Other Id').find('input').should('have.value', '0416');
});
