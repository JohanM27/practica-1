const test = require("node:test");
const assert = require("node:assert/strict");
const { calculatePurchase } = require("./calculator");

test("premium customer gets the discount before tax at the threshold", () => {
  assert.deepEqual(
    calculatePurchase([{ name: "Teclado", price: 1000, quantity: 1 }], "premium"),
    { subtotal: 1000, discount: 100, tax: 135, total: 1035 }
  );
});

test("regular customer pays tax without a discount", () => {
  assert.deepEqual(
    calculatePurchase([{ name: "Libro", price: 120, quantity: 1 }], "regular"),
    { subtotal: 120, discount: 0, tax: 18, total: 138 }
  );
});

test("rejects invalid price or quantity", () => {
  assert.throws(
    () => calculatePurchase([{ name: "Mouse", price: -1, quantity: 1 }], "regular"),
    /precio.*válido/
  );
  assert.throws(
    () => calculatePurchase([{ name: "Mouse", price: 10, quantity: 1.5 }], "regular"),
    /cantidad.*entero positivo/
  );
});
