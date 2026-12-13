import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import useCustomerAuth from "../hooks/useCustomerAuth";

const CustomerLogin = () => {
  const navigate = useNavigate();
  const { login } = useCustomerAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(formData.email, formData.password);
      navigate("/customer/profile", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to log in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-dark text-cream flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-dark-light border border-white/10 p-8">
        <div className="text-center mb-8">
          <LogIn size={38} className="text-primary mx-auto mb-3" />
          <h1 className="text-3xl font-heading font-bold">Welcome Back</h1>
          <p className="text-muted mt-2">Sign in to your Royal Dine account</p>
        </div>

        {error && (
          <p className="bg-red-500/10 text-red-400 p-3 rounded-lg mb-5">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
              className="w-full rounded-lg bg-dark border border-white/10 p-3 outline-none focus:border-primary"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              className="w-full rounded-lg bg-dark border border-white/10 p-3 outline-none focus:border-primary"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-muted mt-6">
          Don't have an account?{" "}
          <Link
            to="/customer/register"
            className="text-primary hover:underline"
          >
            Register
          </Link>
        </p>

        <Link
          to="/"
          className="block text-center text-muted mt-4 hover:text-primary"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export default CustomerLogin;
