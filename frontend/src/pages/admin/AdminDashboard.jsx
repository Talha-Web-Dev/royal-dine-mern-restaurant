import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  DollarSign,
  Clock,
  CheckCircle,
  ArrowRight,
  RefreshCw,
} from "lucide-react";

import { getOrders } from "../../services/orderService";
import StatCard from "../../components/admin/StatCard";

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getOrders();
      setOrders(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load dashboard information.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const totalOrders = orders.length;

  // Exclude cancelled orders from revenue.
  const totalRevenue = orders.reduce((total, order) => {
    if (order.orderStatus === "Cancelled") return total;
    return total + Number(order.total || 0);
  }, 0);

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "Pending",
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.orderStatus === "Delivered",
  ).length;

  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5);

  if (loading) {
    return (
      <div className="py-20 text-center text-primary">Loading dashboard...</div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl text-white">
            Dashboard Overview
          </h1>
          <p className="mt-2 text-sm text-muted">
            Monitor your Royal Dine restaurant activity.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchDashboardData}
          className="flex items-center gap-2 rounded-lg border border-primary px-4 py-2 text-primary hover:bg-primary hover:text-dark"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
          <button
            type="button"
            onClick={fetchDashboardData}
            className="ml-2 underline"
          >
            Try again
          </button>
        </div>
      )}

      {!error && (
        <>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Orders"
              value={totalOrders}
              description="All orders received"
              icon={ShoppingBag}
            />

            <StatCard
              title="Order Revenue"
              value={`Rs. ${totalRevenue.toLocaleString("en-PK")}`}
              description="Excludes cancelled orders"
              icon={DollarSign}
            />

            <StatCard
              title="Pending Orders"
              value={pendingOrders}
              description="Orders awaiting confirmation"
              icon={Clock}
            />

            <StatCard
              title="Delivered Orders"
              value={deliveredOrders}
              description="Successfully delivered"
              icon={CheckCircle}
            />
          </div>

          <section className="overflow-hidden rounded-xl border border-white/10 bg-dark-light">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-5">
              <div>
                <h2 className="font-heading text-xl text-white">
                  Recent Orders
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Your five latest customer orders
                </p>
              </div>

              <Link
                to="/admin/orders"
                className="flex items-center gap-2 text-sm text-primary hover:underline"
              >
                View All
                <ArrowRight size={16} />
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <div className="p-10 text-center text-muted">
                No orders have been received yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead className="bg-dark text-xs uppercase text-muted">
                    <tr>
                      <th className="px-5 py-4">Order</th>
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-5 py-4">Date</th>
                      <th className="px-5 py-4">Total</th>
                      <th className="px-5 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order._id} className="border-t border-white/10">
                        <td className="px-5 py-4 text-sm text-primary">
                          {order.orderNumber}
                        </td>

                        <td className="px-5 py-4 text-sm text-white">
                          {order.customer?.name}
                        </td>

                        <td className="px-5 py-4 text-sm text-muted">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>

                        <td className="px-5 py-4 text-sm text-white">
                          Rs. {Number(order.total).toLocaleString("en-PK")}
                        </td>

                        <td className="px-5 py-4">
                          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
                            {order.orderStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
