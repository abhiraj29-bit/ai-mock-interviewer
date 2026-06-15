import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { registerUser } from "../services/authService";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const data = await registerUser(form);
      login({ token: data.token, user: data.user });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <Layout>
      <div className="flex min-h-[80vh] items-center justify-center">
        <div className="w-full">
          <AuthForm
            title="Create your account"
            subtitle="Start mock interviews for MERN, DSA, Java Backend, and HR roles."
            form={form}
            onChange={handleChange}
            onSubmit={handleSubmit}
            buttonText="Register"
            footer={
              <>
                Already have an account?{" "}
                <Link to="/login" className="text-brand-100">
                  Login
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

export default RegisterPage;

