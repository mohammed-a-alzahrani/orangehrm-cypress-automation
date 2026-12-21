describe('OrangeHRM Tests useing commands', () => {

  it('Sprint 1: visit login', () => {
    cy.Visitlogin();
  });

  it('Sprint 2: Add and delete employee', () => {
    cy.openMenu('Admin');
    cy.get('.orangehrm-header-container > .oxd-button').click(); // Add button

    // User Role
    cy.get(':nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click();
    cy.get('.oxd-select-dropdown > :nth-child(2)').click();

    // Employee Name
    cy.get('.oxd-autocomplete-text-input > input').type('A', { delay: 200 });
    cy.wait(2000);
    cy.get('.oxd-autocomplete-dropdown > :nth-child(1) > span').click();

    // Status
    cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click();
    cy.get('.oxd-select-dropdown > :nth-child(2) > span').click();

    // Username & Password
    cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-input').type('asd1234', { delay: 200 });
    cy.get('.user-password-cell > .oxd-input-group > :nth-child(2) > .oxd-input').type('asd123456', { delay: 200 });
    cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('asd123456', { delay: 200 });
    cy.get('.oxd-button--secondary').click(); // Save
    cy.wait(3000);

    // Delete employee
    cy.openMenu('Admin');
    cy.wait(2000);
    cy.deleteTableRow('asd1234');
  });

  it('Sprint 3: Add and delete job title', () => {
    // Add Job Title
    cy.openMenu('Admin');
    cy.get(':nth-child(2) > .oxd-topbar-body-nav-tab-item > .oxd-icon').click(); // Job
    cy.get('.oxd-dropdown-menu > :nth-child(1)').click(); // Job Titles
    cy.get('.oxd-button').click(); // Add
    cy.wait(2000);

    cy.get(':nth-child(2) > .oxd-input').type('Katalon Test Engineer');
    cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-textarea').type('This is a test job title created using Katalon Studio');
    cy.get('.oxd-file-button').click();
    cy.uploadFixtureFile('Katalon.png');
    cy.wait(2000);
    cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-textarea').type('This is a test note for the job title');
    cy.get('.oxd-button--secondary').click(); // Save
    cy.wait(3000);

    // Delete Job Title
    cy.openMenu('Admin');
    cy.get(':nth-child(2) > .oxd-topbar-body-nav-tab-item > .oxd-icon').click();
    cy.get('.oxd-dropdown-menu > :nth-child(1)').click();
    cy.deleteTableRow('Katalon Test Engineer');
  });

  it('Sprint 4: My Info', () => {
    cy.openMenu('My Info');
    cy.clearAllInputs();

    // Name fields
    cy.get('[name="firstName"]').clear().type('Mohammed', { delay: 200 });
    cy.get('[name="middleName"]').clear().type('Ahmed', { delay: 200 });
    cy.get('[name="lastName"]').clear().type('Alzahrani', { delay: 200 });

    // IDs & License
    cy.get(':nth-child(1) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').type('0415', { delay: 200 });
    cy.get(':nth-child(3) > :nth-child(1) > :nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('0416', { delay: 200 });
    cy.get(':nth-child(2) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').type('04178888', { delay: 200 });
    cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-date-wrapper > .oxd-date-input > .oxd-input').type('2026-09-12', { delay: 200 });
    cy.get(':nth-child(9) > .oxd-calendar-date').click();
    cy.get(':nth-child(1) > .oxd-form > .oxd-form-actions > .oxd-button').click(); // Save

    // Blood type & Custom field
    cy.get('.orangehrm-card-container > .oxd-form > .oxd-form-row > .oxd-grid-3 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input').click();
    cy.get('.oxd-select-dropdown > :nth-child(2)').click();
    cy.get('.orangehrm-card-container > .oxd-form > .oxd-form-row > .oxd-grid-3 > :nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('2525', { delay: 200 });
    cy.get('.orangehrm-card-container > .oxd-form > .oxd-form-actions > .oxd-button').click(); // Save
    cy.wait(2000);

    // Upload attachment & profile image
    cy.get('.orangehrm-action-header > .oxd-button').click();
    cy.uploadFixtureFile('Katalon.png');
    cy.get('.employee-image').click();
    cy.get('.oxd-file-div > .oxd-icon-button').click();
    cy.uploadFixtureFile('Katalon.png');
    cy.wait(2000);
  });

  it('Sprint 5: Logout', () => {
    cy.Logout();
  });

});