before((''),() => {
    
cy.clearCookies();
cy.clearLocalStorage();
})


it.only('Sprint 2: Add delete employee',  ()=>{

    cy.get(':nth-child(1) > .oxd-main-menu-item').click() // click on Admin
    cy.get('.orangehrm-header-container > .oxd-button').click() //click on Add button
    cy.get(':nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click()// click on User Role
    cy.get('.oxd-select-dropdown > :nth-child(2)').click() // click on User Role
    cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click()// click on Status
    cy.get('.oxd-autocomplete-text-input > input').type('A',{delay: 200}) // type employee name and use delay to simulate typing
    cy.wait(2000) //wait for 4 seconds to load the list of employees
    cy.get('.oxd-autocomplete-dropdown > :nth-child(1) > span').click()// click on employee
    cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click()// click on Status
    cy.get('.oxd-select-dropdown > :nth-child(2) > span').click() // click on Status
    cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-input').type('asd12345',{delay: 200}) // type username
    cy.get('.user-password-cell > .oxd-input-group > :nth-child(2) > .oxd-input').type('asd123456',{delay: 200}) // type password
    cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('asd123456',{delay: 200}) // type confirm password
    cy.get('.oxd-button--secondary').click() //save button
    cy.wait(3000) //wait for 4 seconds to load the list of employees



    // delete user using search
    // cy.get(':nth-child(1) > .oxd-main-menu-item').click() // click on Admin
    // cy.get(':nth-child(2) > .oxd-input').type('asd12345') // search for the user
    // cy.get('.oxd-form-actions > .oxd-button--secondary').click() // click on search button
    // cy.wait(2000) // wait for 2 seconds to load the confirmation dialog
    // cy.get('.oxd-table-cell-actions .oxd-icon-button').last().click() // click on delete button
    // cy.get('.oxd-button--label-danger').click() // click on confirm delete button

    
    // delte employee using assertion
    cy.get(':nth-child(1) > .oxd-main-menu-item').click() // click on Admin
    cy.wait(2000)
        cy.get('.oxd-table-body').should('contain', 'asd12345').then(() => cy.log('Employee exists')); // assertion to check if the employee exists & log a message to the console
        cy.wait(4000);
        // First find the exact row containing your job title and scrollview
        cy.contains('.oxd-table-row', 'asd12345') // find the row containing the Employee name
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