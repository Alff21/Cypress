class LoginPage {

  visit() {
    cy.visit("https://practicetestautomation.com/practice-test-login/");
  }

  fillUsername(username) {
    cy.get("#username").clear().type(username);
  }

  fillPassword(password) {
    cy.get("#password").clear().type(password);
  }

  submit() {
    cy.get("#submit").click();
  }

  assertLoginSuccess() {
    cy.contains("Logged In Successfully").should("be.visible");
  }

  assertInvalidUsername() {
    cy.contains("Your username is invalid!").should("be.visible");
  }

  assertInvalidPassword() {
    cy.contains("Your password is invalid!").should("be.visible");
  }
}

export default LoginPage;
