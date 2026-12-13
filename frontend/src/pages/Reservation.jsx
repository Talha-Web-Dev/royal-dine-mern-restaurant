import { useState } from "react";
import { CalendarDays, Clock, Users, CheckCircle2 } from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import { createReservation } from "../services/reservationService";

// Get today's date in local time
const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const initialForm = {
  customerName: "",
  email: "",
  phone: "",
  reservationDate: "",
  reservationTime: "",
  guests: "2",
  specialRequests: "",
};

const Reservation = () => {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess(null);

    if (
      !formData.customerName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.reservationDate ||
      !formData.reservationTime
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (formData.customerName.trim().length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    if (Number(formData.guests) < 1 || Number(formData.guests) > 20) {
      setError("Please select between 1 and 20 guests.");
      return;
    }

    try {
      setLoading(true);

      const response = await createReservation({
        ...formData,
        customerName: formData.customerName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        guests: Number(formData.guests),
        specialRequests: formData.specialRequests.trim(),
      });

      setSuccess(response.data);
      setFormData(initialForm);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to submit your reservation. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg bg-dark border border-white/10 px-4 py-3 text-cream outline-none focus:border-primary transition";

  return (
    <>
      <PageHeader
        title="Reserve Your Table"
        subtitle="Plan your perfect dining experience with Royal Dine."
      />

      <section className="container-custom py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <CalendarDays className="text-primary mx-auto mb-4" size={42} />

            <h2 className="font-heading text-3xl text-primary">
              Book Your Table
            </h2>

            <p className="text-muted mt-3">
              Complete the form below to request your reservation.
            </p>
          </div>

          {success && (
            <div className="mb-8 rounded-xl border border-green-500/30 bg-green-500/10 p-5">
              <div className="flex items-center gap-3 text-green-400">
                <CheckCircle2 size={25} />
                <h3 className="font-semibold text-lg">
                  Reservation Request Submitted!
                </h3>
              </div>

              <p className="text-cream mt-3">
                Your reservation request has been received. Our team will review
                it and confirm your booking.
              </p>

              <p className="text-muted text-sm mt-2">
                Reservation ID: {success._id}
              </p>

              <p className="text-muted text-sm mt-1">
                Current status: {success.status}
              </p>
            </div>
          )}

          {error && (
            <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-400">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="bg-dark-light border border-white/10 rounded-2xl p-6 md:p-10 space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-cream mb-2">
                  Full Name *
                </label>

                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-cream mb-2">
                  Email Address *
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className={inputClass}
                  autoComplete="email"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-cream mb-2">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="03001234567"
                  className={inputClass}
                  autoComplete="tel"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-cream mb-2">
                  Number of Guests *
                </label>

                <div className="relative">
                  <Users
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-primary"
                  />

                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className={`${inputClass} pl-11`}
                    required
                  >
                    {Array.from({ length: 20 }, (_, index) => index + 1).map(
                      (number) => (
                        <option key={number} value={number}>
                          {number} {number === 1 ? "Guest" : "Guests"}
                        </option>
                      ),
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-cream mb-2">
                  Reservation Date *
                </label>

                <input
                  type="date"
                  name="reservationDate"
                  value={formData.reservationDate}
                  onChange={handleChange}
                  min={getTodayDate()}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-cream mb-2">
                  Reservation Time *
                </label>

                <div className="relative">
                  <Clock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-primary pointer-events-none"
                  />

                  <input
                    type="time"
                    name="reservationTime"
                    value={formData.reservationTime}
                    onChange={handleChange}
                    className={`${inputClass} pl-11`}
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm text-cream mb-2">
                Special Requests (Optional)
              </label>

              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows={4}
                maxLength={500}
                placeholder="Any special requirements or seating preferences?"
                className={`${inputClass} resize-none`}
              />

              <p className="text-muted text-xs text-right mt-1">
                {formData.specialRequests.length}/500 characters
              </p>
            </div>

            <div className="border-t border-white/10 pt-6">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Submitting Reservation..." : "Book My Table"}
              </button>

              <p className="text-center text-muted text-xs mt-4">
                Your booking will remain pending until confirmed by our team.
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

export default Reservation;
