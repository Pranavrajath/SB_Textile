import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useProducts } from "../../Context/ProductsContext.jsx";

const inputClass =
  "mt-2 block min-h-11 w-full min-w-0 rounded-xl border border-[#e4cbbb] bg-white px-3 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849] sm:px-4";

const labelClass = "block min-w-0 text-sm font-semibold";

function ProductFields({ product, saveProduct }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const saved = await saveProduct(
        {
          name: fields.get("name").trim(),
          category: fields.get("category").trim(),
          price: Number(fields.get("price")),
          unit: fields.get("unit"),
          image: fields.get("image").trim(),
          sizes: fields
            .get("sizes")
            .split(",")
            .map((size) => size.trim())
            .filter(Boolean),
        },
        product?._id,
      );

      if (!product) form.reset();

      setSuccess(
        product ? `${saved.name} was updated.` : `${saved.name} was added.`,
      );
    } catch (requestError) {
      setError(requestError?.message || "Could not save the product.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-busy={saving} className="mt-5 sm:mt-6">
      <fieldset
        disabled={saving}
        className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
      >
        <label className={labelClass}>
          Product name
          <input
            name="name"
            defaultValue={product?.name}
            required
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          Category
          <input
            name="category"
            defaultValue={product?.category}
            required
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          Price (₹)
          <input
            name="price"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            defaultValue={product?.price}
            required
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          Selling unit
          <select
            name="unit"
            defaultValue={product?.unit ?? ""}
            required
            className={inputClass}
          >
            <option value="" disabled>
              Choose a unit
            </option>
            <option value="meter">Per metre</option>
            <option value="piece">Per piece</option>
            <option value="set">Per set</option>
          </select>
        </label>

        <label className={`${labelClass} sm:col-span-2`}>
          Image URL (optional)
          <input
            name="image"
            inputMode="url"
            defaultValue={product?.image}
            className={inputClass}
          />
        </label>

        <label className={`${labelClass} sm:col-span-2`}>
          Sizes (optional)
          <input
            name="sizes"
            defaultValue={product?.sizes?.join(", ")}
            aria-describedby="product-sizes-hint"
            className={inputClass}
          />
          <span
            id="product-sizes-hint"
            className="mt-1.5 block text-sm font-normal text-[#674539]"
          >
            Separate sizes with commas, for example S, M, L.
          </span>
        </label>

        <div className="border-t border-[#f0dfd4] pt-4 sm:col-span-2">
          <button
            type="submit"
            className="min-h-11 w-full rounded-full bg-[#842849] px-6 py-2.5 text-sm font-semibold text-white transition-colors enabled:hover:bg-[#651a36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849] disabled:cursor-wait disabled:opacity-60 sm:w-auto"
          >
            {saving ? "Saving…" : product ? "Save changes" : "Add product"}
          </button>
        </div>
      </fieldset>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-800 [overflow-wrap:anywhere]"
        >
          {error}
        </p>
      )}

      {success && (
        <p
          role="status"
          className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-green-800 [overflow-wrap:anywhere]"
        >
          {success}
        </p>
      )}
    </form>
  );
}

export default function AdminProductForm() {
  const { id } = useParams();
  const { products, loading, loadError, saveProduct } = useProducts();
  const product = products.find((item) => item._id === id);

  return (
    <section
      aria-labelledby="product-form-heading"
      className="w-full min-w-0 rounded-2xl border border-[#e4cbbb] bg-white p-4 sm:p-6 lg:p-8"
    >
      <Link
        to="/admin/products"
        className="inline-flex min-h-11 items-center rounded-md text-sm font-semibold text-[#842849] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]"
      >
        Back to products
      </Link>

      <h1
        id="product-form-heading"
        className="mt-1 font-serif text-2xl leading-tight text-[#362019] sm:text-3xl"
      >
        {id ? "Edit product" : "Add product"}
      </h1>

      {loading ? (
        <p role="status" className="mt-4 text-sm text-[#674539]">
          Loading products…
        </p>
      ) : loadError || (id && !product) ? (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-800 [overflow-wrap:anywhere]"
        >
          {loadError || "Product not found."}
        </p>
      ) : (
        <ProductFields
          key={id ?? "new"}
          product={product}
          saveProduct={saveProduct}
        />
      )}
    </section>
  );
}