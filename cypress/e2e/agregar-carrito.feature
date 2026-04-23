Feature: Agregar producto al carrito de compra

  Scenario: Agregar un producto con talla al carrito
    Given que el usuario ingresa a la tienda Bon Bonite
    When navega al detalle de un producto
    And selecciona la talla 36
    And agrega el producto al carrito
    Then el producto se visualiza en el carrito