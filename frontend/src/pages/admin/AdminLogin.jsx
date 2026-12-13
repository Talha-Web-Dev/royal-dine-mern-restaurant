import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { LockKeyhole, Mail } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/admin/orders" replace />;
  }

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      await login(formData.email, formData.password);

      navigate("/admin/orders", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your credentials.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-[85vh] items-center justify-center bg-dark px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-dark-light p-8 shadow-xl">
        <div className="mb-8 text-center">
          <LockKeyhole size={48} className="mx-auto mb-4 text-primary" />

          <h1 className="font-heading text-3xl text-white">Admin Login</h1>

          <p className="mt-2 text-sm text-muted">
            Sign in to manage Royal Dine.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-white">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-dark px-4">
              <Mail size={18} className="text-primary" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@example.com"
                required
                className="w-full bg-transparent py-3 text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-white">Password</label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-dark px-4">
              <LockKeyhole size={18} className="text-primary" />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full bg-transparent py-3 text-white outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Login to Dashboard"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-muted">
          Authorized administrators only.
        </p>
      </div>
    </section>
  );
};

export default AdminLogin;
