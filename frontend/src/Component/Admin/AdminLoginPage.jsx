import { LoginForm } from "../Users/UserLoginPage.jsx";

const AdminLoginPage = ({ submitting, setSubmitting }) => {
  return (
    <LoginForm
      role="admin"
      redirectTo="/admin"
      buttonLabel="Log in as admin"
      submitting={submitting}
      setSubmitting={setSubmitting}
    />
  );
};

export default AdminLoginPage;