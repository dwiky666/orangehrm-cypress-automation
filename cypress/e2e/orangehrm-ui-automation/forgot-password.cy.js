import LoginPage from '../../support/pageObjects/LoginPage'
import ForgotPasswordPage from '../../support/pageObjects/ForgotPasswordPage'

describe('OrangeHRM - Forgot Password (POM + Intercept)', () => {
  const loginPage = new LoginPage()
  const forgotPage = new ForgotPasswordPage()
  let data

  beforeEach(() => {
    cy.fixture('orangehrmData').then((d) => {
      data = d
      loginPage.visit(data.baseUrl)
      loginPage.clickForgotPassword()
      forgotPage.assertOnForgotPage()
    })
  })

  it('TC-FP-001 - Request reset berhasil (username valid)', () => {
    cy.intercept('POST', '**/auth/**').as('resetReq')
    forgotPage.submitUsername(data.validUser.username)
    cy.wait('@resetReq')
      .its('response.statusCode')
      .should('be.oneOf', [200, 204, 302])
    cy.url().should('include', '/auth/sendPasswordReset')
    forgotPage.assertResetSuccess()
  })

  it('TC-FP-002 - Request reset (username random)', () => {
    cy.intercept('POST', '**/auth/**').as('resetReqRandom')
    forgotPage.submitUsername('random_user_999')
    cy.wait('@resetReqRandom')
      .its('response.statusCode')
      .should('be.oneOf', [200, 204, 302])

    cy.url().should('include', '/auth/sendPasswordReset')
    forgotPage.assertResetSuccess()
  })

  it('TC-FP-003 - Username kosong', () => {
    forgotPage.submitUsername('')
    forgotPage.assertRequired()
  })

  it('TC-FP-004 - Cancel -> kembali ke login', () => {
    forgotPage.clickCancel()
    cy.url().should('include', '/auth/login')
  })
})
