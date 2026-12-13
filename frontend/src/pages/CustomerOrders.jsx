import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Clock,
  ArrowRight,
  Eye,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { getMyOrders } from "../services/customerOrderService";

const CustomerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMyOrders();
      setOrders(response.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusStyle = (status) => {
    const styles = {
      Pending: "bg-yellow-500/10 text-yellow-400",
      Confirmed: "bg-blue-500/10 text-blue-400",
      Preparing: "bg-orange-500/10 text-orange-400",
      Ready: "bg-purple-500/10 text-purple-400",
      Delivered: "bg-green-500/10 text-green-400",
      Cancelled: "bg-red-500/10 text-red-400",
    };

    return styles[status] || "bg-white/10 text-white";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark text-cream flex items-center justify-center">
        Loading your orders...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-dark text-cream px-4 py-16">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold mb-2">My Orders</h1>

            <p className="text-muted">
              View your Royal Dine order history and track deliveries.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchOrders}
            disabled={loading}
            className="inline-flex items-center gap-2 border border-primary text-primary px-4 py-3 rounded-lg hover:bg-primary hover:text-dark disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-2 bg-red-500/10 text-red-400 p-4 rounded-lg mb-6">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Empty State */}
        {!error && orders.length === 0 && (
          <div className="bg-dark-light rounded-xl p-10 text-center">
            <Package size={48} className="text-primary mx-auto mb-4" />

            <h2 className="text-xl font-semibold">No orders yet</h2>

            <p className="text-muted my-3">
              Your orders will appear here after checkout.
            </p>

            <Link to="/menu" className="btn-primary inline-block mt-3">
              Explore Menu
            </Link>
          </div>
        )}

        {/* Orders List */}
        {!error && orders.length > 0 && (
          <div className="space-y-5">
            {orders.map((order) => (
              <article
                key={order._id}
                className="bg-dark-light border border-white/10 rounded-xl p-6"
              >
                {/* Order Header */}
                <div className="flex flex-wrap justify-between gap-4">
                  <div>
                    <p className="text-muted text-sm">Order Number</p>

                    <h2 className="font-semibold text-primary">
                      {order.orderNumber}
                    </h2>
                  </div>

                  <div>
                    <p className="text-muted text-sm">Order Status</p>

                    <span
                      className={`inline-block mt-1 px-3 py-1 rounded-full text-sm ${getStatusStyle(order.orderStatus)}`}
                    >
                      {order.orderStatus}
                    </span>
                  </div>
                </div>

                {/* Ordered Items */}
                <div className="mt-5 space-y-2">
                  <h3 className="font-semibold text-white mb-3">
                    Ordered Items
                  </h3>

                  {order.items?.map((item, index) => (
                    <div
                      key={item._id || index}
                      className="flex justify-between gap-3 text-sm"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>

                      <span>
                        Rs.{" "}
                        {Number(item.price * item.quantity).toLocaleString(
                          "en-PK",
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div className="border-t border-white/10 mt-5 pt-4 flex flex-wrap justify-between items-center gap-4">
                  <div>
                    <p className="text-muted text-sm">Order Total</p>

                    <p className="text-xl font-bold text-primary">
                      Rs. {Number(order.total).toLocaleString("en-PK")}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-muted text-sm">
                    <Clock size={16} />

                    {new Date(order.createdAt).toLocaleDateString()}
                  </div>
                </div>

                {/* Track Order */}
                <div className="border-t border-white/10 mt-5 pt-4 flex justify-end">
                  <Link
                    to={`/customer/orders/${order._id}`}
                    className="inline-flex items-center gap-2 bg-primary text-dark px-5 py-3 rounded-lg font-semibold hover:bg-primary-dark transition"
                  >
                    <Eye size={17} />
                    Track Order
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Back to Profile */}
        <Link
          to="/customer/profile"
          className="inline-flex items-center gap-2 text-primary mt-8 hover:underline"
        >
          Back to Profile
          <ArrowRight size={18} />
        </Link>
      </div>
    </main>
  );
};

export default CustomerOrders;
