class CartActions {
  goToAddress() {
    cy.get('[data-testid="addNewAddress"] > .r-lrvibr').click()
  }
}

export default new CartActions()
