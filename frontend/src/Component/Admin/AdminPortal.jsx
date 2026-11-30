import { Navigate, Route, Routes } from "react-router-dom";
import AdminPage from "./AdminPage.jsx";
import RequireAdmin from "../RequireAdmin.jsx";

const AdminPortal = () => {
  return (
    <RequireAdmin>
      <Routes>
        <Route index element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </RequireAdmin>
  );
};

export default AdminPortal;