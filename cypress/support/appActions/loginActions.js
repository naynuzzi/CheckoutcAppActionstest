class LoginActions {
  loginWithFixture() {
    cy.fixture('perfil').then((perfil) => {
      cy.get('[data-testid="email"]').type(perfil.email)
      cy.get('[data-testid="password"]').type(perfil.senha)
      cy.get('[data-testid="btnLogin"]').click()
    })
  }
}

export default new LoginActions()
