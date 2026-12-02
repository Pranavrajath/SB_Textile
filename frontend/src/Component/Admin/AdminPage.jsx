import { useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../../Context/ProductsContext.jsx";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

const linkBase =
  "inline-flex min-h-11 items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]";

const primaryLink = `${linkBase} bg-[#842849] text-white hover:bg-[#651a36]`;
const secondaryLink = `${linkBase} border border-[#e5c8d3] text-[#842849] hover:bg-[#faeef3]`;

const catalogColumns =
  "md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,0.9fr)_auto]";

function Overview({ products }) {
  const categories = new Set(
    products
      .map(({ category }) => category?.trim().toLowerCase())
      .filter(Boolean),
  );
  const latest = products[0];

  return (
    <>
      <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
        <div className="min-w-0 rounded-2xl border border-[#efd7a0] bg-[#fff1cd] p-3 sm:p-5">
          <dt className="text-sm font-semibold text-[#684530]">
            Total products
          </dt>
          <dd className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {products.length}
          </dd>
        </div>

        <div className="min-w-0 rounded-2xl border border-[#ebccca] bg-[#fae7e3] p-3 sm:p-5">
          <dt className="text-sm font-semibold text-[#684530]">Categories</dt>
          <dd className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {categories.size}
          </dd>
        </div>

        <div className="col-span-2 min-w-0 rounded-2xl border border-[#e7cddd] bg-[#f6e8ef] p-4 sm:p-5 xl:col-span-1">
          <dt className="text-sm font-semibold text-[#684530]">
            Latest product added
          </dt>
          <dd className="mt-2 font-serif text-xl [overflow-wrap:anywhere] sm:text-2xl">
            {latest?.name ?? "No products yet"}
          </dd>
          {latest && (
            <dd className="mt-1 text-sm text-[#684530] [overflow-wrap:anywhere]">
              {priceFormatter.format(latest.price)}
            </dd>
          )}
        </div>
      </dl>

      <section className="flex flex-col gap-3 rounded-2xl border border-[#ead8ca] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <h2 className="font-serif text-xl">Product catalog</h2>

        <Link
          to="/admin/products"
          className={`${secondaryLink} w-full sm:w-auto`}
        >
          Edit products
        </Link>
      </section>
    </>
  );
}

function ProductCatalog({ products }) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();

  const filtered = products.filter(({ name, category }) =>
    [name, category].some((value) => value?.toLowerCase().includes(search)),
  );

  if (products.length === 0) {
    return (
      <p className="rounded-2xl border border-[#ead8ca] bg-white p-4 text-sm text-[#684530] sm:p-5">
        No products yet. Use Add product to create your first one.
      </p>
    );
  }

  return (
    <section
      aria-label="Product catalog"
      className="min-w-0 rounded-2xl border border-[#ead8ca] bg-white"
    >
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
        <label className="block w-full min-w-0 sm:max-w-sm">
          <span className="text-sm font-semibold">Search products</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Product name or category"
            className="mt-2 block min-h-11 w-full rounded-xl border border-[#d9bfae] bg-[#fffcf8] px-3 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]"
          />
        </label>

        <p role="status" className="text-sm text-[#684530] sm:pb-3">
          {filtered.length} of {products.length} products
        </p>
      </div>

      {filtered.length === 0 ? (
        <p className="border-t border-[#f1dfd3] p-4 text-sm text-[#684530] sm:p-5">
          No products match your search.
        </p>
      ) : (
        <>
          <div
            aria-hidden="true"
            className={`hidden gap-3 bg-[#fff1e3] px-5 py-3 text-sm font-semibold text-[#684530] md:grid ${catalogColumns}`}
          >
            <span>Product</span>
            <span>Category</span>
            <span className="text-right">Price</span>
            <span className="min-w-16 text-center">Action</span>
          </div>

          <ul
            aria-label="Products available to edit"
            className="grid gap-3 border-t border-[#f1dfd3] p-3 md:gap-0 md:divide-y md:divide-[#f1dfd3] md:border-t-0 md:p-0"
          >
            {filtered.map((product) => (
              <li
                key={product._id}
                className={`grid min-w-0 gap-3 rounded-xl border border-[#f1dfd3] bg-[#fffcf8] p-3 text-sm md:items-center md:rounded-none md:border-0 md:bg-transparent md:px-5 md:py-3 md:hover:bg-[#fffbf6] ${catalogColumns}`}
              >
                <h2 className="min-w-0 font-semibold [overflow-wrap:anywhere]">
                  {product.name}
                </h2>

                <p className="min-w-0 text-[#684530] [overflow-wrap:anywhere]">
                  <span className="sr-only">Category: </span>
                  {product.category}
                </p>

                <p className="min-w-0 font-medium tabular-nums [overflow-wrap:anywhere] md:text-right">
                  <span className="sr-only">Price: </span>
                  {priceFormatter.format(product.price)}
                </p>

                <Link
                  to={`/admin/products/${product._id}`}
                  aria-label={`Edit ${product.name}`}
                  className={`${secondaryLink} w-full md:w-auto md:min-w-16`}
                >
                  Edit
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export default function AdminPage({ catalog = false }) {
  const { products, loading, loadError } = useProducts();

  return (
    <div className="min-w-0 space-y-4 text-[#362019] sm:space-y-5">
      <header className="flex flex-col gap-3 rounded-2xl border border-[#ead8ca] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-6">
        <h1 className="min-w-0 font-serif text-2xl leading-tight [overflow-wrap:anywhere] sm:text-3xl xl:text-4xl">
          {catalog ? "Edit products" : "Admin dashboard"}
        </h1>

        <Link
          to="/admin/products/new"
          className={`${primaryLink} w-full sm:w-auto sm:shrink-0`}
        >
          <span aria-hidden="true" className="mr-2 text-lg leading-none">
            +
          </span>
          Add product
        </Link>
      </header>

      {loading && (
        <p role="status" className="rounded-2xl bg-white p-4 sm:p-5">
          Loading products…
        </p>
      )}

      {loadError && (
        <p
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800 [overflow-wrap:anywhere] sm:p-5"
        >
          {loadError}
        </p>
      )}

      {!loading &&
        !loadError &&
        (catalog ? (
          <ProductCatalog products={products} />
        ) : (
          <Overview products={products} />
        ))}
    </div>
  );
}