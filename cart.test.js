const test = require("node:test");
const assert = require("node:assert/strict");
const { changeQuantity, summarize } = require("./cart.js");
test("empty cart totals zero", () => assert.deepEqual(summarize({}), { items: [], count: 0, total: 0 }));
test("adding multiple items computes the total", () => {
  let cart = changeQuantity({}, "dosa", 2);
  cart = changeQuantity(cart, "idly", 1);
  const summary = summarize(cart);
  assert.equal(summary.count, 3);
  assert.equal(summary.total, 250);
});
test("removing the last item deletes it", () => assert.deepEqual(changeQuantity({ poori: 1 }, "poori", -1), {}));
test("negative counts and unknown dishes are ignored", () => {
  assert.deepEqual(changeQuantity({}, "idly", -1), {});
  assert.deepEqual(changeQuantity({}, "unknown", 1), {});
});
test("cart changes are immutable and quantities bounded", () => {
  const before = { idly: 1 };
  assert.deepEqual(changeQuantity(before, "idly", 1000), { idly: 99 });
  assert.deepEqual(before, { idly: 1 });
});
