before((''),() => {
    
cy.clearCookies();
cy.clearLocalStorage();
})


it.only('Sprint 3: Add delete job title',  ()=>{

    // Add Job Title in Admin Page
    cy.get(':nth-child(1) > .oxd-main-menu-item').click() // click on Admin
    cy.get(':nth-child(2) > .oxd-topbar-body-nav-tab-item > .oxd-icon').click() // click on Job
    cy.get('.oxd-dropdown-menu > :nth-child(1)').click() // click on Job Titles
    cy.get('.oxd-button').click() // click on Add button
    cy.wait(2000)
    cy.get(':nth-child(2) > .oxd-input').type('Katalon Test Engineer') // type job title
    cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-textarea').type('This is a test job title created using Katalon Studio') // type job description
    cy.get('.oxd-file-button').click() // click on upload button
    cy.get('input[type="file"]').selectFile('cypress/fixtures/Katalon.png', { force: true }) // select file to upload
    cy.wait(2000) // wait for 2 seconds to load the file dialog
    cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-textarea').type('This is a test note for the job title') // type note'
    cy.get('.oxd-button--secondary').click() // click on save button
    cy.wait(3000)

    // Delete Job Title in Admin Page using assertion
    cy.get(':nth-child(1) > .oxd-main-menu-item').click() // click on Admin
    cy.get(':nth-child(2) > .oxd-topbar-body-nav-tab-item > .oxd-icon').click() // click on Job
    cy.get('.oxd-dropdown-menu > :nth-child(1)').click() // click on Job Titles
            cy.get('.oxd-table-body').should('contain', 'Katalon Test Engineer').then(() => cy.log('job title exists')); // assertion to check if the employee exists & log a message to the console
            cy.wait(4000);
            // First find the exact row containing your job title and scrollview
            cy.contains('.oxd-table-row', 'Katalon Test Engineer') // find the row containing the job title
                .scrollIntoView({ duration: 300 }) // scroll to the row
                .should('exist') // assert that the row exists
                .within(() => { 
                    // checkbox click
                    cy.get(':nth-child(1) > .oxd-table-card-cell-checkbox .oxd-icon')
                        .click({ force: true });
                    // click trash
                    cy.get(':nth-child(1) > .oxd-icon')
                        .should('be.visible')
                        .click({ force: true, multiple: true });
                });// within the row, find the trash icon and click it
            cy.wait(1000);
            cy.get('.orangehrm-modal-footer > .oxd-button--label-danger').click(); // confirm delete


})