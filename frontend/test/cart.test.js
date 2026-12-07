import { test } from "node:test";
import assert from "node:assert/strict";
import { addToCart, readCart, sanitizeCart } from "../src/utils/cart.js";

const product = { id: 1, name: "CPU", price: 1000000, stock: 5, image_url: "" };
test("cart merges quantities and respects total stock", () => {
  let cart = addToCart([], product, 2);
  cart = addToCart(cart, product, 3);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 5);
  assert.throws(() => addToCart(cart, product, 1), /chỉ còn/);
  for (const quantity of [0, -1, 1.5, NaN, 10000])
    assert.throws(() => addToCart([], product, quantity));
});
test("cart handles malformed and tampered localStorage", () => {
  assert.deepEqual(sanitizeCart({}), []);
  assert.deepEqual(
    sanitizeCart([
      null,
      { ...product, quantity: -1 },
      { ...product, price: "bad", quantity: 1 },
    ]),
    [],
  );
  assert.equal(
    sanitizeCart([
      { ...product, quantity: 1 },
      { ...product, quantity: 2 },
    ]).length,
    1,
  );
  globalThis.localStorage = { getItem: () => "{bad json" };
  assert.deepEqual(readCart(), []);
  globalThis.localStorage = {
    getItem: () => {
      throw new Error("Storage blocked");
    },
  };
  assert.deepEqual(readCart(), []);
  delete globalThis.localStorage;
});
