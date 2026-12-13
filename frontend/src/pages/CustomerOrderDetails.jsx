import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  RefreshCw,
  Package,
  MapPin,
  CreditCard,
  Clock,
  AlertCircle,
} from "lucide-react";

import { getMyOrderById } from "../services/customerOrderService";
import OrderTrackingTimeline from "../components/OrderTrackingTimeline";

const CustomerOrderDetails = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchOrder = useCallback(
    async (manual = false) => {
      try {
        if (manual) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        const response = await getMyOrderById(id);

        setOrder(response.data);
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load order details.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [id],
  );

  useEffect(() => {
    fetchOrder();

    const interval = window.setInterval(() => {
      fetchOrder(true);
    }, 15000);

    return () => window.clearInterval(interval);
  }, [fetchOrder]);

  if (loading) {
    return (
      <main className="min-h-screen bg-dark text-cream flex items-center justify-center">
        Loading order details...
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="min-h-screen bg-dark text-cream p-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-red-500/10 text-red-400 p-5 rounded-xl flex gap-3">
            <AlertCircle />
            {error || "Order not found."}
          </div>

          <Link
            to="/customer/orders"
            className="text-primary mt-5 inline-flex items-center gap-2"
          >
            <ArrowLeft size={18} />
            Back to My Orders
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-dark text-cream px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <Link
              to="/customer/orders"
              className="text-primary text-sm inline-flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              Back to My Orders
            </Link>

            <h1 className="text-3xl font-heading font-bold mt-4">
              Track Your Order
            </h1>

            <p className="text-muted mt-2">Order #{order.orderNumber}</p>

            <p className="text-muted text-sm mt-1">
              <Clock size={14} className="inline mr-1" />
              {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchOrder(true)}
            disabled={refreshing}
            className="border border-primary text-primary rounded-lg px-4 py-3 flex items-center gap-2 hover:bg-primary hover:text-dark disabled:opacity-50"
          >
            <RefreshCw size={17} className={refreshing ? "animate-spin" : ""} />
            {refreshing ? "Refreshing..." : "Refresh Status"}
          </button>
        </div>

        {/* Tracking Timeline */}
        <section className="bg-dark-light border border-white/10 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Package className="text-primary" />
            Order Tracking
          </h2>

          <OrderTrackingTimeline status={order.orderStatus} />
        </section>

        {/* Order Items */}
        <section className="bg-dark-light border border-white/10 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-5">Order Items</h2>

          <div className="space-y-4">
            {order.items?.map((item, index) => (
              <div
                key={item._id || index}
                className="flex justify-between gap-4 border-b border-white/5 pb-3"
              >
                <div>
                  <p>{item.name}</p>
                  <p className="text-sm text-muted">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="text-primary">
                  Rs.{" "}
                  {Number(item.price * item.quantity).toLocaleString("en-PK")}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 mt-5 pt-5 flex justify-between">
            <span className="font-semibold">Total</span>
            <span className="text-primary font-bold">
              Rs. {Number(order.total).toLocaleString("en-PK")}
            </span>
          </div>
        </section>

        {/* Delivery Information */}
        <section className="bg-dark-light border border-white/10 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-5 flex items-center gap-2">
            <MapPin className="text-primary" />
            Delivery Information
          </h2>

          <p className="text-muted">{order.deliveryAddress}</p>

          <div className="mt-5 space-y-2">
            <p className="text-sm text-muted">
              <CreditCard size={15} className="inline mr-2" />
              Payment Method: {order.paymentMethod}
            </p>

            <p className="text-sm text-muted">
              Payment Status: {order.paymentStatus}
            </p>
          </div>

          {order.notes && (
            <div className="mt-4">
              <p className="text-sm text-muted">Order Notes</p>
              <p className="mt-1">{order.notes}</p>
            </div>
          )}
        </section>

        <p className="text-xs text-muted text-center">
          Your order status automatically refreshes every 15 seconds while this
          page is open.
        </p>
      </div>
    </main>
  );
};

export default CustomerOrderDetails;
