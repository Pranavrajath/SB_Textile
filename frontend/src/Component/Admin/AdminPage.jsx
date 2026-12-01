import { Link } from "react-router-dom";
import { useProducts } from "../../Context/ProductsContext.jsx";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export default function AdminPage({ catalog = false }) {
  const { products, loading, loadError } = useProducts();
  const categoryCount = new Set(
    products.map((product) => product.category.trim().toLowerCase()),
  ).size;

  if (loading) return <p role="status">Loading products…</p>;
  if (loadError) return <p role="alert" className="text-red-700">{loadError}</p>;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-4xl">{catalog ? "Edit products" : "Admin dashboard"}</h1>
        <Link to="/admin/products/new" className="rounded-full bg-[#842849] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#651a36]">
          Add product
        </Link>
      </header>

      {!catalog && (
        <dl className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-[#ffe4a7] p-5">
            <dt>Total products</dt>
            <dd className="mt-2 text-3xl font-bold">{products.length}</dd>
          </div>
          <div className="rounded-2xl bg-[#f8ded8] p-5">
            <dt>Total categories</dt>
            <dd className="mt-2 text-3xl font-bold">{categoryCount}</dd>
          </div>
          <div className="rounded-2xl bg-[#eedcec] p-5">
            <dt>Latest product added</dt>
            <dd className="mt-2 break-words text-xl font-bold">{products[0]?.name ?? "No products yet"}</dd>
          </div>
        </dl>
      )}

      {catalog && (
        <section className="overflow-x-auto rounded-2xl border border-[#e4cbbb] bg-white">
          {products.length === 0 ? (
            <p className="p-5">No products yet.</p>
          ) : (
            <table aria-label="Product catalog" className="w-full text-left text-sm">
              <thead className="bg-[#fff0df]">
                <tr>
                  <th scope="col" className="p-4">Product</th>
                  <th scope="col" className="p-4">Category</th>
                  <th scope="col" className="p-4">Price</th>
                  <th scope="col" className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1dfd3]">
                {products.map((product) => (
                  <tr key={product._id}>
                    <td className="p-4 font-medium">{product.name}</td>
                    <td className="p-4">{product.category}</td>
                    <td className="whitespace-nowrap p-4">{priceFormatter.format(product.price)}</td>
                    <td className="p-4">
                      <Link to={`/admin/products/${product._id}`} aria-label={`Edit ${product.name}`} className="font-semibold text-[#842849] underline">
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}
    </div>
  );
}
