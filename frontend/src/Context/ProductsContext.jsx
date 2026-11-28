import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const ProductDataContext = createContext(null);

const apiUrl = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";
const productsUrl = `${apiUrl.replace(/\/+$/, "")}/api/products`;

async function fetchProducts() {
  const response = await fetch(productsUrl);

  if (!response.ok) {
    throw new Error("Could not load products.");
  }

  return response.json();
}

const ProductsContext = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const initialRequest = useRef(null);

  useEffect(() => {
    let active = true;

    // Reuse the initial request when Strict Mode reruns the effect.
    initialRequest.current ??= fetchProducts();

    initialRequest.current
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function addProduct(product) {
    const response = await fetch(productsUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => null);
      throw new Error(error?.message || "Could not save the product.");
    }

    const savedProduct = await response.json();
    setProducts((current) => [savedProduct, ...current]);

    return savedProduct;
  }

  return (
    <ProductDataContext.Provider
      value={{ products, loading, loadError, addProduct }}
    >
      {children}
    </ProductDataContext.Provider>
  );
};

export function useProducts() {
  const context = useContext(ProductDataContext);

  if (!context) {
    throw new Error("useProducts must be used inside ProductsProvider.");
  }

  return context;
}

export { ProductsContext as ProductsProvider };
export default ProductsContext;