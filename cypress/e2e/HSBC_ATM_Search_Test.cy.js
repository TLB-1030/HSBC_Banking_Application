Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
})


describe('HSBC ATM Search Test Scenarios', () => {
  it('ATM Search Test', () => {
    //1. open website
    cy.visit('https://www.hsbc.co.in/', {
      timeout: 60000,
      failOnStatusCode: false
    })
    //2. scroll down to bottom of page
    //3. Click on find your nearest HSBC branch or ATM
    cy.contains('Find your nearest HSBC branch or ATM ').click( {force : true})
    //4. Validate url
    cy.url().should('include','/ways-to-bank/branches/')
    //5. Validate Header Branches & ATMs
    cy.origin('https://www.hsbc.co.in',() => {
      cy.get('h1').contains('Branches & ATMs')
      //6. Click on Branch & ATMs Locator button
      cy.get('a#content_main_button_1').click({force : true})
      //7. Type country name as India
      cy.get('input#searchInput').type('India').type('{enter}')
      //8. Validate ATM Header name is showing as Knowledge city
      cy.contains('Knowledge city').should('be.visible')
      //9. Click on Add Show more results button
      cy.contains('Show more results').click()
      //10. Check 2nd ATM branch name as Bund Gardens Road
      cy.contains('Bund Garden Road, Pune, India, 411001').should('be.visible')
      //11,12,13,14 validate Instagram,Facebook,Twitter/X, and Youtube
      cy.get('a.social-icon-instagram').should('be.visible')
      cy.get('a.social-icon-facebook').should('be.visible')
      cy.get('a.social-icon-twitter').should('be.visible')
      cy.get('a.social-icon-youtube').should('be.visible')
      //15. Click on HSBC Logo to go to main page
      cy.get('div.header-logo>a>img').click()
    })

    cy.title().should('eq','HSBC India - Credit Cards, NRI Services, Savings and Deposit')

  })
})