it("should show emptyMessage", () => {
  // Assign
  cy.visit("http://localhost:5173");

  // Act

  // Assert
  cy.get("li").should("contain.text", "Du har inget att göra än!");
})

it("should add a todo", () => {
  // Assign
  cy.visit("http://localhost:5173");

  // Act
  cy.get("input").type("Dammsug");
  cy.get("button.btn.btn-primary.mb-2").click();

  // Assert
  cy.get("li").should("contain.text", "Dammsug");
})

it("should remove a todo", () => {
  // Assign
  cy.visit("http://localhost:5173");

  // Act
  cy.get("input").type("Tvätta");
  cy.get("button.btn.btn-primary.mb-2").click();
  cy.get("input.form-check-input.me-3.mt-0").check();

  // Assert
  cy.get("li").should("contain.text", "Du har inget att göra än!");
})

it("should view done todos", () => {
  // Assign
  cy.visit("http://localhost:5173");

  // Act
  cy.get("input").type("Tvätta");
  cy.get("button.btn.btn-primary.mb-2").click();
  cy.get("input.form-check-input.me-3.mt-0").check();
  cy.get("button#show-completed").click();

  // Assert
  cy.get("ul#done-list").should("not.have.class", "visually-hidden");
})

it("should completely remove done todos", () => {
  // Assign
  cy.visit("http://localhost:5173");

  // Act
  cy.get("input").type("Tvätta");
  cy.get("button.btn.btn-primary.mb-2").click();
  cy.get("input.form-check-input.me-3.mt-0").check();
  cy.get("button#show-completed").click();
  cy.get("ul#done-list").should("not.have.class", "visually-hidden");
  cy.get("button.btn-danger").click();

  // Assert
  cy.get("ul#done-list").should("not.contain.html", "li");
})