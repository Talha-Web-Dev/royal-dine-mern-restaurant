import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  Users,
  MapPin,
  RefreshCw,
  UtensilsCrossed,
  ClipboardList,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import {
  getMyReservations,
  cancelMyReservation,
} from "../services/customerReservationService";

const statusStyles = {
  Pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  Confirmed: "bg-green-500/10 text-green-400 border-green-500/20",
  Rejected: "bg-red-500/10 text-red-400 border-red-500/20",
  Cancelled: "bg-gray-500/10 text-gray-400 border-gray-500/20",
};

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatTime = (time) => {
  if (!time) return "Time unavailable";

  const [hours, minutes] = time.split(":");
  const date = new Date();
  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-PK", {
    hour: "numeric",
    minute: "2-digit",
  });
};

const CustomerReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [cancellingId, setCancellingId] = useState(null);
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");

  const fetchReservations = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMyReservations();

      setReservations(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load your reservations. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleCancelReservation = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this reservation?",
    );

    if (!confirmed) return;

    try {
      setCancellingId(id);
      setActionError("");
      setActionSuccess("");

      const response = await cancelMyReservation(id);

      setReservations((currentReservations) =>
        currentReservations.map((reservation) =>
          reservation._id === id ? response.data : reservation,
        ),
      );

      setActionSuccess(
        response.message || "Reservation cancelled successfully.",
      );
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Unable to cancel your reservation.",
      );
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <>
      <PageHeader
        title="My Reservations"
        subtitle="View and manage your table reservations at Royal Dine."
      />

      <section className="container-custom py-16">
        {/* Page heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-heading text-3xl text-primary">
              Reservation History
            </h2>

            <p className="mt-2 text-muted">
              Your previous and upcoming table bookings.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={fetchReservations}
              disabled={loading}
              className="btn-outline inline-flex items-center justify-center gap-2"
            >
              <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>

            <Link
              to="/reservation"
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              <UtensilsCrossed size={17} />
              Book a Table
            </Link>
          </div>
        </div>

        {actionSuccess && (
          <div className="mb-5 rounded-xl border border-green-500/20 bg-green-500/10 p-4">
            <p className="text-sm text-green-400">{actionSuccess}</p>
          </div>
        )}

        {actionError && (
          <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4">
            <p className="text-sm text-red-400">{actionError}</p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />

            <p className="mt-4 text-muted">Loading your reservations...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-center">
            <p className="text-red-400">{error}</p>

            <button
              onClick={fetchReservations}
              className="mt-4 text-primary underline"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && reservations.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-dark-light px-6 py-16 text-center">
            <ClipboardList size={55} className="mx-auto text-primary" />

            <h3 className="mt-5 font-heading text-2xl text-cream">
              No Reservations Yet
            </h3>

            <p className="mx-auto mt-3 max-w-md text-muted">
              You haven't made any table reservations. Book a table and enjoy a
              memorable dining experience at Royal Dine.
            </p>

            <Link
              to="/reservation"
              className="btn-primary mt-7 inline-flex items-center gap-2"
            >
              <CalendarDays size={18} />
              Reserve a Table
            </Link>
          </div>
        )}

        {/* Reservation cards */}
        {!loading && !error && reservations.length > 0 && (
          <div className="grid gap-6 lg:grid-cols-2">
            {reservations.map((reservation) => (
              <article
                key={reservation._id}
                className="rounded-2xl border border-white/10 bg-dark-light p-6 transition hover:border-primary/40"
              >
                {/* Card heading */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted">Reservation ID</p>

                    <p className="mt-1 break-all font-medium text-cream">
                      #{reservation._id}
                    </p>
                  </div>

                  <span
                    className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
                      statusStyles[reservation.status] ||
                      "border-white/10 bg-white/5 text-muted"
                    }`}
                  >
                    {reservation.status || "Unknown"}
                  </span>
                </div>

                <div className="my-6 border-t border-white/10" />

                {/* Reservation details */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <CalendarDays
                      size={20}
                      className="mt-1 shrink-0 text-primary"
                    />

                    <div>
                      <p className="text-sm text-muted">Reservation Date</p>

                      <p className="mt-1 text-cream">
                        {formatDate(reservation.reservationDate)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock size={20} className="mt-1 shrink-0 text-primary" />

                    <div>
                      <p className="text-sm text-muted">Reservation Time</p>

                      <p className="mt-1 text-cream">
                        {formatTime(reservation.reservationTime)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users size={20} className="mt-1 shrink-0 text-primary" />

                    <div>
                      <p className="text-sm text-muted">Number of Guests</p>

                      <p className="mt-1 text-cream">
                        {reservation.guests} Guests
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="mt-1 shrink-0 text-primary" />

                    <div>
                      <p className="text-sm text-muted">Booking Name</p>

                      <p className="mt-1 text-cream">
                        {reservation.customerName}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Special requests */}
                {reservation.specialRequests && (
                  <div className="mt-6 rounded-lg bg-dark p-4">
                    <p className="text-sm font-medium text-primary">
                      Special Requests
                    </p>

                    <p className="mt-2 text-sm text-muted">
                      {reservation.specialRequests}
                    </p>
                  </div>
                )}

                {/* Footer */}
                <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted">
                    Booked on {formatDate(reservation.createdAt)}
                  </p>

                  {["Pending", "Confirmed"].includes(reservation.status) ? (
                    <button
                      type="button"
                      onClick={() => handleCancelReservation(reservation._id)}
                      disabled={cancellingId === reservation._id}
                      className="rounded-lg border border-red-500/30 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {cancellingId === reservation._id
                        ? "Cancelling..."
                        : "Cancel Reservation"}
                    </button>
                  ) : (
                    <span className="text-sm text-muted">
                      {reservation.status === "Cancelled"
                        ? "This reservation has been cancelled."
                        : reservation.status === "Rejected"
                          ? "This reservation was rejected."
                          : "No actions available."}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default CustomerReservations;
