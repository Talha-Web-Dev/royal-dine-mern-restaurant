import { useEffect, useState } from "react";
import { RefreshCw, Package, AlertCircle } from "lucide-react";
import { getOrders, updateOrderStatus } from "../../services/orderService";

const statuses = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Ready",
  "Delivered",
  "Cancelled",
];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Fetch all orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getOrders();
      setOrders(response.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      setError("");

      const response = await updateOrderStatus(orderId, newStatus);

      // Update the selected order without reloading the whole page
      if (response.data) {
        setOrders((previousOrders) =>
          previousOrders.map((order) =>
            order._id === orderId ? response.data : order,
          ),
        );
      } else {
        await fetchOrders();
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update order status.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Filter orders
  const filteredOrders =
    filter === "All"
      ? orders
      : orders.filter((order) => order.orderStatus === filter);

  // Status badge styles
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

  return (
    <section className="min-h-screen bg-dark px-4 py-12">
      <div className="container-custom">
        {/* Page Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl text-white md:text-4xl">
              Order Management
            </h1>
            <p className="mt-2 text-muted">
              View and manage Royal Dine customer orders.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchOrders}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-primary px-4 py-3 text-primary hover:bg-primary hover:text-dark disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Refresh Orders
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-lg bg-red-500/10 p-4 text-red-400">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Status Filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          {["All", ...statuses].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                filter === status
                  ? "bg-primary font-semibold text-dark"
                  : "border border-white/10 text-muted hover:border-primary hover:text-primary"
              }`}
            >
              {status}
              {status === "All"
                ? ` (${orders.length})`
                : ` (${orders.filter((order) => order.orderStatus === status).length})`}
            </button>
          ))}
        </div>

        {/* Orders */}
        {loading ? (
          <div className="py-20 text-center text-primary">
            Loading orders...
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-dark-light py-16 text-center">
            <Package size={45} className="mx-auto mb-4 text-primary" />
            <h2 className="text-xl text-white">No orders found</h2>
            <p className="mt-2 text-muted">
              Orders will appear here when customers place them.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredOrders.map((order) => (
              <article
                key={order._id}
                className="rounded-xl border border-white/10 bg-dark-light p-5"
              >
                {/* Order Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm text-muted">Order Number</p>
                    <h2 className="mt-1 font-semibold text-primary">
                      {order.orderNumber}
                    </h2>
                    <p className="mt-2 text-xs text-muted">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(order.orderStatus)}`}
                  >
                    {order.orderStatus}
                  </span>
                </div>

                {/* Customer and Payment Information */}
                <div className="grid gap-5 py-5 md:grid-cols-2">
                  <div>
                    <h3 className="mb-3 font-semibold text-white">
                      Customer Information
                    </h3>
                    <p className="text-sm text-muted">
                      Name: {order.customer?.name}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Email: {order.customer?.email}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Phone: {order.customer?.phone}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Address: {order.deliveryAddress}
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-3 font-semibold text-white">
                      Payment Information
                    </h3>
                    <p className="text-sm text-muted">
                      Method: {order.paymentMethod}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Payment status: {order.paymentStatus}
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      Delivery fee: Rs. {order.deliveryFee}
                    </p>
                    <p className="mt-2 font-bold text-primary">
                      Total: Rs. {Number(order.total).toLocaleString("en-PK")}
                    </p>
                  </div>
                </div>

                {/* Ordered Items */}
                <div className="border-t border-white/10 py-4">
                  <h3 className="mb-3 font-semibold text-white">
                    Ordered Items
                  </h3>

                  <div className="space-y-2">
                    {order.items?.map((item, index) => (
                      <div
                        key={`${order._id}-${index}`}
                        className="flex flex-wrap justify-between gap-2 text-sm"
                      >
                        <span className="text-muted">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="text-white">
                          Rs.{" "}
                          {Number(item.price * item.quantity).toLocaleString(
                            "en-PK",
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer Notes */}
                {order.notes && (
                  <p className="mb-4 text-sm text-muted">
                    Customer notes: {order.notes}
                  </p>
                )}

                {/* Update Order Status */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <label
                    htmlFor={`status-${order._id}`}
                    className="text-sm text-white"
                  >
                    Update Order Status
                  </label>

                  <select
                    id={`status-${order._id}`}
                    value={order.orderStatus}
                    disabled={updatingId === order._id}
                    onChange={(event) =>
                      handleStatusChange(order._id, event.target.value)
                    }
                    className="rounded-lg border border-white/10 bg-dark px-4 py-2 text-white outline-none focus:border-primary disabled:opacity-50"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                  {updatingId === order._id && (
                    <span className="text-sm text-primary">Updating...</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminOrders;
