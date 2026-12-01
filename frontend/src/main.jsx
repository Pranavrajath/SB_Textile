import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify/unstyled";
import App from "./App.jsx";
import ProductsContext from "./Context/ProductsContext.jsx";
import "./index.css";
import { AuthProvider } from "./Context/AuthContext.jsx";
import { CartProvider } from "./Context/CartContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ProductsContext>
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </ProductsContext>
    <ToastContainer autoClose={1500} />
  </BrowserRouter>,
);
