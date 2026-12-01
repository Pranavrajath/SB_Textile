import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useProducts } from "../../Context/ProductsContext.jsx";

const inputClass =
  "mt-2 w-full rounded-xl border border-[#e4cbbb] bg-white px-4 py-3 focus-visible:outline-2 focus-visible:outline-[#842849]";

function ProductFields({ product, saveProduct }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const saved = await saveProduct({
        name: fields.get("name").trim(),
        category: fields.get("category").trim(),
        price: Number(fields.get("price")),
        unit: fields.get("unit"),
        image: fields.get("image").trim(),
        sizes: fields.get("sizes").split(",").map((size) => size.trim()).filter(Boolean),
      }, product?._id);

      if (!product) form.reset();
      setSuccess(product ? `${saved.name} was updated.` : `${saved.name} was added.`);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <fieldset disabled={saving} className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Product name
          <input name="name" defaultValue={product?.name} required className={inputClass} />
        </label>
        <label className="text-sm font-semibold">
          Category
          <input name="category" defaultValue={product?.category} required className={inputClass} />
        </label>
        <label className="text-sm font-semibold">
          Price (₹)
          <input name="price" type="number" min="0" step="0.01" defaultValue={product?.price} required className={inputClass} />
        </label>
        <label className="text-sm font-semibold">
          Selling unit
          <select name="unit" defaultValue={product?.unit ?? ""} required className={inputClass}>
            <option value="" disabled>Choose a unit</option>
            <option value="meter">Per metre</option>
            <option value="piece">Per piece</option>
            <option value="set">Per set</option>
          </select>
        </label>
        <label className="text-sm font-semibold">
          Image URL (optional)
          <input name="image" defaultValue={product?.image} className={inputClass} />
        </label>
        <label className="text-sm font-semibold">
          Sizes (comma-separated, optional)
          <input name="sizes" defaultValue={product?.sizes?.join(", ")} className={inputClass} />
        </label>
        <button type="submit" className="mt-2 w-fit rounded-full bg-[#842849] px-6 py-3 font-semibold text-white hover:bg-[#651a36] disabled:opacity-50">
          {saving ? "Saving…" : product ? "Save changes" : "Add product"}
        </button>
      </fieldset>
      {error && <p role="alert" className="mt-4 text-red-700">{error}</p>}
      {success && <p role="status" className="mt-4 text-green-800">{success}</p>}
    </form>
  );
}

export default function AdminProductForm() {
  const { id } = useParams();
  const { products, loading, loadError, saveProduct } = useProducts();
  const product = products.find((item) => item._id === id);

  if (loading) return <p role="status">Loading products…</p>;
  if (loadError) return <p role="alert" className="text-red-700">{loadError}</p>;

  return (
    <section className="rounded-2xl border border-[#e4cbbb] bg-white p-6">
      <Link to="/admin/products" className="text-sm font-semibold text-[#842849] underline">
        Back to products
      </Link>
      <h1 className="mt-3 font-serif text-3xl">{id ? "Edit product" : "Add product"}</h1>
      {id && !product ? (
        <p role="alert" className="mt-4">Product not found.</p>
      ) : (
        <ProductFields key={id ?? "new"} product={product} saveProduct={saveProduct} />
      )}
    </section>
  );
}
