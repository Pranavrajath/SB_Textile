import { createContext, useContext, useState } from "react";
import { useAuth } from "./AuthContext.jsx";
import { useProducts } from "./ProductsContext.jsx";

const CartContext = createContext(null);

export const formatCartPrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
}).format;

function readCart(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");

    return Array.isArray(saved)
      ? saved.filter(
          (item) =>
            typeof item?.productId === "string" &&
            typeof item.size === "string" &&
            Number.isSafeInteger(item.quantity) &&
            item.quantity > 0,
        )
      : [];
  } catch {
    return [];
  }
}

function CustomerCart({ storageKey, children }) {
  const { products, loading, loadError } = useProducts();
  const [entries, setEntries] = useState(() =>
    storageKey ? readCart(storageKey) : [],
  );

  const productsById = new Map(
    products.map((product) => [product._id, product]),
  );

  const items = entries.map((entry) => {
    const product = productsById.get(entry.productId);
    const sizes = product?.sizes ?? [];
    const available = Boolean(
      product && (sizes.length ? sizes.includes(entry.size) : !entry.size),
    );

    return {
      ...entry,
      product,
      available,
      subtotal: available ? product.price * entry.quantity : 0,
    };
  });

  const count = entries.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.subtotal, 0);

  function changeQuantity(productId, size, amount) {
    if (!storageKey) return;

    if (amount > 0) {
      const product = productsById.get(productId);
      const sizes = product?.sizes ?? [];

      if (!product || (sizes.length ? !sizes.includes(size) : Boolean(size))) {
        return;
      }
    }

    const current = readCart(storageKey);
    const existing = current.find(
      (item) => item.productId === productId && item.size === size,
    );
    const quantity = (existing?.quantity ?? 0) + amount;
    const next = current.filter(
      (item) => item.productId !== productId || item.size !== size,
    );

    if (quantity > 0) next.push({ productId, size, quantity });

    localStorage.setItem(storageKey, JSON.stringify(next));
    setEntries(next);
  }

  function quantityFor(productId, size) {
    return (
      entries.find((item) => item.productId === productId && item.size === size)
        ?.quantity ?? 0
    );
  }

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        total,
        loading,
        loadError,
        changeQuantity,
        quantityFor,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function CartProvider({ children }) {
  const { account } = useAuth();
  const storageKey =
    account?.role === "user" && account.id ? `sb-cart:${account.id}` : null;

  return (
    <CustomerCart key={storageKey ?? "guest"} storageKey={storageKey}>
      {children}
    </CustomerCart>
  );
}

export function useCart() {
  return useContext(CartContext);
}
