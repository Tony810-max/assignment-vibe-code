import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { useLocation } from "react-router-dom";
import { cartStore } from "../services/cartStore";
import { cartSummary } from "../utils/cart";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const snapshot = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
  );
  const { key } = useLocation();
  useEffect(() => {
    cartStore.refresh();
  }, [key]);
  return (
    <CartContext.Provider
      value={{
        ...snapshot,
        ...cartSummary(snapshot.items),
        add: cartStore.add,
        addMany: cartStore.addMany,
        update: cartStore.update,
        remove: cartStore.remove,
        clear: cartStore.clear,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
