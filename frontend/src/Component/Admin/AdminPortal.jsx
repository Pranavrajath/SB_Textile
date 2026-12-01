import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AdminAsideBar from "./AdminAsideBar.jsx";
import AdminLoginPage from "./AdminLoginPage.jsx";
import AdminPage from "./AdminPage.jsx";
import AdminProductForm from "./AdminProductForm.jsx";

function SwitchAccount() {
  const [submitting, setSubmitting] = useState(false);

  return (
    <section className="max-w-lg rounded-2xl border border-[#e4cbbb] bg-white p-6">
      <h1 className="font-serif text-3xl">Switch admin account</h1>
      <p className="mt-2 text-sm text-[#674539]">
        Sign in with the admin account you want to use.
      </p>
      <AdminLoginPage submitting={submitting} setSubmitting={setSubmitting} />
    </section>
  );
}

export default function AdminPortal() {
  return (
    <div className="min-h-screen bg-[#fff8ec] px-4 py-6 text-[#362019] sm:px-8 lg:py-10">
      <div className="mx-auto grid max-w-7xl items-start gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <AdminAsideBar />
        <main className="min-w-0">
          <Routes>
            <Route index element={<AdminPage />} />
            <Route path="products" element={<AdminPage catalog />} />
            <Route path="products/new" element={<AdminProductForm key="new" />} />
            <Route path="products/:id" element={<AdminProductForm key="edit" />} />
            <Route path="account" element={<SwitchAccount />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
