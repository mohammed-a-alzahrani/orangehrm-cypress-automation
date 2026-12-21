

before((''),() => {
    
cy.clearCookies();
cy.clearLocalStorage();

})

// waterfall test
it('OrangeHRM',  ()=>{

//     // Login
// cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
// cy.get('[name="username"]').type('Admin'); 
// cy.get('[name="password"]').type('admin123');
// cy.get('.oxd-button').click('bottom');
cy.Visitlogin()


// Add Employee in PIM Page
cy.get(':nth-child(2) > .oxd-main-menu-item').click(); // click on PIM
cy.get('.orangehrm-header-container > .oxd-button').click(); //click on Add button
cy.get('[name="firstName"]').type('Mohammed'); //type first name
cy.get('[name="middleName"]').type('Ahmed'); //type middle name
cy.get('[name="lastName"]').type('Alzahrani'); //type last name
cy.get('.oxd-grid-item > .oxd-input-group > :nth-child(2) > .oxd-input').clear('0412').type('0413'); //type employee ID
cy.get('.oxd-switch-input').click(); //click on create login details
cy.get(':nth-child(4) > .oxd-grid-2 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').type('Mohammed21'); //type username
cy.get(':nth-child(1) > :nth-child(2) > .oxd-radio-wrapper > label > .oxd-radio-input').click(); //type status
cy.get('.user-password-cell > .oxd-input-group > :nth-child(2) > .oxd-input').type('m1234567'); //type password
cy.get('.oxd-grid-2 > :nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('m1234567'); //type confirm password
cy.get('.oxd-button--secondary').click(); //click on save button
cy.get('.oxd-userdropdown-tab > .oxd-icon').click(); //click on user dropdown
cy.get(':nth-child(4) > .oxd-userdropdown-link').click(); //click on logout button
cy.get('[name="username"]').type('Mohammed21'); //type username
cy.get('[name="password"]').type('m1234567'); //type password
cy.get('.oxd-button').click(); //click on login button



// Add Employee in Admin Page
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
cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-input').type('asd123',{delay: 200}) // type username
cy.get('.user-password-cell > .oxd-input-group > :nth-child(2) > .oxd-input').type('asd123456',{delay: 200}) // type password
cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('asd123456',{delay: 200}) // type confirm password
cy.get('.oxd-button--secondary').click()



// delete user using search
cy.get(':nth-child(1) > .oxd-main-menu-item').click() // click on Admin
cy.get(':nth-child(2) > .oxd-input').type('asd123') // search for the user
cy.get('.oxd-form-actions > .oxd-button--secondary').click() // click on search button
cy.wait(2000) // wait for 2 seconds to load the confirmation dialog
cy.get('.oxd-table-cell-actions > :nth-child(1) > .oxd-icon').click() // click on delete button
cy.get('.oxd-button--label-danger').click() // click on confirm delete button



// delte employee using assertion
    cy.get(':nth-child(1) > .oxd-main-menu-item').click() // click on Admin
        cy.get('.oxd-table-body').should('contain', 'asd123').then(() => cy.log('Employee exists')); // assertion to check if the employee exists & log a message to the console
        cy.wait(4000);
        // First find the exact row containing your job title and scrollview
        cy.contains('.oxd-table-row', 'asd123') // find the row containing the Employee name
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


// Add Job Title in Admin Page
cy.get(':nth-child(1) > .oxd-main-menu-item').click() // click on Admin
cy.get(':nth-child(2) > .oxd-topbar-body-nav-tab-item > .oxd-icon').click() // click on Job
cy.get('.oxd-dropdown-menu > :nth-child(1)').click() // click on Job Titles
cy.get('.oxd-button').click() // click on Add button
cy.get(':nth-child(2) > .oxd-input').type('Katalon Test Engineer') // type job title
cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-textarea').type('This is a test job title created using Katalon Studio') // type job description
cy.get('.oxd-file-button').click() // click on upload button
cy.get('input[type="file"]').selectFile('cypress/fixtures/Katalon.png', { force: true }) // select file to upload
cy.wait(2000) // wait for 2 seconds to load the file dialog
cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-textarea').type('This is a test note for the job title') // type note'
cy.get('.oxd-button--secondary').click() // click on save button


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



// Add My Info in My Info Page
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
cy.get('.oxd-layout-context').click() // click on first name field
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
cy.get('.orangehrm-action-header > .oxd-button').click() // click on edit button
cy.get('input[type="file"]').selectFile('cypress/fixtures/Katalon.png', { force: true }) // select file to upload
cy.get('.employee-image').click() // click on employee image
cy.get('.oxd-file-div > .oxd-icon-button') // click on employee image
cy.get('input[type="file"]').selectFile('cypress/fixtures/Katalon.png', { force: true }) // select file to upload
cy.wait(2000) // wait for 2 seconds to load the file dialog



cy.Logout()

});


