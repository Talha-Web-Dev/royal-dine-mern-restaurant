import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../hooks/useCart";

const Cart = () => {
  const {
    cartItems,
    cartTotal,
    removeFromCart,
    updateQuantity,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <section className="flex min-h-[65vh] items-center justify-center bg-dark px-4 text-center">
        <div>
          <ShoppingBag size={50} className="mx-auto mb-4 text-primary" />
          <h1 className="mb-3 font-heading text-3xl text-white">
            Your cart is empty
          </h1>
          <Link to="/menu" className="btn-primary inline-block">
            Explore Menu
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-dark px-4 py-16">
      <div className="container-custom">
        <h1 className="mb-8 font-heading text-3xl text-white md:text-4xl">
          Your Cart
        </h1>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 rounded-xl border border-white/10 bg-dark-light p-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 rounded-lg object-cover"
                />

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h2 className="font-heading text-xl text-white">
                      {item.name}
                    </h2>
                    <p className="text-primary">
                      Rs. {Number(item.price).toLocaleString("en-PK")}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        className="rounded-full border border-white/20 p-2 text-white hover:border-primary"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="min-w-6 text-center text-white">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="rounded-full border border-white/20 p-2 text-white hover:border-primary"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="text-red-400 hover:text-red-300"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-xl border border-white/10 bg-dark-light p-6">
            <h2 className="mb-4 font-heading text-2xl text-white">
              Order Summary
            </h2>
            <div className="mb-6 flex justify-between border-t border-white/10 pt-4">
              <span className="text-muted">Total</span>
              <span className="font-bold text-primary">
                Rs. {Number(cartTotal).toLocaleString("en-PK")}
              </span>
            </div>
            <Link to="/checkout" className="btn-primary block w-full text-center">
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Cart;
