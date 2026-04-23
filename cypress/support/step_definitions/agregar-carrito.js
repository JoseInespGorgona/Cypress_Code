import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que el usuario ingresa a la tienda Bon Bonite", () => {
  cy.visit("https://www.bon-bonite.com/producto/tenis-en-cuero-color-negro-onix-3/");
});

When("navega al detalle de un producto", () => {
  cy.url().should("include", "/producto/");
  cy.
});

When("selecciona la talla 36", () => {
  cy.get("#pa_talla").select("36", { force: true });
});

When("agrega el producto al carrito", () => {
  cy.contains("button", /Añadir al carrito/i).click();
});

Then("el producto se visualiza en el carrito", () => {
  cy.visit("https://www.bon-bonite.com/carrito/");
  cy.get("body").should("contain.text", "Tenis");
});