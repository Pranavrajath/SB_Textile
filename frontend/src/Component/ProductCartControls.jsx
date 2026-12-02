import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";
import { useCart } from "../Context/CartContext.jsx";

const standardSizes = ["XS", "S", "M", "L", "XL", "XXL"];

const focusClass =
  "focus-visible:outline-2 focus-visible:-outline-offset-2";

const actionClass = `inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-[#a9c790] bg-[#f2f9e9] px-3 text-center text-sm font-bold text-[#315d28] hover:bg-[#e4f2d8] focus-visible:outline-[#315d28] sm:w-auto ${focusClass}`;

const quantityButtonClass = `grid size-11 shrink-0 place-items-center text-lg font-bold hover:bg-[#e4f2d8] focus-visible:outline-[#315d28] ${focusClass}`;

export default function ProductCartControls({ product }) {
  const { account, loading } = useAuth();
  const { changeQuantity, quantityFor } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [error, setError] = useState("");

  if (loading || account?.role === "admin") return null;

  const availableSizes = Array.isArray(product.sizes) ? product.sizes : [];
  const hasSizes = availableSizes.length > 0;
  const usesStandardSizes = availableSizes.some((size) =>
    standardSizes.includes(size),
  );

  const visibleSizes = usesStandardSizes
    ? [...new Set([...standardSizes, ...availableSizes])]
    : availableSizes;

  const size = availableSizes.includes(selectedSize) ? selectedSize : "";
  const quantity = quantityFor(product._id, size);
  const itemLabel = size ? `${product.name}, size ${size}` : product.name;

  function updateQuantity(amount) {
    if (hasSizes && !size) {
      setError("Choose an available size first.");
      return;
    }

    try {
      changeQuantity(product._id, size, amount);
      setError("");
    } catch {
      setError(
        "Could not update your cart. Check that browser storage is enabled.",
      );
    }
  }

  return (
    <div className="mt-4 min-w-0 space-y-3 border-t border-[#f0dfd4] pt-3">
      {hasSizes && (
        <fieldset className="min-w-0">
          <legend className="mb-2 text-xs font-semibold text-[#674539]">
            Size
          </legend>

          <div className="flex min-w-0 flex-wrap gap-1.5 sm:gap-2">
            {visibleSizes.map((option) => {
              const available = availableSizes.includes(option);

              return (
                <button
                  key={option}
                  type="button"
                  disabled={!available}
                  aria-label={available ? option : `${option}, unavailable`}
                  aria-pressed={size === option}
                  onClick={() => {
                    setSelectedSize(option);
                    setError("");
                  }}
                  className={`min-h-11 min-w-11 max-w-full rounded-lg border px-2 text-xs font-semibold [overflow-wrap:anywhere] focus-visible:outline-[#842849] ${focusClass} ${
                    !available
                      ? "cursor-not-allowed border-stone-200 bg-stone-100 text-stone-500 line-through"
                      : size === option
                        ? "border-[#842849] bg-[#842849] text-white"
                        : "border-[#e4cbbb] bg-white text-[#674539] hover:border-[#842849]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {!account ? (
        <Link to="/login" className={actionClass}>
          Sign in to add
        </Link>
      ) : quantity > 0 ? (
        <div
          role="group"
          aria-label={`Quantity for ${itemLabel}`}
          className="inline-flex w-full max-w-full items-center overflow-hidden rounded-xl border border-[#a9c790] bg-[#f2f9e9] text-[#315d28] sm:w-auto"
        >
          <button
            type="button"
            onClick={() => updateQuantity(-1)}
            aria-label={`Remove one ${itemLabel}`}
            className={quantityButtonClass}
          >
            −
          </button>

          <span
            aria-live="polite"
            aria-atomic="true"
            className="min-w-0 flex-1 px-2 text-center text-sm font-bold tabular-nums [overflow-wrap:anywhere] sm:px-3"
          >
            {quantity}
          </span>

          <button
            type="button"
            onClick={() => updateQuantity(1)}
            aria-label={`Add one ${itemLabel}`}
            className={quantityButtonClass}
          >
            +
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => updateQuantity(1)}
          className={actionClass}
        >
          Add to cart
        </button>
      )}

      {error && (
        <p role="alert" className="text-xs leading-5 text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}