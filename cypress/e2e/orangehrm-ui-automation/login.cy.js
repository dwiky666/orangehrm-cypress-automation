import LoginPage from '../../support/pageObjects/LoginPage';

describe('OrangeHRM - Login (POM + Intercept)', () => {
  const loginPage = new LoginPage();
  let data;

  beforeEach(() => {
    cy.fixture('orangehrmData').then((d) => {
      data = d;
      loginPage.visit(data.baseUrl);
    });
  });

  it('TC-LOGIN-001 - Login berhasil (valid credential)', () => {
    cy.intercept('POST', '**/auth/validate').as('authValidate');
    loginPage.login(data.validUser.username, data.validUser.password);
    cy.wait('@authValidate').then((i) => {
      expect(i.response.statusCode).to.eq(302);
    });
    cy.url().should('include', '/dashboard');
    cy.contains('Dashboard').should('be.visible');
  });

  it('TC-LOGIN-002 - Login gagal (password salah)', () => {
    cy.intercept('POST', '**/auth/validate').as('authWrongPass');
    loginPage.login(data.invalidPassword.username, data.invalidPassword.password);
    cy.wait('@authWrongPass'); 
    loginPage.assertInvalidCredentials();
    loginPage.assertOnLoginPage();
  });

  it('TC-LOGIN-003 - Login gagal (username tidak terdaftar)', () => {
    cy.intercept('POST', '**/auth/validate').as('authInvalidUser');
    loginPage.login(data.invalidUser.username, data.invalidUser.password);
    cy.wait('@authInvalidUser'); 
    loginPage.assertInvalidCredentials();
    loginPage.assertOnLoginPage();
  });

  it('TC-LOGIN-004 - Validasi Required (username & password kosong)', () => {
    loginPage.login('', '');
    loginPage.assertRequiredCount(2);
    loginPage.assertOnLoginPage();
  });

  it('TC-LOGIN-005 - Validasi Required (username kosong)', () => {
    loginPage.login('', data.validUser.password);
    loginPage.assertRequiredCount(1);
    loginPage.assertOnLoginPage();
  });

  it('TC-LOGIN-006 - Validasi Required (password kosong)', () => {
    loginPage.login(data.validUser.username, '');
    loginPage.assertRequiredCount(1);
    loginPage.assertOnLoginPage();
  });
});
