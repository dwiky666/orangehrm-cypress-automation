class ForgotPasswordPage {
  usernameInput = 'input[name="username"]'
  submitButton = 'button[type="submit"]'
  cancelButton = 'button[type="button"]'
  requiredMessage = '.oxd-input-field-error-message'

  assertOnForgotPage() {
    cy.contains('Reset Password').should('be.visible')
  }
  submitUsername(username) {
    if (username !== '') {
      cy.get(this.usernameInput).clear().type(username)
    }
    cy.get(this.submitButton).click()
  }
  assertResetSuccess() {
    cy.contains('Reset Password link sent successfully')
      .should('be.visible')
  }
  assertRequired() {
    cy.get(this.requiredMessage)
      .should('be.visible')
      .and('contain', 'Required')
  }
  clickCancel() {
    cy.get(this.cancelButton).click()
  }
}

export default ForgotPasswordPage
