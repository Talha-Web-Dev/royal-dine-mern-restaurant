import { useEffect, useState } from "react";

import {
  getFoods,
  createFood,
  updateFood,
  deleteFood,
} from "../../services/foodService";

const initialForm = {
  name: "",
  description: "",
  price: "",
  category: "Pakistani",
  image: "",
  isAvailable: true,
  isFeatured: false,
};

const categories = [
  "Pakistani",
  "BBQ",
  "Burgers",
  "Pizza",
  "Pasta",
  "Desserts",
  "Beverages",
];

const AdminFoods = () => {
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchFoods = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getFoods();
      setFoods(response.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load foods.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const foodData = {
        ...form,
        price: Number(form.price),
      };

      if (editingId) {
        await updateFood(editingId, foodData);
        setMessage("Food updated successfully!");
      } else {
        await createFood(foodData);
        setMessage("Food added successfully!");
      }

      setForm(initialForm);
      setEditingId(null);

      await fetchFoods();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save food.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (food) => {
    setEditingId(food._id);

    setForm({
      name: food.name,
      description: food.description,
      price: String(food.price),
      category: food.category,
      image: food.image || "",
      isAvailable: food.isAvailable,
      isFeatured: food.isFeatured,
    });

    setMessage("");
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this food?",
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await deleteFood(id);
      setMessage("Food deleted successfully!");

      if (editingId === id) {
        setEditingId(null);
        setForm(initialForm);
      }

      await fetchFoods();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete food.");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setMessage("");
  };

  return (
    <section className="min-h-screen bg-dark px-4 py-12 text-white md:px-8">
      <div className="container-custom">
        <div className="mb-10">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-primary">
            Royal Dine Dashboard
          </p>

          <h1 className="font-heading text-3xl md:text-4xl">Food Management</h1>

          <p className="mt-3 text-muted">
            Add, update and manage restaurant food items.
          </p>
        </div>

        {message && (
          <p className="mb-5 rounded-lg bg-green-900/30 p-4 text-green-400">
            {message}
          </p>
        )}

        {error && (
          <p className="mb-5 rounded-lg bg-red-900/30 p-4 text-red-400">
            {error}
          </p>
        )}

        {/* Food Form */}
        <div className="mb-12 rounded-xl border border-white/10 bg-dark-light p-6">
          <h2 className="mb-6 text-xl font-semibold text-primary">
            {editingId ? "Update Food" : "Add New Food"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm">Food Name</label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-white/10 bg-dark p-3 outline-none focus:border-primary"
                  placeholder="Chicken Biryani"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm">Price (PKR)</label>

                <input
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-white/10 bg-dark p-3 outline-none focus:border-primary"
                  placeholder="450"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm">Category</label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-dark p-3 outline-none focus:border-primary"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm">Image URL</label>

                <input
                  name="image"
                  type="url"
                  value={form.image}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-dark p-3 outline-none focus:border-primary"
                  placeholder="https://example.com/food.jpg"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm">Description</label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows="4"
                className="w-full rounded-lg border border-white/10 bg-dark p-3 outline-none focus:border-primary"
                placeholder="Describe this delicious dish..."
              />
            </div>

            <div className="flex flex-wrap gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="isAvailable"
                  checked={form.isAvailable}
                  onChange={handleChange}
                />
                Available
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="isFeatured"
                  checked={form.isFeatured}
                  onChange={handleChange}
                />
                Featured
              </label>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="btn-primary disabled:opacity-50"
              >
                {saving ? "Saving..." : editingId ? "Update Food" : "Add Food"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="btn-outline"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Food List */}
        <div>
          <h2 className="mb-6 text-xl font-semibold">
            All Food Items ({foods.length})
          </h2>

          {loading ? (
            <p className="text-muted">Loading foods...</p>
          ) : foods.length === 0 ? (
            <p className="text-muted">No food items found.</p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-162.5 text-left">
                <thead className="bg-dark-light text-primary">
                  <tr>
                    <th className="p-4">Food</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {foods.map((food) => (
                    <tr key={food._id} className="border-t border-white/10">
                      <td className="p-4 font-medium">{food.name}</td>

                      <td className="p-4 text-muted">{food.category}</td>

                      <td className="p-4">Rs. {food.price}</td>

                      <td className="p-4">
                        {food.isAvailable ? "Available" : "Unavailable"}
                      </td>

                      <td className="p-4">
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleEdit(food)}
                            className="text-primary hover:underline"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(food._id)}
                            className="text-red-400 hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminFoods;
