import { Clock, Plus, Star, X } from "lucide-react";
import { useCart } from "../../hooks/useCart";

const FoodDetailsModal = ({ food, onClose }) => {
  const { addToCart } = useCart();

  if (!food) return null;

  const handleAdd = () => {
    addToCart(food);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="food-modal-title"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-dark-light"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close food details"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-dark p-2 text-white hover:text-primary"
        >
          <X size={20} />
        </button>

        <img
          src={food.image}
          alt={food.name}
          className="h-64 w-full object-cover"
        />

        <div className="p-6">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            {food.category}
          </span>

          <h2
            id="food-modal-title"
            className="mb-3 mt-2 font-heading text-3xl text-white"
          >
            {food.name}
          </h2>

          <p className="mb-5 leading-7 text-muted">{food.description}</p>

          <div className="mb-6 flex flex-wrap gap-5 text-sm text-muted">
            <span className="flex items-center gap-2">
              <Star size={17} className="text-yellow-400" />
              {food.rating} rating
            </span>

            <span className="flex items-center gap-2">
              <Clock size={17} />
              {food.preparationTime}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-2xl font-bold text-primary">
              Rs. {food.price.toLocaleString("en-PK")}
            </span>

            <button
              type="button"
              onClick={handleAdd}
              className="flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-dark hover:bg-primary-dark"
            >
              <Plus size={18} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetailsModal;
