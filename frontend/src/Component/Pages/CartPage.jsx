import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext.jsx";
import { formatCartPrice, useCart } from "../../Context/CartContext.jsx";

const quantityButtonClass =
  "grid size-11 shrink-0 place-items-center font-bold hover:bg-[#e4f2d8] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#315d28]";

export default function CartPage() {
  const { account, loading: checkingAccount, sessionError } = useAuth();
  const { items, total, loading, loadError, changeQuantity } = useCart();
  const [error, setError] = useState("");

  if (checkingAccount) {
    return <p role="status" className="p-4 sm:p-6">Checking your account…</p>;
  }

  if (sessionError) {
    return <p role="alert" className="p-4 sm:p-6">{sessionError}</p>;
  }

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
    <main className="min-h-screen bg-[#fff8ec] px-4 py-6 text-[#362019] sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <header className="mb-5 flex flex-col items-start gap-2 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="font-serif text-3xl leading-tight sm:text-4xl">
            Your cart
          </h1>

          <Link
            to="/products"
            className="inline-flex min-h-11 items-center rounded-full border border-[#e4cbbb] bg-white px-4 text-sm font-semibold text-[#842849] hover:bg-[#f8ded8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]"
          >
            Continue shopping
          </Link>
        </header>

        {loading && (
          <p role="status" className="rounded-2xl bg-white p-4">
            Loading your cart…
          </p>
        )}

        {loadError && (
          <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">
            {loadError}
          </p>
        )}

        {error && (
          <p role="alert" className="mb-4 rounded-xl bg-red-50 p-4 text-red-800">
            {error}
          </p>
        )}

        {!loading && !loadError && (
          items.length === 0 ? (
            <p className="rounded-2xl border border-[#ead8ca] bg-white p-5 sm:p-6">
              Your cart is empty.
            </p>
          ) : (
            <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,18rem)] lg:gap-6">
              <ul className="min-w-0 divide-y divide-[#f0dfd4] rounded-2xl border border-[#ead8ca] bg-white">
                {items.map((item) => {
                  const name = item.product?.name ?? "Product no longer listed";
                  const itemLabel = item.size ? `${name}, size ${item.size}` : name;

                  return (
                    <li
                      key={JSON.stringify([item.productId, item.size])}
                      className="grid min-w-0 gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-5 sm:p-5"
                    >
                      <div className="min-w-0 [overflow-wrap:anywhere]">
                        <h2 className="font-semibold leading-snug">{name}</h2>

                        {item.size && (
                          <p className="mt-1 text-sm text-[#674539]">
                            Size {item.size}
                          </p>
                        )}

                        {item.available ? (
                          <p className="mt-1 text-sm text-[#674539]">
                            {formatCartPrice(item.product.price)} × {item.quantity}
                          </p>
                        ) : (
                          <p className="mt-1 text-sm text-red-700">
                            Unavailable and excluded from the total
                          </p>
                        )}

                        <button
                          type="button"
                          onClick={() => updateItem(item, -item.quantity)}
                          aria-label={`Remove ${itemLabel} from cart`}
                          className="inline-flex min-h-11 items-center rounded text-sm font-medium text-[#842849] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]"
                        >
                          Remove
                        </button>
                      </div>

                      {item.available && (
                        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-[#f0dfd4] pt-3 sm:justify-end sm:border-0 sm:pt-0">
                          <div
                            role="group"
                            aria-label={`Quantity for ${itemLabel}`}
                            className="inline-flex shrink-0 items-center overflow-hidden rounded-xl border border-[#a9c790] bg-[#f2f9e9] text-[#315d28]"
                          >
                            <button
                              type="button"
                              onClick={() => updateItem(item, -1)}
                              aria-label={`Decrease quantity for ${itemLabel}`}
                              className={quantityButtonClass}
                            >
                              −
                            </button>

                            <span className="min-w-8 px-1 text-center tabular-nums">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() => updateItem(item, 1)}
                              aria-label={`Increase quantity for ${itemLabel}`}
                              className={quantityButtonClass}
                            >
                              +
                            </button>
                          </div>

                          <strong className="min-w-0 text-right tabular-nums [overflow-wrap:anywhere]">
                            {formatCartPrice(item.subtotal)}
                          </strong>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <section
                aria-labelledby="cart-summary-heading"
                className="min-w-0 rounded-2xl border border-[#ead8ca] bg-white p-4 sm:p-5"
              >
                <h2 id="cart-summary-heading" className="font-serif text-xl">
                  Cart summary
                </h2>

                <div
                  aria-live="polite"
                  aria-atomic="true"
                  className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-[#f0dfd4] pt-4 font-semibold"
                >
                  <span>Total</span>
                  <span className="min-w-0 text-lg tabular-nums [overflow-wrap:anywhere]">
                    {formatCartPrice(total)}
                  </span>
                </div>
              </section>
            </div>
          )
        )}
      </div>
    </main>
  );
}