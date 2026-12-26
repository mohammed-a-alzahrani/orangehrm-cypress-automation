const openJobTitles = () => {
  cy.openMenu('Admin');
  cy.get('.oxd-topbar-body-nav-tab').contains('Job').click();
  cy.get('.oxd-dropdown-menu').contains('Job Titles').click();
};

it('Sprint 3: Add delete job title', () => {
  const jobTitle = `Katalon Test Engineer ${Date.now()}`;

  // Add a job title with a file and a note
  openJobTitles();
  cy.get('.orangehrm-header-container .oxd-button').click(); // Add button
  cy.contains('.oxd-input-group', 'Job Title').find('input').type(jobTitle);
  cy.contains('.oxd-input-group', 'Job Description').find('textarea').type('This is a test job title');
  cy.uploadFixtureFile('Katalon.png');
  cy.contains('.oxd-input-group', 'Note').find('textarea').type('This is a test note for the job title');
  cy.get('.oxd-button--secondary').click(); // Save

  // The job title was saved
  cy.get('.oxd-toast').should('contain', 'Successfully Saved');

  // Delete the job title and check that the row is gone
  openJobTitles();
  cy.deleteTableRow(jobTitle);
});
