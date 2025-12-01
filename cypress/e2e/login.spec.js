import LoginPage from "../support/pages/LoginPage";

describe("Testes de Login usando Page Objects", () => {

  const loginPage = new LoginPage();

  it("Login bem-sucedido", () => {
    loginPage.visit();
    loginPage.fillUsername("student");
    loginPage.fillPassword(Cypress.env("password"));
    loginPage.submit();
    loginPage.assertLoginSuccess();
  });

  it("Falha com usuário inválido", () => {
    loginPage.visit();
    loginPage.fillUsername("usuarioerrado");
    loginPage.fillPassword(Cypress.env("password"));
    loginPage.submit();
    loginPage.assertInvalidUsername();
  });

  it("Falha com senha inválida", () => {
    loginPage.visit();
    loginPage.fillUsername("student");
    loginPage.fillPassword("errada123");
    loginPage.submit();
    loginPage.assertInvalidPassword();
  });

});
