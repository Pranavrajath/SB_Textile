import React from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../Context/ProductsContext.jsx";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

const Products = () => {
  const { products, loading, loadError } = useProducts();

  return (
    <main className="min-h-screen bg-[#fff8ec] text-[#362019]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#842849]">
              Sri Basaveshwara Textiles
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl">Products</h1>
          </div>

          <Link
            to="/"
            className="rounded-full border border-[#842849] px-5 py-2.5 font-semibold text-[#842849] hover:bg-[#f8ded8]"
          >
            Back to home
          </Link>
        </header>

        {loading ? (
          <p role="status">Loading products…</p>
        ) : loadError ? (
          <p role="alert" className="text-red-700">{loadError}</p>
        ) : products.length === 0 ? (
          <p>No products are available yet.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <article
                key={product._id}
                className="overflow-hidden rounded-2xl border border-[#e4cbbb] bg-white"
              >
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.hidden = true;
                    }}
                    className="aspect-[4/5] w-full bg-[#f8ded8] object-cover"
                  />
                ) : null}

                <div className="p-5">
                  <p className="text-sm font-semibold text-[#842849]">
                    {product.category}
                  </p>
                  <h2 className="mt-1 font-serif text-xl">{product.name}</h2>

                  {product.rating != null && (
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                      <span className="rounded-md bg-green-800 px-2 py-1 font-semibold text-white">
                        {product.rating.toFixed(1)} <span aria-hidden="true">★</span>
                        <span className="sr-only"> out of 5 stars</span>
                      </span>
                      {product.ratingCount != null && (
                        <span className="text-[#674539]">
                          {product.ratingCount.toLocaleString("en-IN")} ratings
                        </span>
                      )}
                    </div>
                  )}

                  <p className="mt-3 text-xl font-bold">
                    {priceFormatter.format(product.price)}
                    <span className="ml-1 text-sm font-normal text-[#674539]">
                      per {product.unit === "meter" ? "metre" : product.unit}
                    </span>
                  </p>

                  {product.sizes?.length > 0 && (
                    <p className="mt-3 text-sm text-[#674539]">
                      <span className="font-semibold">Sizes</span>{" "}
                      {product.sizes.join(", ")}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Products;