import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import useCustomerAuth from "../hooks/useCustomerAuth";

const CustomerRegister = () => {
  const navigate = useNavigate();
  const { register } = useCustomerAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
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

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...customerData } = formData;
      await register(customerData);
      navigate("/customer/profile", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-dark text-cream flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-dark-light border border-white/10 p-8">
        <div className="text-center mb-8">
          <UserPlus size={38} className="text-primary mx-auto mb-3" />
          <h1 className="text-3xl font-heading font-bold">Create Account</h1>
          <p className="text-muted mt-2">Join Royal Dine today</p>
        </div>

        {error && (
          <p className="bg-red-500/10 text-red-400 p-3 rounded-lg mb-5">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { name: "name", label: "Full Name", type: "text" },
            { name: "email", label: "Email Address", type: "email" },
            { name: "phone", label: "Phone Number", type: "tel" },
            { name: "password", label: "Password", type: "password" },
            {
              name: "confirmPassword",
              label: "Confirm Password",
              type: "password",
            },
          ].map((field) => (
            <div key={field.name}>
              <label className="block mb-2">{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required={field.name !== "phone"}
                autoComplete={
                  field.name === "password"
                    ? "new-password"
                    : field.name === "confirmPassword"
                      ? "new-password"
                      : field.name
                }
                className="w-full rounded-lg bg-dark border border-white/10 p-3 outline-none focus:border-primary"
                placeholder={`Enter ${field.label.toLowerCase()}`}
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="text-center text-muted mt-6">
          Already have an account?{" "}
          <Link to="/customer/login" className="text-primary hover:underline">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
};

export default CustomerRegister;
