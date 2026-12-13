import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  LogOut,
  ShoppingBag,
  Clock,
  CheckCircle2,
  UtensilsCrossed,
  ArrowRight,
  AlertCircle,
  Pencil,
  Save,
  X,
  Phone,
  Mail,
  CheckCircle,
} from "lucide-react";

import useCustomerAuth from "../hooks/useCustomerAuth";
import customerApi from "../services/customerApi";
import { getMyOrders } from "../services/customerOrderService";
import ChangePasswordForm from "../components/ChangePasswordForm";

const CustomerProfile = () => {
  const navigate = useNavigate();
  const { customer, logout, updateCustomer } = useCustomerAuth();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load customer information
  useEffect(() => {
    if (customer) {
      const customerData = {
        name: customer.name || "",
        email: customer.email || "",
        phone: customer.phone || "",
      };

      setProfile(customerData);
      setFormData({
        name: customerData.name,
        phone: customerData.phone,
      });
    }
  }, [customer]);

  // Fetch customer orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await getMyOrders();
        setOrders(response.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load order statistics.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Enable editing
  const handleEdit = () => {
    setFormData({
      name: profile.name,
      phone: profile.phone,
    });

    setError("");
    setSuccess("");
    setEditing(true);
  };

  // Cancel editing
  const handleCancel = () => {
    setFormData({
      name: profile.name,
      phone: profile.phone,
    });

    setEditing(false);
    setError("");
  };

  // Save profile changes
  const handleSave = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (formData.name.trim().length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    if (
      formData.phone.trim() &&
      !/^[+0-9\s()-]{7,20}$/.test(formData.phone.trim())
    ) {
      setError("Please enter a valid phone number.");
      return;
    }

    try {
      setSaving(true);

      const response = await customerApi.patch("/customers/me", {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
      });

      const updatedCustomer = response.data.customer;

      // Update authentication context and localStorage
      updateCustomer(updatedCustomer);

      // Update profile page
      setProfile({
        name: updatedCustomer.name,
        email: updatedCustomer.email,
        phone: updatedCustomer.phone || "",
      });

      setFormData({
        name: updatedCustomer.name,
        phone: updatedCustomer.phone || "",
      });

      setEditing(false);
      setSuccess("Your profile has been updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update your profile. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  // Logout
  const handleLogout = () => {
    logout();
    navigate("/customer/login", { replace: true });
  };

  // Order statistics
  const totalOrders = orders.length;

  const pendingOrders = orders.filter((order) =>
    ["Pending", "Confirmed", "Preparing", "Ready"].includes(order.orderStatus),
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.orderStatus === "Delivered",
  ).length;

  const stats = [
    {
      title: "Total Orders",
      value: loading ? "..." : totalOrders,
      icon: ShoppingBag,
      color: "text-primary",
    },
    {
      title: "Active Orders",
      value: loading ? "..." : pendingOrders,
      icon: Clock,
      color: "text-yellow-400",
    },
    {
      title: "Delivered",
      value: loading ? "..." : deliveredOrders,
      icon: CheckCircle2,
      color: "text-green-400",
    },
  ];

  return (
    <main className="min-h-screen bg-dark text-cream px-4 py-16">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Profile Header */}
        <section className="bg-dark-light border border-white/10 rounded-2xl p-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-5">
              <div className="bg-primary/10 rounded-full p-5">
                <UserRound size={38} className="text-primary" />
              </div>

              <div>
                <h1 className="text-3xl font-heading font-bold">My Profile</h1>

                <p className="text-muted mt-2">
                  Welcome back, {profile.name || "Customer"}!
                </p>

                <p className="text-sm text-primary mt-1">
                  Royal Dine Customer Account
                </p>
              </div>
            </div>

            {!editing && (
              <button
                type="button"
                onClick={handleEdit}
                className="btn-primary flex items-center gap-2"
              >
                <Pencil size={17} />
                Edit Profile
              </button>
            )}
          </div>

          {/* Success Message */}
          {success && (
            <div className="mt-6 rounded-lg border border-green-500/20 bg-green-500/10 p-4 text-green-400 flex items-center gap-2">
              <CheckCircle size={19} />
              {success}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-red-400 flex items-center gap-2">
              <AlertCircle size={19} />
              {error}
            </div>
          )}

          {/* Edit Form */}
          {editing ? (
            <form
              onSubmit={handleSave}
              className="mt-10 space-y-6 border-t border-white/10 pt-8"
            >
              <div>
                <label className="block text-sm text-muted mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    maxLength={80}
                    required
                    className="w-full rounded-lg border border-white/10 bg-dark px-12 py-3 text-cream outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-muted mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                  />

                  <input
                    type="email"
                    value={profile.email}
                    disabled
                    className="w-full rounded-lg border border-white/10 bg-dark/60 px-12 py-3 text-muted cursor-not-allowed"
                  />
                </div>

                <p className="text-xs text-muted mt-2">
                  Email address cannot be changed here.
                </p>
              </div>

              <div>
                <label className="block text-sm text-muted mb-2">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    maxLength={20}
                    className="w-full rounded-lg border border-white/10 bg-dark px-12 py-3 text-cream outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary flex items-center gap-2 disabled:opacity-50"
                >
                  <Save size={18} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="btn-outline flex items-center gap-2"
                >
                  <X size={18} />
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            /* Profile Information */
            <div className="grid gap-6 sm:grid-cols-2 mt-10 border-t border-white/10 pt-8">
              <div>
                <p className="text-muted text-sm">Full Name</p>
                <p className="text-lg mt-1">
                  {profile.name || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-muted text-sm">Email Address</p>
                <p className="text-lg mt-1 break-all">
                  {profile.email || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-muted text-sm">Phone Number</p>
                <p className="text-lg mt-1">
                  {profile.phone || "Not provided"}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Order Statistics */}
        <section>
          <h2 className="text-2xl font-heading font-bold mb-5">
            Order Overview
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="bg-dark-light border border-white/10 rounded-xl p-6"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-muted text-sm">{stat.title}</p>

                      <h3 className="text-3xl font-bold mt-3">{stat.value}</h3>
                    </div>

                    <div className="bg-primary/10 p-4 rounded-xl">
                      <Icon size={27} className={stat.color} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Account Actions */}
        <section className="bg-dark-light border border-white/10 rounded-2xl p-8">
          <h2 className="text-2xl font-heading font-bold mb-6">
            Account Actions
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              to="/customer/orders"
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 p-5 hover:border-primary transition"
            >
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-primary" size={25} />

                <div>
                  <h3 className="font-semibold">My Orders</h3>
                  <p className="text-sm text-muted">
                    View and track your orders
                  </p>
                </div>
              </div>

              <ArrowRight size={20} className="text-primary" />
            </Link>

            <Link
              to="/menu"
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 p-5 hover:border-primary transition"
            >
              <div className="flex items-center gap-3">
                <UtensilsCrossed className="text-primary" size={25} />

                <div>
                  <h3 className="font-semibold">Browse Menu</h3>
                  <p className="text-sm text-muted">Discover delicious food</p>
                </div>
              </div>

              <ArrowRight size={20} className="text-primary" />
            </Link>
          </div>
          <ChangePasswordForm />
          <button
            type="button"
            onClick={handleLogout}
            className="btn-outline flex items-center justify-center gap-2 mt-8 w-full sm:w-auto"
          >
            <LogOut size={18} />
            Logout
          </button>
        </section>
      </div>
    </main>
  );
};

export default CustomerProfile;
