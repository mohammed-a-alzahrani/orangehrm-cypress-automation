it.only('Sprint 5: Logout',  ()=>{
cy.get('.oxd-userdropdown-tab > .oxd-icon').click() // click on user dropdown
cy.get(':nth-child(4) > .oxd-userdropdown-link').click() // click on logout

})