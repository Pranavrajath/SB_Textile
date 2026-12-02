import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AdminAsideBar from "./AdminAsideBar.jsx";
import AdminLoginPage from "./AdminLoginPage.jsx";
import AdminPage from "./AdminPage.jsx";
import AdminProductForm from "./AdminProductForm.jsx";

function SwitchAccount() {
  const [submitting, setSubmitting] = useState(false);

  return (
    <section
      aria-labelledby="switch-account-heading"
      className="w-full min-w-0 max-w-lg rounded-2xl border border-[#e4cbbb] bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6"
    >
      <h1
        id="switch-account-heading"
        className="font-serif text-2xl font-bold leading-tight sm:text-3xl"
      >
        Switch admin account
      </h1>

      <p className="mt-2 text-sm leading-6 text-[#674539]">
        Sign in with the admin account you want to use.
      </p>

      <div className="min-w-0 max-sm:[&_input]:text-base">
        <AdminLoginPage
          submitting={submitting}
          setSubmitting={setSubmitting}
        />
      </div>
    </section>
  );
}

export default function AdminPortal() {
  return (
    <div className="min-h-screen bg-[#fff8ec] px-3 py-4 text-[#362019] sm:px-6 sm:py-6 lg:px-8 lg:py-10">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] items-start gap-4 sm:gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <AdminAsideBar />

        <main className="w-full min-w-0">
          <Routes>
            <Route index element={<AdminPage />} />
            <Route path="products" element={<AdminPage catalog />} />
            <Route
              path="products/new"
              element={<AdminProductForm key="new" />}
            />
            <Route
              path="products/:id"
              element={<AdminProductForm key="edit" />}
            />
            <Route path="account" element={<SwitchAccount />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}