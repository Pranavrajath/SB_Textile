import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext.jsx";
import { formatCartPrice, useCart } from "../../Context/CartContext.jsx";

export default function CartPage() {
  const { account, loading: checkingAccount, sessionError } = useAuth();
  const { items, total, loading, loadError, changeQuantity } = useCart();
  const [error, setError] = useState("");

  if (checkingAccount) return <p className="p-6">Checking your account…</p>;
  if (sessionError)
    return (
      <p role="alert" className="p-6">
        {sessionError}
      </p>
    );
  if (!account) return <Navigate to="/login" replace />;
  if (account.role !== "user") return <Navigate to="/admin" replace />;

  function updateItem(item, amount) {
    try {
      changeQuantity(item.productId, item.size, amount);
      setError("");
    } catch {
      setError("Could not update your cart.");
    }
  }

  return (
    <main className="min-h-screen bg-[#fff8ec] px-4 py-8 text-[#362019]">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-serif text-4xl">Your cart</h1>
          <Link
            to="/products"
            className="text-sm font-semibold text-[#842849] underline"
          >
            Continue shopping
          </Link>
        </header>

        {loading && <p role="status">Loading your cart…</p>}
        {loadError && <p role="alert">{loadError}</p>}
        {error && (
          <p role="alert" className="mb-4 text-red-700">
            {error}
          </p>
        )}

        {!loading &&
          !loadError &&
          (items.length === 0 ? (
            <p className="rounded-2xl border border-[#ead8ca] bg-white p-6">
              Your cart is empty.
            </p>
          ) : (
            <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_17rem]">
              <ul className="divide-y divide-[#f0dfd4] rounded-2xl border border-[#ead8ca] bg-white">
                {items.map((item) => (
                  <li
                    key={JSON.stringify([item.productId, item.size])}
                    className="flex flex-wrap items-center justify-between gap-4 p-4"
                  >
                    <div>
                      <h2 className="font-semibold">
                        {item.product?.name ?? "Product no longer listed"}
                      </h2>

                      {item.size && (
                        <p className="text-sm text-[#674539]">
                          Size {item.size}
                        </p>
                      )}

                      {item.available ? (
                        <p className="text-sm text-[#674539]">
                          {formatCartPrice(item.product.price)} ×{" "}
                          {item.quantity}
                        </p>
                      ) : (
                        <p className="text-sm text-red-700">
                          Unavailable and excluded from the total
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={() => updateItem(item, -item.quantity)}
                        className="mt-2 text-sm font-medium text-[#842849] underline"
                      >
                        Remove
                      </button>
                    </div>

                    {item.available && (
                      <div className="flex items-center gap-4">
                        <div className="flex items-center rounded-xl border border-[#a9c790] bg-[#f2f9e9] text-[#315d28]">
                          <button
                            type="button"
                            onClick={() => updateItem(item, -1)}
                            aria-label={`Decrease ${item.product.name} quantity`}
                            className="size-9 font-bold"
                          >
                            −
                          </button>
                          <span className="min-w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateItem(item, 1)}
                            aria-label={`Increase ${item.product.name} quantity`}
                            className="size-9 font-bold"
                          >
                            +
                          </button>
                        </div>

                        <strong>{formatCartPrice(item.subtotal)}</strong>
                      </div>
                    )}
                  </li>
                ))}
              </ul>

              <section className="rounded-2xl border border-[#ead8ca] bg-white p-5">
                <h2 className="font-serif text-xl">Cart summary</h2>
                <div className="mt-4 flex justify-between gap-3 border-t border-[#f0dfd4] pt-4 font-semibold">
                  <span>Total</span>
                  <span aria-live="polite">{formatCartPrice(total)}</span>
                </div>
              </section>
            </div>
          ))}
      </div>
    </main>
  );
}
