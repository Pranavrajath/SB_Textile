import { sessionRequest } from "../sessionRequest.js";
import { apiUrl } from "../apiUrl.js";
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const ProductDataContext = createContext(null);

const productsPath = "/api/products";

async function fetchProducts() {
  const response = await fetch(`${apiUrl}${productsPath}`);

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

  async function saveProduct(product, id) {
    const path = id
      ? `${productsPath}/${encodeURIComponent(id)}`
      : productsPath;
    const response = await sessionRequest(path, {
      method: id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });

    if (response.status === 401) {
      throw new Error("Your session expired. Log in again to save products.");
    }

    if (!response.ok) {
      const error = await response.json().catch(() => null);
      throw new Error(error?.message || "Could not save the product.");
    }

    const savedProduct = await response.json();
    setProducts((current) =>
      id
        ? current.map((product) =>
            product._id === id ? savedProduct : product,
          )
        : [savedProduct, ...current],
    );

    return savedProduct;
  }

  return (
    <ProductDataContext.Provider
      value={{ products, loading, loadError, saveProduct }}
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
