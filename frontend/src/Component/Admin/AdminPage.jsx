import React, { useEffect, useState } from "react";

const productsUrl = `${import.meta.env.VITE_API_URL || "http://127.0.0.1:5000"}/api/products`;

const inputClass =
  "mt-2 w-full rounded-xl border border-[#e4cbbb] bg-white px-4 py-3 focus-visible:outline-2 focus-visible:outline-[#842849]";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

const AdminPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch(productsUrl, {
          signal: controller.signal,
        });

        if (!response.ok) throw new Error("Could not load products.");

        setProducts(await response.json());
      } catch {
        if (!controller.signal.aborted) {
          setLoadError(
            "Could not load products. Start Express and reload this page.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadProducts();

    return () => controller.abort();
  }, []);

  async function handleAddProduct(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = fields.get("name").trim();
    const category = fields.get("category").trim();
    const price = Number(fields.get("price"));
    const unit = fields.get("unit");

    setSaveError("");
    setSuccess("");

    if (!name || !category) {
      setSaveError("Enter a product name and category.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(productsUrl, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, category, price, unit }),
      });

      if (response.status === 401) {
        throw new Error("Your session expired. Log in again to add products.");
      }

      if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.message || "Could not save the product.");
      }

      const savedProduct = await response.json();
      setProducts((current) => [savedProduct, ...current]);
      form.reset();
      setSuccess(`${savedProduct.name} was added.`);
    } catch (error) {
      setSaveError(error.message);
    } finally {
      setSaving(false);
    }
  }

  const ready = !loading && !loadError;
  const categoryCount = new Set(
    products.map((product) => product.category.trim().toLowerCase()),
  ).size;

  return (
    <main className="min-h-screen bg-[#fff8ec] px-5 py-10 text-[#362019] sm:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header>
          <p className="font-semibold text-[#842849]">Sri Basava Textiles</p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl">
            Admin dashboard
          </h1>
        </header>

        <dl className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-[#ffe4a7] p-5">
            <dt>Total products</dt>
            <dd className="mt-2 text-3xl font-bold">
              {ready ? products.length : "—"}
            </dd>
          </div>

          <div className="rounded-2xl bg-[#f8ded8] p-5">
            <dt>Total categories</dt>
            <dd className="mt-2 text-3xl font-bold">
              {ready ? categoryCount : "—"}
            </dd>
          </div>

          <div className="rounded-2xl bg-[#eedcec] p-5">
            <dt>Latest product added</dt>
            <dd className="mt-2 break-words text-xl font-bold">
              {ready ? (products[0]?.name ?? "No products yet") : "—"}
            </dd>
          </div>
        </dl>

        <section className="rounded-2xl border border-[#e4cbbb] bg-white p-6">
          <h2 className="font-serif text-2xl">Add product</h2>

          <form onSubmit={handleAddProduct} className="mt-5">
            <fieldset
              disabled={!ready || saving}
              className="grid gap-4 sm:grid-cols-2"
            >
              <label className="font-medium">
                Product name
                <input name="name" required className={inputClass} />
              </label>

              <label className="font-medium">
                Category
                <input name="category" required className={inputClass} />
              </label>

              <label className="font-medium">
                Price (₹)
                <input
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  className={inputClass}
                />
              </label>

              <label className="font-medium">
                Selling unit
                <select
                  name="unit"
                  defaultValue=""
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

              <button
                type="submit"
                className="mt-2 w-fit rounded-full bg-[#842849] px-6 py-3 font-semibold text-white hover:bg-[#651a36] disabled:opacity-50"
              >
                {saving ? "Saving…" : "Add product"}
              </button>
            </fieldset>

            {saveError && (
              <p role="alert" className="mt-4 text-red-700">
                {saveError}
              </p>
            )}
            {success && (
              <p role="status" className="mt-4 text-green-800">
                {success}
              </p>
            )}
          </form>
        </section>

        <section className="rounded-2xl border border-[#e4cbbb] bg-white p-6">
          <h2 id="catalog-heading" className="font-serif text-2xl">
            Product catalog
          </h2>

          {loading && (
            <p role="status" className="mt-4">
              Loading products…
            </p>
          )}
          {loadError && (
            <p role="alert" className="mt-4 text-red-700">
              {loadError}
            </p>
          )}

          {ready && products.length === 0 && (
            <p className="mt-4">Add your first product using the form above.</p>
          )}

          {ready && products.length > 0 && (
            <div className="mt-4 overflow-x-auto">
              <table
                aria-labelledby="catalog-heading"
                className="w-full text-left"
              >
                <thead className="bg-[#fff0df]">
                  <tr>
                    <th scope="col" className="p-3">
                      Product
                    </th>
                    <th scope="col" className="p-3">
                      Category
                    </th>
                    <th scope="col" className="p-3">
                      Price
                    </th>
                    <th scope="col" className="p-3">
                      Unit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id} className="border-b border-[#e4cbbb]">
                      <td className="p-3 font-medium">{product.name}</td>
                      <td className="p-3">{product.category}</td>
                      <td className="whitespace-nowrap p-3">
                        {priceFormatter.format(product.price)}
                      </td>
                      <td className="p-3">
                        {product.unit === "meter" ? "metre" : product.unit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default AdminPage;
