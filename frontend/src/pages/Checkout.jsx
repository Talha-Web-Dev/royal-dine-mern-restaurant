import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "../hooks/useCart";
import { createOrder } from "../services/orderService";

const Checkout = () => {
  const navigate = useNavigate();

  const { cartItems, cartTotal, clearCart } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    deliveryAddress: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const orderData = {
        customer: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
        },
        deliveryAddress: formData.deliveryAddress,
        notes: formData.notes,
        items: cartItems.map((item) => ({
          foodId: item.id,
          quantity: item.quantity,
        })),
      };

      const response = await createOrder(orderData);

      // Clear the cart only after the backend successfully creates the order.
      clearCart();

      navigate("/order-confirmation", {
        state: { order: response.data },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to place your order. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <section className="min-h-[65vh] bg-dark px-4 py-16 text-center">
        <ShoppingBag size={50} className="mx-auto mb-4 text-primary" />
        <h1 className="mb-3 font-heading text-3xl text-white">
          Your cart is empty
        </h1>
        <Link to="/menu" className="btn-primary inline-block">
          Explore Menu
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-dark px-4 py-16">
      <div className="container-custom">
        <Link
          to="/cart"
          className="mb-8 inline-flex items-center gap-2 text-primary hover:underline"
        >
          <ArrowLeft size={18} />
          Back to Cart
        </Link>

        <h1 className="mb-3 font-heading text-3xl text-white md:text-4xl">
          Checkout
        </h1>

        <p className="mb-10 text-muted">
          Enter your details to complete your order.
        </p>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-white/10 bg-dark-light p-6"
          >
            <h2 className="mb-5 font-heading text-2xl text-white">
              Delivery Information
            </h2>

            {error && (
              <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                {error}
              </p>
            )}

            <div>
              <label className="mb-2 block text-sm text-white">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full rounded-lg border border-white/10 bg-dark px-4 py-3 text-white outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-white/10 bg-dark px-4 py-3 text-white outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="03001234567"
                required
                className="w-full rounded-lg border border-white/10 bg-dark px-4 py-3 text-white outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white">
                Delivery Address
              </label>
              <textarea
                name="deliveryAddress"
                value={formData.deliveryAddress}
                onChange={handleChange}
                placeholder="Enter your complete delivery address"
                rows="4"
                required
                className="w-full rounded-lg border border-white/10 bg-dark px-4 py-3 text-white outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white">
                Additional Notes (Optional)
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Any special instructions?"
                rows="3"
                className="w-full rounded-lg border border-white/10 bg-dark px-4 py-3 text-white outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white">
                Payment Method
              </label>
              <div className="rounded-lg border border-primary/40 bg-dark p-4 text-white">
                Cash on Delivery
                <p className="mt-1 text-sm text-muted">
                  Pay when your order arrives.
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </form>

          <aside className="h-fit rounded-xl border border-white/10 bg-dark-light p-6">
            <h2 className="mb-5 font-heading text-2xl text-white">
              Order Summary
            </h2>

            <div className="mb-5 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="text-white">{item.name}</p>
                    <p className="text-muted">Quantity: {item.quantity}</p>
                  </div>

                  <p className="whitespace-nowrap text-primary">
                    Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-between border-t border-white/10 py-4 text-muted">
              <span>Subtotal</span>
              <span>Rs. {cartTotal.toLocaleString("en-PK")}</span>
            </div>

            <div className="flex justify-between border-t border-white/10 pt-4 font-bold text-white">
              <span>Estimated Total</span>
              <span className="text-primary">
                Rs. {cartTotal.toLocaleString("en-PK")}
              </span>
            </div>

            <p className="mt-4 text-xs text-muted">
              Final prices are calculated and verified by our server.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
