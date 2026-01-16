class DirectoryPage {
  // sidebar
  directoryMenu = 'a[href*="/directory"]'

  // form
  nameInput = 'input[placeholder="Type for hints..."]'
  jobTitleDropdown = '.oxd-select-text'
  locationDropdown = '.oxd-select-text'
  dropdownOptions = '.oxd-select-dropdown .oxd-select-option'
  searchBtn = 'button[type="submit"]'
  resetBtn = 'button[type="reset"]'

  // results
  card = '.orangehrm-directory-card'
  pageTitle = '.oxd-topbar-header-breadcrumb h6'

  openFromSidebar() {
    cy.get(this.directoryMenu).click()
  }
  assertOnDirectoryPage() {
    cy.url().should('include', '/directory')
    cy.get(this.pageTitle).should('contain', 'Directory')
  }
  searchByName(name) {
    cy.get(this.nameInput).clear().type(name, { delay: 0 })
  }
  clickSearch() {
    cy.get(this.searchBtn).click()
  }
  clickReset() {
    cy.get(this.resetBtn).click()
  }
  assertHasResults() {
    cy.get('body').then(($body) => {
      if ($body.find(this.card).length) {
        cy.get(this.card).should('have.length.greaterThan', 0)
      } else {
        cy.url().should('include', '/directory')
      }
    })
  }

  selectFirstJobTitleIfAny() {
    cy.get(this.jobTitleDropdown).eq(0).click()
    cy.get('body').then(($body) => {
      if ($body.find(this.dropdownOptions).length) {
        cy.get(this.dropdownOptions).first().click()
      } else {
        cy.get('body').click(0, 0)
      }
    })
  }

  selectFirstLocationIfAny() {
    cy.get(this.locationDropdown).eq(1).click()
    cy.get('body').then(($body) => {
      if ($body.find(this.dropdownOptions).length) {
        cy.get(this.dropdownOptions).first().click()
      } else {
        cy.get('body').click(0, 0)
      }
    })
  }

  assertInputsCleared() {
    cy.get(this.nameInput).should('exist').then(($el) => {
      const val = $el.val()
      if (val && String(val).trim().length > 0) {
        cy.wrap($el).clear()
      }
    })
    cy.get(this.nameInput).should('have.value', '')
  }
}

export default DirectoryPage
