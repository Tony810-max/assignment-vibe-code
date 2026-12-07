import test from "node:test";
import assert from "node:assert/strict";
import { createCartStore } from "../src/services/cartStore.js";
import { CART_KEY, cartSummary, sanitizeCart } from "../src/utils/cart.js";

function fixture(initial = []) {
  let raw = JSON.stringify(initial);
  let writes = 0;
  const events = new EventTarget();
  const store = createCartStore({
    getStorage: () => ({
      getItem: () => raw,
      setItem: (key, value) => {
        assert.equal(key, CART_KEY);
        raw = value;
        writes++;
      },
    }),
    events,
  });
  const dispose = store.subscribe(() => {});
  return {
    store,
    events,
    dispose,
    replace: (value) => {
      raw = JSON.stringify(value);
    },
    raw: () => raw,
    writes: () => writes,
  };
}
const product = { id: 1, name: "CPU", price: 1000, stock: 20 };

test("eight selected units are preserved when old storage uses strings or lacks cached metadata", () => {
  const f = fixture([{ product_id: "1", qty: "8" }]);
  assert.equal(f.store.getSnapshot().items.length, 1);
  assert.equal(cartSummary(f.store.getSnapshot().items).count, 8);
  assert.equal(
    sanitizeCart([{ ...product, id: "1", quantity: "8", price: "1000" }])[0]
      .quantity,
    8,
  );
  f.dispose();
});

test("rapid additions use the latest snapshot; removing the last row clears the count and storage", () => {
  const f = fixture();
  for (let i = 0; i < 8; i++) f.store.add(product, 1);
  assert.equal(cartSummary(f.store.getSnapshot().items).count, 8);
  assert.equal(f.store.getSnapshot().items[0].quantity, 8);
  f.store.remove(product.id);
  assert.deepEqual(f.store.getSnapshot().items, []);
  assert.equal(cartSummary(f.store.getSnapshot().items).count, 0);
  assert.equal(f.raw(), "[]");
  f.dispose();
});

test("focus and tab updates refresh the same snapshot without echoing writes", () => {
  const f = fixture([{ ...product, quantity: 8 }]);
  f.replace([]);
  f.events.dispatchEvent(new Event("focus"));
  assert.equal(cartSummary(f.store.getSnapshot().items).count, 0);
  f.replace([{ ...product, quantity: 8 }]);
  const event = new Event("storage");
  Object.defineProperty(event, "key", { value: CART_KEY });
  f.events.dispatchEvent(event);
  assert.equal(cartSummary(f.store.getSnapshot().items).count, 8);
  assert.equal(f.writes(), 0);
  f.dispose();
});

test("adding observes newer storage even before a tab synchronization event arrives", () => {
  const f = fixture([{ ...product, quantity: 1 }]);
  f.store.getSnapshot();
  f.replace([{ ...product, quantity: 7 }]);
  f.store.add(product, 1);
  assert.equal(f.store.getSnapshot().items[0].quantity, 8);
  assert.throws(
    () =>
      f.store.addMany([
        { product, quantity: 1 },
        { product, quantity: 100 },
      ]),
    /chỉ còn/,
  );
  assert.equal(f.store.getSnapshot().items[0].quantity, 8);
  f.dispose();
});

test("products from another API contract cannot silently clear an existing cart", () => {
  const f = fixture([{ ...product, quantity: 8 }]);
  assert.throws(
    () => f.store.add({ ...product, id: "p01" }, 1),
    /API không hợp lệ/,
  );
  assert.equal(cartSummary(f.store.getSnapshot().items).count, 8);
  f.dispose();
});
