import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./Component/Home";
import Products from "./Component/Pages/Products";
import Navbar from "./Component/NavBar";
import LoginPage from "./Component/LoginPage";
import AdminPortal from "./Component/Admin/AdminPortal";
import UsersPortal from "./Component/Users/UsersPortal";
import UserSignupPage from "./Component/UserSignupPage";
import RequireAdmin from "./Component/RequireAdmin.jsx";
import CartPage from "./Component/Pages/CartPage.jsx";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<UserSignupPage />} />
        <Route path="/cart" element={<CartPage />} />

        <Route
          path="/admin/*"
          element={
            <RequireAdmin>
              <AdminPortal />
            </RequireAdmin>
          }
        />
        <Route path="/user/*" element={<UsersPortal />} />

        <Route
          path="*"
          element={
            <main className="mx-auto max-w-4xl px-5 py-12">
              <h1 className="font-serif text-3xl font-bold">Page not found</h1>
              <Link
                to="/"
                className="mt-4 inline-block text-[#842849] underline"
              >
                Back to home
              </Link>
            </main>
          }
        />
      </Routes>
    </>
  );
};

export default App;
