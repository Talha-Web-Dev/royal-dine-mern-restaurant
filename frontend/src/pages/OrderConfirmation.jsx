import { Link, useLocation } from "react-router-dom";
import { CheckCircle, Package } from "lucide-react";

const OrderConfirmation = () => {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <section className="flex min-h-[65vh] items-center justify-center bg-dark px-4 text-center">
        <div>
          <h1 className="mb-4 font-heading text-3xl text-white">
            No Order Found
          </h1>
          <Link to="/menu" className="btn-primary">
            Explore Menu
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-dark px-4 py-16">
      <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-dark-light p-8 text-center">
        <CheckCircle size={65} className="mx-auto mb-5 text-green-500" />

        <h1 className="mb-3 font-heading text-3xl text-white">
          Order Placed Successfully!
        </h1>

        <p className="mb-8 text-muted">
          Thank you for choosing Royal Dine. Your order has been received.
        </p>

        <div className="mb-6 rounded-xl border border-white/10 bg-dark p-5 text-left">
          <div className="mb-4 flex items-center gap-3">
            <Package className="text-primary" />
            <div>
              <p className="text-sm text-muted">Order Number</p>
              <p className="font-semibold text-white">{order.orderNumber}</p>
            </div>
          </div>

          <div className="flex justify-between border-t border-white/10 pt-4">
            <span className="text-muted">Order Status</span>
            <span className="text-primary">{order.orderStatus}</span>
          </div>

          <div className="mt-4 flex justify-between">
            <span className="text-muted">Payment</span>
            <span className="text-white">{order.paymentMethod}</span>
          </div>

          <div className="mt-4 flex justify-between border-t border-white/10 pt-4 font-bold">
            <span className="text-white">Total</span>
            <span className="text-primary">
              Rs. {Number(order.total).toLocaleString("en-PK")}
            </span>
          </div>
        </div>

        <Link to="/menu" className="btn-primary inline-block">
          Continue Shopping
        </Link>
      </div>
    </section>
  );
};

export default OrderConfirmation;
