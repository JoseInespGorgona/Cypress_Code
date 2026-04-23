describe('Carrito compra bon bonite', () => {
  it.only('Agregar producto al carrito de compra', () => {
    // Paso 1: ingresar a la pagina
    cy.visit('https://www.bon-bonite.com/')

    cy.get('#cookiescript_accept')
    .should('be.visible')
    .click();

    //paso 2: ingresar al producto directamente 
    cy.visit('https://www.bon-bonite.com/producto/tenis-en-cuero-color-negro-onix-3/')

    //Paso 3: Seleccionar Talla
    cy.contains('button', '34')
    .click()

    //Paso 4: Hacer clic en Añadir al carrito
     cy.contains('button', 'Añadir al carrito')
    .should('be.visible')
    .click() 

    //Paso 5: Validar que se agregó correctamente
     
  })
})