import { addToCart, CART_KEY, sanitizeCart } from "../utils/cart.js";

const storageMessage =
  "Trình duyệt không lưu được giỏ hàng. Giỏ có thể mất khi tải lại trang.";

// All consumers share one snapshot. Actions read the latest value even before React re-renders.
export function createCartStore({
  getStorage = () => globalThis.localStorage,
  events = globalThis.window,
} = {}) {
  let state;
  const listeners = new Set();
  function read() {
    let raw;
    try {
      raw = getStorage().getItem(CART_KEY);
    } catch {
      return { items: state?.items || [], storageError: storageMessage };
    }
    try {
      return { items: sanitizeCart(JSON.parse(raw || "[]")), storageError: "" };
    } catch {
      return { items: [], storageError: "" };
    }
  }
  function getSnapshot() {
    return (state ||= read());
  }
  function publish(next) {
    if (state && JSON.stringify(next) === JSON.stringify(state)) return;
    state = next;
    for (const listener of listeners) listener();
  }
  function refresh() {
    publish(read());
  }
  function currentItems() {
    refresh();
    return getSnapshot().items;
  }
  function commit(items) {
    const next = sanitizeCart(items);
    let storageError = "";
    try {
      getStorage().setItem(CART_KEY, JSON.stringify(next));
    } catch {
      storageError = storageMessage;
    }
    publish({ items: next, storageError });
  }
  function synchronize(event) {
    if (
      event.type === "storage" &&
      event.key !== CART_KEY &&
      event.key !== null
    )
      return;
    refresh();
  }
  function subscribe(listener) {
    listeners.add(listener);
    if (listeners.size === 1) {
      for (const type of [
        "storage",
        "focus",
        "pageshow",
        "pcshop:cart-changed",
      ])
        events?.addEventListener(type, synchronize);
      refresh();
    }
    return () => {
      listeners.delete(listener);
      if (!listeners.size)
        for (const type of [
          "storage",
          "focus",
          "pageshow",
          "pcshop:cart-changed",
        ])
          events?.removeEventListener(type, synchronize);
    };
  }
  return {
    getSnapshot,
    subscribe,
    refresh,
    add(product, quantity) {
      commit(addToCart(currentItems(), product, quantity));
    },
    addMany(entries) {
      commit(
        entries.reduce(
          (items, entry) => addToCart(items, entry.product, entry.quantity),
          currentItems(),
        ),
      );
    },
    update(id, quantity) {
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 9999)
        return;
      commit(
        currentItems().map((item) =>
          item.id === id ? { ...item, quantity } : item,
        ),
      );
    },
    remove(id) {
      commit(currentItems().filter((item) => item.id !== id));
    },
    clear() {
      commit([]);
    },
  };
}

export const cartStore = createCartStore();
