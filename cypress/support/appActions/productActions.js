class ProductActions {
  goToBrowse() {
    cy.get('[href="/Tab/Browse"]').click()
  }

  selectProduct(selector) {
    cy.get(selector).click()
  }

  addToCart() {
    cy.get('[data-testid="addToCart"]').click()
  }
}

export default new ProductActions()
