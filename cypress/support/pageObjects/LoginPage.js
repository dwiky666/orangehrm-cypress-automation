class LoginPage {
  visit(baseUrl) {
    cy.visit(`${baseUrl}/web/index.php/auth/login`);
  }

  username() { return cy.get('input[name="username"]'); }
  password() { return cy.get('input[name="password"]'); }
  submitBtn() { return cy.get('button[type="submit"]'); }

    login(username, password) {
    // Username
    if (username !== '' && username !== undefined && username !== null) {
      this.username().clear().type(username);
    } else {
      this.username().clear(); 
    }
    // Password
    if (password !== '' && password !== undefined && password !== null) {
      this.password().clear().type(password);
    } else {
      this.password().clear(); 
    }
    this.submitBtn().click();
  }
  clickForgotPassword() {
    cy.contains('Forgot your password?').click();
  }
  assertOnLoginPage() {
    cy.url().should('include', '/auth/login');
    this.submitBtn().should('be.visible');
  }
  assertInvalidCredentials() {
    cy.contains('Invalid credentials').should('be.visible');
  }
  assertRequiredCount(count) {
    cy.get('.oxd-input-field-error-message').should('have.length', count);
  }
}

export default LoginPage;
