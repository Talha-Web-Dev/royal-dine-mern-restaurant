import { UtensilsCrossed } from "lucide-react";
import FoodCard from "./FoodCard";

const MenuGrid = ({ foods, onViewDetails }) => {
  if (foods.length === 0) {
    return (
      <div className="rounded-xl border border-white/10 bg-dark-light px-6 py-16 text-center">
        <UtensilsCrossed size={42} className="mx-auto mb-4 text-primary" />

        <h3 className="mb-2 font-heading text-2xl text-white">
          No dishes found
        </h3>

        <p className="text-muted">
          Try another search term or select a different category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {foods.map((food) => (
        <FoodCard key={food.id} food={food} onViewDetails={onViewDetails} />
      ))}
    </div>
  );
};

export default MenuGrid;
