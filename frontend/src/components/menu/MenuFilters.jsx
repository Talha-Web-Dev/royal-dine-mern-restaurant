import { Search, SlidersHorizontal } from "lucide-react";

const MenuFilters = ({
  categories,
  selectedCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
}) => {
  return (
    <section className="mb-10 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search for your favourite food..."
            className="w-full rounded-lg border border-white/10 bg-dark-light py-4 pl-12 pr-4 text-white outline-none transition focus:border-primary"
          />
        </div>

        <div className="relative md:w-64">
          <SlidersHorizontal
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary"
          />

          <select
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
            className="w-full appearance-none rounded-lg border border-white/10 bg-dark-light py-4 pl-12 pr-4 text-white outline-none focus:border-primary"
          >
            <option value="default">Default sorting</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
              selectedCategory === category
                ? "border-primary bg-primary text-dark"
                : "border-white/10 text-muted hover:border-primary hover:text-primary"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
};

export default MenuFilters;
