"use strict";

const form = document.querySelector("#purchase-form");
const productList = document.querySelector("#product-list");
const errorMessage = document.querySelector("#form-error");
const result = document.querySelector("#result");
const currency = new Intl.NumberFormat("es-HN", { style: "currency", currency: "HNL" });

function createProductRow(product = {}) {
  const row = document.createElement("div");
  row.className = "product-row";
  row.innerHTML = `
    <label class="field name-field">Producto
      <input name="productName" type="text" maxlength="80" autocomplete="off" placeholder="Ej. Teclado" required>
    </label>
    <label class="field">Precio (L)
      <input name="price" type="number" min="0" step="0.01" inputmode="decimal" placeholder="0.00" required>
    </label>
    <label class="field">Cantidad
      <input name="quantity" type="number" min="1" step="1" value="1" inputmode="numeric" required>
    </label>
    <button class="remove-button" type="button" aria-label="Quitar producto">Quitar</button>
  `;

  row.querySelector('[name="productName"]').value = product.name ?? "";
  row.querySelector('[name="price"]').value = product.price ?? "";
  row.querySelector('[name="quantity"]').value = product.quantity ?? 1;
  row.querySelector(".remove-button").addEventListener("click", () => {
    if (productList.children.length > 1) row.remove();
    else showError("Deja al menos un producto en el pedido.");
  });
  return row;
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  result.hidden = true;
}

function formatAmount(id, amount) {
  document.querySelector(`#${id}`).textContent = currency.format(amount);
}

function updateConnectionStatus() {
  document.querySelector("#connection-status").textContent = navigator.onLine
    ? "Conectado"
    : "Sin conexión · modo local";
}

document.querySelector("#add-product").addEventListener("click", () => {
  productList.append(createProductRow());
  productList.lastElementChild.querySelector('[name="productName"]').focus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.hidden = true;

  const products = [...productList.querySelectorAll(".product-row")].map((row) => ({
    name: row.querySelector('[name="productName"]').value.trim(),
    price: row.querySelector('[name="price"]').valueAsNumber,
    quantity: row.querySelector('[name="quantity"]').valueAsNumber,
  }));

  try {
    const totals = window.PurchaseCalculator.calculatePurchase(
      products,
      document.querySelector("#customer-type").value
    );
    formatAmount("subtotal", totals.subtotal);
    formatAmount("discount", totals.discount);
    formatAmount("tax", totals.tax);
    formatAmount("total", totals.total);
    document.querySelector("#result-badge").textContent =
      totals.discount > 0 ? "Descuento aplicado" : "Sin descuento";
    result.hidden = false;
  } catch (error) {
    showError(error.message);
  }
});

productList.append(createProductRow({ name: "Teclado", price: 650 }));
productList.append(createProductRow({ name: "Mouse", price: 450 }));
window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);
updateConnectionStatus();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {
    // La app sigue funcionando si el navegador no permite instalar el worker.
  });
}
