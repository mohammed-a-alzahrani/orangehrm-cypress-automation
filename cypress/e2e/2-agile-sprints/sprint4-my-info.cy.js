
before((''),() => {
    
cy.clearCookies();
cy.clearLocalStorage();
})

it.only('Sprint 4: My Info',  ()=>{

    cy.get(':nth-child(6) > .oxd-main-menu-item').click() // click on My Info
    // empty page
    cy.get('.oxd-input') // get all input fields
        .filter(':enabled')
        .each(($input) => {
            cy.wrap($input)
                .scrollIntoView()
                .clear({ force: true })
                .type('Test',{delay: 200});
        });
    cy.get('[name="firstName"]').clear() // clear first name field
    cy.get('[name="middleName"]').clear() // clear middle name field
    cy.get('[name="lastName"]').clear() // clear last name field
    cy.get('[name="firstName"]').type('Mohammed',{delay: 200}) // type first name
    cy.get('[name="middleName"]').type('Ahmed',{delay: 200}) // type middle name
    cy.get('[name="lastName"]').type('Alzahrani',{delay: 200}) // type last name
    cy.get(':nth-child(1) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').type('0415',{delay: 200}) // type employee ID
    cy.get(':nth-child(3) > :nth-child(1) > :nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('0416',{delay: 200}) // type other ID
    cy.get(':nth-child(2) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').type('04178888',{delay: 200}) // type driver license number
    cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-date-wrapper > .oxd-date-input > .oxd-input').type('2026-09-12',{delay: 200}) // type license expiry date
    cy.get(':nth-child(9) > .oxd-calendar-date').click() // click on license expiry date
    cy.get(':nth-child(1) > .oxd-form > .oxd-form-actions > .oxd-button').click() // click on save button
    cy.get('.orangehrm-card-container > .oxd-form > .oxd-form-row > .oxd-grid-3 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input').click() // blod type
    cy.get('.oxd-select-dropdown > :nth-child(2)').click() // click on blod type
    cy.get('.orangehrm-card-container > .oxd-form > .oxd-form-row > .oxd-grid-3 > :nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('2525',{delay: 200}) //test field
    cy.get('.orangehrm-card-container > .oxd-form > .oxd-form-actions > .oxd-button').click() // click on save button
    cy.wait(2000)
    cy.get('.orangehrm-action-header > .oxd-button').click() // click on edit button
    cy.get('input[type="file"]').selectFile('cypress/fixtures/Katalon.png', { force: true }) // select file to upload
    cy.get('.employee-image').click() // click on employee image
    cy.get('.oxd-file-div > .oxd-icon-button') // click on employee image
    cy.get('input[type="file"]').selectFile('cypress/fixtures/Katalon.png', { force: true }) // select file to upload
    cy.wait(2000) // wait for 2 seconds to load the file dialog


})