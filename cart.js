"use strict";
const Cart = (() => {
  const menu = Object.freeze([
    Object.freeze({ id: "idly", name: "Soft Idli", description: "Steamed rice cakes with chutney.", price: 60, image: "idly.jpg" }),
    Object.freeze({ id: "dosa", name: "Crispy Dosa", description: "Golden dosa with South Indian sides.", price: 95, image: "dosa.jpg" }),
    Object.freeze({ id: "poori", name: "Poori", description: "Puffed puris with potato curry.", price: 85, image: "poori.jpg" })
  ]);
  function changeQuantity(cart, id, delta) {
    if (!menu.some(item => item.id === id) || !Number.isInteger(delta)) return { ...cart };
    const next = { ...cart };
    const quantity = Math.min(99, Math.max(0, (next[id] || 0) + delta));
    if (quantity === 0) delete next[id]; else next[id] = quantity;
    return next;
  }
  function summarize(cart) {
    const items = menu.filter(item => cart[item.id] > 0)
      .map(item => ({ ...item, quantity: cart[item.id], subtotal: item.price * cart[item.id] }));
    return { items, count: items.reduce((n, item) => n + item.quantity, 0),
      total: items.reduce((n, item) => n + item.subtotal, 0) };
  }
  return { menu, changeQuantity, summarize };
})();
if (typeof module !== "undefined" && module.exports) module.exports = Cart;
