import { Clock, Plus, Star } from "lucide-react";
import { useCart } from "../../hooks/useCart";

const FoodCard = ({ food, onViewDetails }) => {
  const { addToCart } = useCart();

  return (
    <article className="group overflow-hidden rounded-xl border border-white/10 bg-dark-light transition duration-300 hover:-translate-y-1 hover:border-primary/50">
      <div className="relative h-56 overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {food.popular && (
          <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-dark">
            Popular
          </span>
        )}

        <button
          type="button"
          onClick={() => onViewDetails(food)}
          className="absolute bottom-3 right-3 rounded-lg bg-dark/90 px-4 py-2 text-sm text-white transition hover:bg-primary hover:text-dark"
        >
          View details
        </button>
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            {food.category}
          </span>

          <span className="flex items-center gap-1 text-sm text-yellow-400">
            <Star size={15} fill="currentColor" />
            {food.rating}
          </span>
        </div>

        <h3 className="mb-2 font-heading text-xl text-white">{food.name}</h3>

        <p className="mb-4 min-h-12 text-sm leading-6 text-muted">
          {food.description}
        </p>

        <div className="mb-4 flex items-center gap-2 text-xs text-muted">
          <Clock size={15} />
          {food.preparationTime}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <span className="text-lg font-bold text-primary">
            Rs. {food.price.toLocaleString("en-PK")}
          </span>

          <button
            type="button"
            onClick={() => addToCart(food)}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-dark transition hover:bg-primary-dark"
          >
            <Plus size={17} />
            Add
          </button>
        </div>
      </div>
    </article>
  );
};

export default FoodCard;
