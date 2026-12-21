before((''),() => {
    
cy.clearCookies();
cy.clearLocalStorage();
})

it.only('Sprint 1: visit login',  ()=>{
    // Login
cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
cy.wait(2000) //wait for 4 seconds to load the list of employees
cy.get('[name="username"]').type('Admin'); 
cy.get('[name="password"]').type('admin123');
cy.get('.oxd-button').click('bottom');
cy.wait(2000) //wait for 4 seconds to load the list of employees
    
})