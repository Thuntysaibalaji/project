"use strict";
let cart = {};
const money = value => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
const el = id => document.getElementById(id);
const menuItems = el("menu-items");
function renderMenu() {
  const term = el("search").value.toLowerCase().trim();
  const matches = Cart.menu.filter(item => (item.name + " " + item.description).toLowerCase().includes(term));
  menuItems.replaceChildren();
  if (!matches.length) {
    const message = document.createElement("p");
    message.textContent = "No dishes match your search.";
    menuItems.append(message);
  }
  for (const item of matches) {
    const card = document.createElement("article");
    card.className = "dish";
    // All interpolated values come exclusively from the fixed demo menu.
    card.innerHTML = '<img src="' + item.image + '" alt="' + item.name + '"><div class="dish-content"><h3>' + item.name + '</h3><p>' + item.description + '</p><span class="price">' + money(item.price) + '</span><button class="primary" type="button">Add to order</button></div>';
    const button = card.querySelector("button");
    button.setAttribute("aria-label", "Add " + item.name + " to order");
    button.addEventListener("click", () => update(item.id, 1));
    menuItems.append(card);
  }
}
function update(id, delta) {
  cart = Cart.changeQuantity(cart, id, delta);
  el("checkout-status").textContent = "";
  const focused = document.activeElement?.dataset?.quantityAction;
  renderCart();
  if (focused) {
    const matching = [...document.querySelectorAll("[data-quantity-action]")].find(button => button.dataset.quantityAction === focused);
    matching?.focus();
  }
}
function renderCart() {
  const summary = Cart.summarize(cart);
  const list = el("cart-items");
  list.replaceChildren();
  if (!summary.items.length) list.textContent = "Your cart is empty. Add a dish from the menu.";
  for (const item of summary.items) {
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = '<div class="item-label"><strong>' + item.name + '</strong><small>' + money(item.subtotal) + '</small></div><div class="quantity"><button type="button">−</button><span>' + item.quantity + '</span><button type="button">+</button></div>';
    const [minus, plus] = row.querySelectorAll("button");
    minus.dataset.quantityAction = item.id + "-minus";
    plus.dataset.quantityAction = item.id + "-plus";
    minus.setAttribute("aria-label", "Remove one " + item.name);
    plus.setAttribute("aria-label", "Add one " + item.name);
    minus.addEventListener("click", () => update(item.id, -1));
    plus.addEventListener("click", () => update(item.id, 1));
    list.append(row);
  }
  el("total").textContent = money(summary.total);
  el("nav-count").textContent = summary.count;
  el("checkout").disabled = summary.count === 0;
}
el("search").addEventListener("input", renderMenu);
el("checkout").addEventListener("click", () => {
  const summary = Cart.summarize(cart);
  el("checkout-status").textContent = "Sample order: " + summary.count + " item(s), " + money(summary.total) + ". No payment has been requested.";
});
el("feedback-form").addEventListener("submit", event => {
  event.preventDefault();
  el("feedback-status").textContent = "Demo feedback received locally. Nothing was transmitted.";
  event.target.reset();
});
renderMenu();
renderCart();
