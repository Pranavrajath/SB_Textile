import { useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../../Context/ProductsContext.jsx";
import ProductCartControls from "../ProductCartControls.jsx";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const numberFormatter = new Intl.NumberFormat("en-IN");
const sizeOrder = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];

const inputClass =
  "min-h-11 w-full min-w-0 rounded-xl border border-[#dfc3b1] bg-white px-3 py-2 text-base sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842849]";

function getSizes(product) {
  return Array.isArray(product.sizes) ? product.sizes : [];
}

function ProductImage({ src, name }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-[#f8ded8]">
      {src && !failed ? (
        <img
          src={src}
          alt={name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
        />
      ) : (
        <div className="grid h-full place-items-center px-4 text-center text-sm text-[#674539]">
          Photo unavailable
        </div>
      )}
    </div>
  );
}

function ProductCard({ product }) {
  const { name, category, price, unit, image, rating, ratingCount } = product;
  const sellingUnit = unit === "meter" ? "metre" : unit;
  const hasRating = Number.isFinite(rating) && ratingCount !== 0;

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e4cbbb] bg-white transition-shadow hover:shadow-lg">
      <div className="relative">
        <ProductImage key={image} src={image} name={name} />
        <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] [overflow-wrap:anywhere] rounded-full bg-[#fff8ec] px-3 py-1.5 text-xs font-semibold text-[#842849]">
          {category}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
        <h2 className="font-serif text-lg leading-snug sm:text-xl [overflow-wrap:anywhere]">
          {name}
        </h2>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          {hasRating ? (
            <>
              <span className="rounded-md bg-[#286349] px-2 py-1 font-semibold text-white">
                {rating.toFixed(1)} <span aria-hidden="true">★</span>
                <span className="sr-only"> out of 5 stars</span>
              </span>

              {Number.isFinite(ratingCount) && (
                <span className="text-[#674539]">
                  {numberFormatter.format(ratingCount)}{" "}
                  {ratingCount === 1 ? "rating" : "ratings"}
                </span>
              )}
            </>
          ) : (
            <span className="text-[#674539]">No ratings yet</span>
          )}
        </div>

        <p className="mt-3 text-lg font-bold [overflow-wrap:anywhere] sm:text-xl">
          {priceFormatter.format(price)}
          {sellingUnit && (
            <span className="ml-2 text-sm font-normal text-[#674539]">
              per {sellingUnit}
            </span>
          )}
        </p>

        <div className="mt-auto">
          <ProductCartControls product={product} />
        </div>
      </div>
    </article>
  );
}

const Products = () => {
  const { products, loading, loadError } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [size, setSize] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const categories = [
    ...new Set(products.map((product) => product.category)),
  ].sort((first, second) => first.localeCompare(second));

  const sizes = [...new Set(products.flatMap(getSizes))].sort(
    (first, second) => {
      const firstIndex = sizeOrder.indexOf(first);
      const secondIndex = sizeOrder.indexOf(second);

      if (firstIndex === -1 && secondIndex === -1) {
        return first.localeCompare(second);
      }
      if (firstIndex === -1) return 1;
      if (secondIndex === -1) return -1;
      return firstIndex - secondIndex;
    },
  );

  const query = search.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const searchableText = `${product.name} ${product.category}`.toLowerCase();

    return (
      searchableText.includes(query) &&
      (!category || product.category === category) &&
      (!size || getSizes(product).includes(size))
    );
  });

  // filter() creates a new array, so sorting leaves the shared catalog intact.
  if (sortBy === "price-low") {
    visibleProducts.sort((first, second) => first.price - second.price);
  } else if (sortBy === "price-high") {
    visibleProducts.sort((first, second) => second.price - first.price);
  } else if (sortBy === "rating") {
    const ratingScore = (product) =>
      Number.isFinite(product.rating) && product.ratingCount !== 0
        ? product.rating
        : -1;

    visibleProducts.sort(
      (first, second) => ratingScore(second) - ratingScore(first),
    );
  }

  const hasFilters = Boolean(search || category || size || sortBy !== "newest");

  function resetFilters() {
    setSearch("");
    setCategory("");
    setSize("");
    setSortBy("newest");
  }

  return (
    <main className="min-h-screen bg-[#fff8ec] text-[#362019]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-10">
        <header className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end rounded-3xl border border-[#e4cbbb] bg-[#f7deda] px-5 py-8 sm:px-9 sm:py-11">
          <div>
            <Link
              to="/"
              className="text-sm font-semibold text-[#842849] hover:underline"
            >
              Sri Basava Textiles
            </Link>
            <h1 className="mt-2 text-balance font-serif text-[clamp(2rem,8vw,3rem)] leading-tight sm:text-6xl">
              Shop the collection
            </h1>
          </div>

          <Link
            to="/"
            className="rounded-full border border-[#842849] px-4 py-2.5 text-sm font-semibold text-[#842849] hover:bg-white"
          >
            Back to home
          </Link>
        </header>

        {loading && (
          <p role="status" className="mt-8 text-[#674539]">
            Loading products…
          </p>
        )}

        {!loading && loadError && (
          <p
            role="alert"
            className="mt-8 rounded-xl bg-red-50 p-4 text-red-800"
          >
            {loadError}
          </p>
        )}

        {!loading && !loadError && products.length === 0 && (
          <p className="mt-8 text-[#674539]">No products are available yet.</p>
        )}

        {!loading && !loadError && products.length > 0 && (
          <>
            <section
              aria-label="Product filters"
              className="mt-6 grid grid-cols-1 gap-3 rounded-2xl min-[400px]:grid-cols-2 border border-[#e4cbbb] bg-white p-4 sm:p-5 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]"
            >
              <label className="block min-w-0 min-[400px]:col-span-2 lg:col-span-1">
                <span className="mb-1.5 block text-sm font-semibold">
                  Search
                </span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search sarees, tops, kurtas…"
                  className={inputClass}
                />
              </label>

              <label className="block min-w-0">
                <span className="mb-1.5 block text-sm font-semibold">
                  Category
                </span>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className={inputClass}
                >
                  <option value="">All categories</option>
                  {categories.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block min-w-0">
                <span className="mb-1.5 block text-sm font-semibold">Size</span>
                <select
                  value={size}
                  onChange={(event) => setSize(event.target.value)}
                  className={inputClass}
                >
                  <option value="">All sizes</option>
                  {sizes.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block min-w-0 min-[400px]:col-span-2 lg:col-span-1">
                <span className="mb-1.5 block text-sm font-semibold">
                  Sort by
                </span>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className={inputClass}
                >
                  <option value="newest">Newest first</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="rating">Highest rated</option>
                </select>
              </label>
            </section>

            <div className="my-5 flex min-h-9 flex-wrap items-center justify-between gap-3">
              <p role="status" className="text-sm text-[#674539]">
                Showing {numberFormatter.format(visibleProducts.length)} of{" "}
                {numberFormatter.format(products.length)} products
              </p>

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-full border border-[#e4cbbb] px-4 py-2 text-sm font-semibold text-[#842849] hover:bg-[#f8ded8]"
                >
                  Reset filters
                </button>
              )}
            </div>

            {visibleProducts.length === 0 ? (
              <p className="rounded-2xl border border-[#e4cbbb] bg-white p-8 text-center">
                No products match your search and filters.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                {visibleProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
};

export default Products;
