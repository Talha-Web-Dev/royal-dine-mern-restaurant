import { useCallback, useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  Users,
  Mail,
  Phone,
  RefreshCw,
  ClipboardList,
} from "lucide-react";

import {
  getReservations,
  updateReservationStatus,
} from "../../services/adminReservationService";

const statuses = ["All", "Pending", "Confirmed", "Rejected", "Cancelled"];

const statusStyles = {
  Pending: "border-yellow-500/20 bg-yellow-500/10 text-yellow-400",
  Confirmed: "border-green-500/20 bg-green-500/10 text-green-400",
  Rejected: "border-red-500/20 bg-red-500/10 text-red-400",
  Cancelled: "border-gray-500/20 bg-gray-500/10 text-gray-400",
};

const formatDate = (date) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatTime = (time) => {
  if (!time) return "Not available";

  const [hours, minutes] = time.split(":");
  const date = new Date();
  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-PK", {
    hour: "numeric",
    minute: "2-digit",
  });
};

const AdminReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchReservations = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getReservations();
      setReservations(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load reservations. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReservations();
  }, [fetchReservations]);

  const filteredReservations =
    activeFilter === "All"
      ? reservations
      : reservations.filter(
          (reservation) => reservation.status === activeFilter,
        );

  const countByStatus = (status) => {
    if (status === "All") return reservations.length;

    return reservations.filter((reservation) => reservation.status === status)
      .length;
  };

  const handleStatusChange = async (id, status) => {
    try {
      setUpdatingId(id);
      setActionError("");

      const response = await updateReservationStatus(id, status);

      setReservations((currentReservations) =>
        currentReservations.map((reservation) =>
          reservation._id === id ? response.data : reservation,
        ),
      );
    } catch (err) {
      setActionError(
        err.response?.data?.message || "Unable to update reservation status.",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <section className="space-y-8">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-3xl text-primary">Reservations</h1>

          <p className="mt-2 text-sm text-muted">
            View and manage customer table bookings.
          </p>
        </div>

        <button
          onClick={fetchReservations}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary/40 px-4 py-2.5 text-primary transition hover:bg-primary hover:text-dark disabled:opacity-50"
        >
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Reservations",
            value: reservations.length,
            icon: ClipboardList,
          },
          {
            label: "Pending",
            value: countByStatus("Pending"),
            icon: Clock,
          },
          {
            label: "Confirmed",
            value: countByStatus("Confirmed"),
            icon: CalendarDays,
          },
          {
            label: "Cancelled / Rejected",
            value: countByStatus("Cancelled") + countByStatus("Rejected"),
            icon: Users,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-dark-light p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted">{item.label}</p>
                <Icon size={21} className="text-primary" />
              </div>

              <p className="mt-3 text-3xl font-semibold text-cream">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => setActiveFilter(status)}
            className={`rounded-lg border px-4 py-2 text-sm transition ${
              activeFilter === status
                ? "border-primary bg-primary text-dark"
                : "border-white/10 bg-dark-light text-muted hover:border-primary/50 hover:text-primary"
            }`}
          >
            {status}
            <span className="ml-2">({countByStatus(status)})</span>
          </button>
        ))}
      </div>

      {/* Status update error */}
      {actionError && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4">
          <p className="text-sm text-red-400">{actionError}</p>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="rounded-xl border border-white/10 bg-dark-light py-16 text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="mt-4 text-muted">Loading reservations...</p>
        </div>
      )}

      {/* Fetch error */}
      {!loading && error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5">
          <p className="text-red-400">{error}</p>

          <button
            onClick={fetchReservations}
            className="mt-3 text-sm text-primary underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && filteredReservations.length === 0 && (
        <div className="rounded-xl border border-white/10 bg-dark-light py-16 text-center">
          <CalendarDays size={44} className="mx-auto text-primary" />

          <h2 className="mt-4 font-heading text-xl text-cream">
            No Reservations Found
          </h2>

          <p className="mt-2 text-sm text-muted">
            There are no reservations in this category.
          </p>
        </div>
      )}

      {/* Reservation list */}
      {!loading && !error && filteredReservations.length > 0 && (
        <div className="grid gap-5 xl:grid-cols-2">
          {filteredReservations.map((reservation) => (
            <article
              key={reservation._id}
              className="rounded-xl border border-white/10 bg-dark-light p-5"
            >
              {/* Reservation heading */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-muted">Reservation ID</p>

                  <p className="mt-1 break-all text-sm font-medium text-cream">
                    #{reservation._id}
                  </p>
                </div>

                <span
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    statusStyles[reservation.status] ||
                    "border-white/10 text-muted"
                  }`}
                >
                  {reservation.status || "Unknown"}
                </span>
              </div>

              <div className="my-5 border-t border-white/10" />

              <h3 className="font-heading text-xl text-primary">
                {reservation.customerName}
              </h3>

              {/* Customer details */}
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Mail size={17} className="mt-1 text-primary" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted">Email</p>
                    <p className="break-all text-sm text-cream">
                      {reservation.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={17} className="mt-1 text-primary" />
                  <div>
                    <p className="text-xs text-muted">Phone</p>
                    <p className="text-sm text-cream">{reservation.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays size={17} className="mt-1 text-primary" />
                  <div>
                    <p className="text-xs text-muted">Date</p>
                    <p className="text-sm text-cream">
                      {formatDate(reservation.reservationDate)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock size={17} className="mt-1 text-primary" />
                  <div>
                    <p className="text-xs text-muted">Time</p>
                    <p className="text-sm text-cream">
                      {formatTime(reservation.reservationTime)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users size={17} className="mt-1 text-primary" />
                  <div>
                    <p className="text-xs text-muted">Guests</p>
                    <p className="text-sm text-cream">{reservation.guests}</p>
                  </div>
                </div>
              </div>

              {/* Special requests */}
              {reservation.specialRequests && (
                <div className="mt-5 rounded-lg bg-dark p-4">
                  <p className="text-xs font-medium text-primary">
                    Special Requests
                  </p>

                  <p className="mt-2 text-sm text-muted">
                    {reservation.specialRequests}
                  </p>
                </div>
              )}

              {/* Reservation actions */}
              <div className="mt-5 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                {reservation.status === "Pending" && (
                  <>
                    <button
                      onClick={() =>
                        handleStatusChange(reservation._id, "Confirmed")
                      }
                      disabled={updatingId === reservation._id}
                      className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {updatingId === reservation._id
                        ? "Updating..."
                        : "Approve"}
                    </button>

                    <button
                      onClick={() =>
                        handleStatusChange(reservation._id, "Rejected")
                      }
                      disabled={updatingId === reservation._id}
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Reject
                    </button>
                  </>
                )}

                {reservation.status === "Confirmed" && (
                  <button
                    onClick={() =>
                      handleStatusChange(reservation._id, "Cancelled")
                    }
                    disabled={updatingId === reservation._id}
                    className="rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {updatingId === reservation._id
                      ? "Updating..."
                      : "Cancel Reservation"}
                  </button>
                )}

                {["Rejected", "Cancelled"].includes(reservation.status) && (
                  <p className="text-sm text-muted">
                    No further actions available.
                  </p>
                )}
              </div>

              <p className="mt-5 border-t border-white/10 pt-4 text-xs text-muted">
                Booking created: {formatDate(reservation.createdAt)}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default AdminReservations;
