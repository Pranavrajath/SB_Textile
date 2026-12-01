import { useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../../Context/ProductsContext.jsx";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

const primaryLink =
  "inline-flex min-h-11 items-center justify-center rounded-xl bg-[#842849] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#651a36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]";

function Overview({ products }) {
  const categories = new Set(
    products
      .map(({ category }) => category?.trim().toLowerCase())
      .filter(Boolean),
  );

  const latest = products[0];

  return (
    <>
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-[#efd7a0] bg-[#fff1cd] p-5">
          <dt className="text-sm font-semibold text-[#684530]">Total products</dt>
          <dd className="mt-2 text-4xl font-bold tracking-tight">
            {products.length}
          </dd>
        </div>

        <div className="rounded-2xl border border-[#ebccca] bg-[#fae7e3] p-5">
          <dt className="text-sm font-semibold text-[#684530]">Categories</dt>
          <dd className="mt-2 text-4xl font-bold tracking-tight">
            {categories.size}
          </dd>
        </div>

        <div className="rounded-2xl border border-[#e7cddd] bg-[#f6e8ef] p-5 sm:col-span-2 xl:col-span-1">
          <dt className="text-sm font-semibold text-[#684530]">
            Latest product added
          </dt>
          <dd className="mt-2 break-words font-serif text-2xl">
            {latest?.name ?? "No products yet"}
          </dd>
          {latest && (
            <dd className="mt-1 text-sm text-[#684530]">
              {priceFormatter.format(latest.price)}
            </dd>
          )}
        </div>
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#ead8ca] bg-white p-5">
        <h2 className="font-serif text-xl">Product catalog</h2>
        <Link
          to="/admin/products"
          className="rounded-lg border border-[#e5c8d3] px-4 py-2 text-sm font-semibold text-[#842849] hover:bg-[#faeef3]"
        >
          Edit products
        </Link>
      </div>
    </>
  );
}

function ProductCatalog({ products }) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const filtered = products.filter(({ name, category }) =>
    [name, category].some((value) => value?.toLowerCase().includes(search)),
  );

  return (
    <section
      aria-label="Product catalog"
      className="overflow-hidden rounded-2xl border border-[#ead8ca] bg-white"
    >
      {products.length === 0 ? (
        <p className="p-5 text-sm text-[#684530]">
          No products yet. Use Add product to create your first one.
        </p>
      ) : (
        <>
          <div className="flex flex-wrap items-end justify-between gap-3 p-5">
            <label className="w-full max-w-sm text-sm font-semibold">
              Search products
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Product name or category"
                className="mt-2 block w-full rounded-xl border border-[#d9bfae] bg-[#fffcf8] px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-[#842849]"
              />
            </label>
            <p role="status" className="text-sm text-[#684530]">
              {filtered.length} of {products.length} products
            </p>
          </div>

          {filtered.length === 0 ? (
            <p className="border-t border-[#f1dfd3] p-5 text-sm text-[#684530]">
              No products match your search.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table
                aria-label="Products available to edit"
                className="w-full min-w-[32rem] text-left text-sm"
              >
                <thead className="bg-[#fff1e3] text-[#684530]">
                  <tr>
                    <th scope="col" className="px-5 py-3">Product</th>
                    <th scope="col" className="px-5 py-3">Category</th>
                    <th scope="col" className="px-5 py-3 text-right">Price</th>
                    <th scope="col" className="px-5 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1dfd3]">
                  {filtered.map((product) => (
                    <tr key={product._id} className="hover:bg-[#fffbf6]">
                      <td className="px-5 py-4 font-semibold">{product.name}</td>
                      <td className="px-5 py-4 text-[#684530]">
                        {product.category}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right font-medium tabular-nums">
                        {priceFormatter.format(product.price)}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          to={`/admin/products/${product._id}`}
                          aria-label={`Edit ${product.name}`}
                          className="inline-flex rounded-lg border border-[#e5c8d3] px-3 py-1.5 font-semibold text-[#842849] hover:bg-[#faeef3]"
                        >
                          Edit
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default function AdminPage({ catalog = false }) {
  const { products, loading, loadError } = useProducts();

  return (
    <div className="space-y-5 text-[#362019]">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#ead8ca] bg-white p-5 sm:p-6">
        <h1 className="font-serif text-3xl sm:text-4xl">
          {catalog ? "Edit products" : "Admin dashboard"}
        </h1>

        <Link to="/admin/products/new" className={primaryLink}>
          <span aria-hidden="true" className="mr-2 text-lg leading-none">+</span>
          Add product
        </Link>
      </header>

      {loading && (
        <p role="status" className="rounded-2xl bg-white p-5">
          Loading products…
        </p>
      )}

      {loadError && (
        <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-800">
          {loadError}
        </p>
      )}

      {!loading && !loadError && (
        catalog ? <ProductCatalog products={products} /> : <Overview products={products} />
      )}
    </div>
  );
}