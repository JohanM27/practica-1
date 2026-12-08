(function exposeCalculator(root) {
  "use strict";

  const TAX_RATE = 0.15;
  const PREMIUM_DISCOUNT_RATE = 0.1;
  const PREMIUM_THRESHOLD = 1000;

  function roundMoney(amount) {
    return Math.round((amount + Number.EPSILON) * 100) / 100;
  }

  function calculatePurchase(products, customerType) {
    if (!Array.isArray(products) || products.length === 0) {
      throw new TypeError("Agrega al menos un producto.");
    }

    for (const [index, product] of products.entries()) {
      if (!product || typeof product.name !== "string" || !product.name.trim()) {
        throw new TypeError(`Escribe el nombre del producto ${index + 1}.`);
      }
      if (!Number.isFinite(product.price) || product.price < 0) {
        throw new TypeError(`El precio del producto ${index + 1} debe ser válido.`);
      }
      if (!Number.isInteger(product.quantity) || product.quantity < 1) {
        throw new TypeError(`La cantidad del producto ${index + 1} debe ser un entero positivo.`);
      }
    }

    const subtotal = roundMoney(products.reduce(
      (sum, product) => sum + product.price * product.quantity,
      0
    ));
    const qualifiesForDiscount = customerType === "premium" && subtotal >= PREMIUM_THRESHOLD;
    const discount = roundMoney(qualifiesForDiscount ? subtotal * PREMIUM_DISCOUNT_RATE : 0);
    const tax = roundMoney((subtotal - discount) * TAX_RATE);

    return {
      subtotal,
      discount,
      tax,
      total: roundMoney(subtotal - discount + tax),
    };
  }

  const api = { calculatePurchase };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.PurchaseCalculator = api;
})(globalThis);
