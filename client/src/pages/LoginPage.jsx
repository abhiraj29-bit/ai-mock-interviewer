import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/authService";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const data = await loginUser(form);
      login({ token: data.token, user: data.user });
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    }
  };

  return (
    <Layout>
      <div className="flex min-h-[80vh] items-center justify-center">
        <div className="w-full">
          <AuthForm
            title="Welcome back"
            subtitle="Practice smarter interviews with AI-generated questions and instant evaluation."
            form={form}
            onChange={handleChange}
            onSubmit={handleSubmit}
            buttonText="Login"
            footer={
              <>
                Don&apos;t have an account?{" "}
                <Link to="/register" className="text-brand-100">
                  Create one
                </Link>
              </>
            }
          />
          {error ? <p className="mt-4 text-center text-sm text-rose-300">{error}</p> : null}
        </div>
      </div>
    </Layout>
  );
};

export default LoginPage;

