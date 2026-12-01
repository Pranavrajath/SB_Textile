import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";
import { useCart } from "../Context/CartContext.jsx";

const standardSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const buttonClass =
  "inline-flex min-h-10 items-center justify-center rounded-xl border border-[#a9c790] bg-[#f2f9e9] px-5 text-sm font-bold text-[#315d28] hover:bg-[#e4f2d8]";

export default function ProductCartControls({ product }) {
  const { account, loading } = useAuth();
  const { changeQuantity, quantityFor } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [error, setError] = useState("");

  if (loading || account?.role === "admin") return null;

  const availableSizes = product.sizes ?? [];
  const hasSizes = availableSizes.length > 0;
  const usesStandardSizes = availableSizes.some((size) =>
    standardSizes.includes(size),
  );
  const visibleSizes = usesStandardSizes
    ? [...new Set([...standardSizes, ...availableSizes])]
    : availableSizes;
  const size =
    hasSizes && availableSizes.includes(selectedSize) ? selectedSize : "";
  const quantity = quantityFor(product._id, size);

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
    <div className="mt-4 space-y-3 border-t border-[#f0dfd4] pt-4">
      {hasSizes && (
        <fieldset>
          <legend className="mb-2 text-xs font-semibold text-[#674539]">
            Size
          </legend>

          <div className="flex flex-wrap gap-2">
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
                  className={`min-h-9 min-w-9 rounded-lg border px-2 text-xs font-semibold ${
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
        <Link to="/login" className={buttonClass}>
          Sign in to add
        </Link>
      ) : quantity > 0 ? (
        <div className="inline-flex items-center rounded-xl border border-[#a9c790] bg-[#f2f9e9] font-bold text-[#315d28]">
          <button
            type="button"
            onClick={() => updateQuantity(-1)}
            aria-label={`Remove one ${product.name}`}
            className="size-10 rounded-l-xl hover:bg-[#e4f2d8]"
          >
            −
          </button>
          <span aria-live="polite" className="min-w-7 text-center">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => updateQuantity(1)}
            aria-label={`Add one ${product.name}`}
            className="size-10 rounded-r-xl hover:bg-[#e4f2d8]"
          >
            +
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => updateQuantity(1)}
          className={buttonClass}
        >
          ADD
        </button>
      )}

      {error && (
        <p role="alert" className="text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
