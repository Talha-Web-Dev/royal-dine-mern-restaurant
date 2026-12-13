import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import PageHeader from "../components/common/PageHeader";
import MenuFilters from "../components/menu/MenuFilters";
import MenuGrid from "../components/menu/MenuGrid";
import FoodDetailsModal from "../components/menu/FoodDetailsModal";

import { foodCategories } from "../data/foods";
import { getFoods } from "../services/foodService";

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = foodCategories.includes(searchParams.get("category"))
    ? searchParams.get("category")
    : "All";

  // Food data from MongoDB
  const [foods, setFoods] = useState([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [selectedFood, setSelectedFood] = useState(null);

  // Fetch foods from backend
  const fetchFoods = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getFoods();

      // Backend returns { success, count, data }
      const foodData = response.data || [];

      // Support both MongoDB _id and existing frontend id
      const formattedFoods = foodData.map((food) => ({
        ...food,
        id: food._id || food.id,
        rating: food.rating || 0,
      }));

      setFoods(formattedFoods);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load menu. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  // Search, category filtering and sorting
  const filteredFoods = useMemo(() => {
    let result = [...foods];

    if (selectedCategory !== "All") {
      result = result.filter((food) => food.category === selectedCategory);
    }

    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase().trim();

      result = result.filter(
        (food) =>
          food.name.toLowerCase().includes(query) ||
          food.description.toLowerCase().includes(query) ||
          food.category.toLowerCase().includes(query),
      );
    }

    if (sortBy === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [foods, selectedCategory, searchTerm, sortBy]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);

    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <>
      <PageHeader
        title="Our Menu"
        subtitle="Discover delicious dishes prepared with passion."
      />

      <section className="bg-dark py-16 md:py-20">
        <div className="container-custom">
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Fresh • Delicious • Royal
            </p>

            <h2 className="font-heading text-3xl text-white md:text-4xl">
              Explore Our Delicious Menu
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Browse our selection of carefully prepared dishes and find your
              next favourite meal.
            </p>
          </div>

          <MenuFilters
            categories={foodCategories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted">
              Showing{" "}
              <span className="font-semibold text-primary">
                {filteredFoods.length}
              </span>{" "}
              dishes
            </p>

            {(searchTerm || selectedCategory !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  handleCategoryChange("All");
                }}
                className="text-sm text-primary hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Loading */}
          {loading && (
            <div className="py-16 text-center text-primary">
              Loading delicious dishes...
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="py-16 text-center">
              <p className="mb-4 text-red-400">{error}</p>

              <button onClick={fetchFoods} className="btn-primary">
                Try Again
              </button>
            </div>
          )}

          {/* Empty menu */}
          {!loading && !error && filteredFoods.length === 0 && (
            <div className="py-16 text-center text-muted">
              No dishes found. Try another search or category.
            </div>
          )}

          {/* Food Grid */}
          {!loading && !error && filteredFoods.length > 0 && (
            <MenuGrid foods={filteredFoods} onViewDetails={setSelectedFood} />
          )}
        </div>
      </section>

      <FoodDetailsModal
        food={selectedFood}
        onClose={() => setSelectedFood(null)}
      />
    </>
  );
};

export default Menu;
