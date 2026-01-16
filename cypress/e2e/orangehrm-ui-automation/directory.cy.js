import LoginPage from '../../support/pageObjects/LoginPage'
import DirectoryPage from '../../support/pageObjects/DirectoryPage'

describe('OrangeHRM - Directory (POM + Intercept)', () => {
  const loginPage = new LoginPage()
  const directoryPage = new DirectoryPage()
  let data

  beforeEach(() => {
    cy.fixture('orangehrmData').then((d) => {
      data = d

      cy.intercept('POST', '**/auth/validate').as('authValidateDir')
      loginPage.visit(data.baseUrl)
      loginPage.login(data.validUser.username, data.validUser.password)

      // login success biasanya 302 (redirect)
      cy.wait('@authValidateDir').its('response.statusCode').should('be.oneOf', [200, 302])
      cy.url().should('include', '/dashboard')
    })
  })

  it('TC-DIR-001 - Buka Directory (intercept GET directory API)', () => {
    cy.intercept('GET', '**/api/**/directory/**').as('getDirectory')
    directoryPage.openFromSidebar()
    directoryPage.assertOnDirectoryPage()
    cy.wait('@getDirectory').its('response.statusCode').should('be.oneOf', [200, 304])
  })

  it('TC-DIR-002 - Search employee name', () => {
    cy.intercept('GET', '**/api/**/directory/**').as('dirSearch')
    directoryPage.openFromSidebar()
    directoryPage.assertOnDirectoryPage()
    directoryPage.searchByName(data.directory?.employeeName || 'a')
    directoryPage.clickSearch()
    cy.wait('@dirSearch').its('response.statusCode').should('be.oneOf', [200, 304])
    directoryPage.assertHasResults()
  })

  it('TC-DIR-003 - Filter Job Title', () => {
    cy.intercept('GET', '**/api/**/directory/**').as('dirJobTitle')
    directoryPage.openFromSidebar()
    directoryPage.assertOnDirectoryPage()
    directoryPage.selectFirstJobTitleIfAny()
    directoryPage.clickSearch()
    cy.wait('@dirJobTitle').its('response.statusCode').should('be.oneOf', [200, 304])
    directoryPage.assertHasResults()
  })

  it('TC-DIR-004 - Filter Location', () => {
    cy.intercept('GET', '**/api/**/directory/**').as('dirLocation')
    directoryPage.openFromSidebar()
    directoryPage.assertOnDirectoryPage()
    directoryPage.selectFirstLocationIfAny()
    directoryPage.clickSearch()
    cy.wait('@dirLocation').its('response.statusCode').should('be.oneOf', [200, 304])
    directoryPage.assertHasResults()
  })

  it('TC-DIR-005 - Reset filter (kembali ke state awal)', () => {
    cy.intercept('GET', '**/api/**/directory/**').as('dirReset')
    directoryPage.openFromSidebar()
    directoryPage.assertOnDirectoryPage()
    directoryPage.searchByName('a')
    directoryPage.clickReset()
    cy.wait('@dirReset').its('response.statusCode').should('be.oneOf', [200, 304])
    directoryPage.assertInputsCleared()
  })

})
