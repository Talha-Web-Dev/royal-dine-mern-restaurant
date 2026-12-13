
import { useCallback, useEffect, useState } from "react";
import {
  Search,
  Mail,
  MailOpen,
  MessageSquare,
  Archive,
  Trash2,
  Eye,
  RefreshCw,
  X,
  LoaderCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  getContactMessages,
  getContactMessageStats,
  getContactMessageById,
  updateContactMessageStatus,
  deleteContactMessage,
} from "../../services/contactService";

const statusStyles = {
  new: "bg-blue-500/10 text-blue-400",
  read: "bg-yellow-500/10 text-yellow-400",
  replied: "bg-green-500/10 text-green-400",
  archived: "bg-gray-500/10 text-gray-400",
};

const statCards = [
  { key: "total", label: "Total Messages", icon: MessageSquare },
  { key: "new", label: "New Messages", icon: Mail },
  { key: "read", label: "Read Messages", icon: MailOpen },
  { key: "replied", label: "Replied", icon: Archive },
];

const AdminContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    read: 0,
    replied: 0,
    archived: 0,
  });

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const [selectedMessage, setSelectedMessage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [messageResponse, statsResponse] = await Promise.all([
        getContactMessages({
          search,
          status,
          page,
          limit: 10,
        }),
        getContactMessageStats(),
      ]);

      setMessages(messageResponse.data || []);
      setPages(messageResponse.pagination?.pages || 1);
      setStats(statsResponse.data || {});
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load contact messages."
      );
    } finally {
      setLoading(false);
    }
  }, [search, status, page]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openMessage = async (id) => {
    try {
      setActionLoading(true);

      const response = await getContactMessageById(id);

      setSelectedMessage(response.data);

      // Automatically mark newly opened messages as read
      if (response.data.status === "new") {
        await updateContactMessageStatus(id, "read");
        setSelectedMessage((prev) => ({
          ...prev,
          status: "read",
        }));
        await loadData();
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to open message."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      setActionLoading(true);

      const response = await updateContactMessageStatus(
        id,
        newStatus
      );

      setSelectedMessage((prev) =>
        prev?._id === id
          ? { ...prev, status: response.data.status }
          : prev
      );

      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update message status."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);

      await deleteContactMessage(id);

      setSelectedMessage(null);
      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete message."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleString();

  return (
    <div className="min-h-screen bg-dark p-4 md:p-8">
      <div className="container-custom">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold text-primary">
              Contact Messages
            </h1>
            <p className="mt-2 text-muted">
              Manage messages received from your customers.
            </p>
          </div>

          <button
            onClick={loadData}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-dark-light px-4 py-3 text-white hover:bg-gray-700"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.key}
                className="rounded-xl border border-white/10 bg-dark-light p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted">
                    {item.label}
                  </p>

                  <Icon className="text-secondary" size={25} />
                </div>

                <h2 className="mt-4 text-3xl font-bold text-primary">
                  {stats[item.key] ?? 0}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col gap-4 rounded-xl border border-white/10 bg-dark-light p-4 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              type="search"
              placeholder="Search name, email or subject..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-white/10 bg-dark py-3 pl-10 pr-4 text-white outline-none focus:border-secondary"
            />
          </div>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-white/10 bg-dark px-4 py-3 text-white outline-none"
          >
            <option value="">All Messages</option>
            <option value="new">New</option>
            <option value="read">Read</option>
            <option value="replied">Replied</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        {/* Error */}
        {error && (
          <div role="alert" className="mb-5 rounded-lg bg-red-500/10 p-4 text-red-400">
            {error}
            <button
              onClick={() => setError("")}
              className="ml-3 underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Messages Table */}
        <div className="overflow-hidden rounded-xl border border-white/10 bg-dark-light">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="border-b border-white/10 bg-dark">
                <tr className="text-sm text-muted">
                  <th className="p-4">Customer</th>
                  <th className="p-4">Subject</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="p-10 text-center text-muted">
                      <LoaderCircle className="mx-auto animate-spin" />
                      <p className="mt-3">Loading messages...</p>
                    </td>
                  </tr>
                ) : messages.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-10 text-center text-muted">
                      No contact messages found.
                    </td>
                  </tr>
                ) : (
                  messages.map((message) => (
                    <tr
                      key={message._id}
                      className="border-b border-white/5 transition hover:bg-white/5"
                    >
                      <td className="p-4">
                        <p className="font-semibold text-primary">
                          {message.name}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {message.email}
                        </p>
                      </td>

                      <td className="p-4 text-primary">
                        {message.subject}
                      </td>

                      <td className="p-4 text-sm text-muted">
                        {formatDate(message.createdAt)}
                      </td>

                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                            statusStyles[message.status] ||
                            statusStyles.new
                          }`}
                        >
                          {message.status}
                        </span>
                      </td>

                      <td className="p-4">
                        <button
                          onClick={() => openMessage(message._id)}
                          className="rounded-lg bg-primary/10 p-2 text-secondary hover:bg-primary/20"
                          title="View message"
                        >
                          <Eye size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-white/10 p-4">
            <p className="text-sm text-muted">
              Page {page} of {pages}
            </p>

            <div className="flex gap-2">
              <button
                disabled={page <= 1 || loading}
                onClick={() => setPage((prev) => prev - 1)}
                className="rounded-lg border border-white/10 p-2 text-white disabled:opacity-30"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                disabled={page >= pages || loading}
                onClick={() => setPage((prev) => prev + 1)}
                className="rounded-lg border border-white/10 p-2 text-white disabled:opacity-30"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Message Details Modal */}
        {selectedMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-dark-light p-6 shadow-2xl">

              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-primary">
                  Message Details
                </h2>

                <button
                  onClick={() => setSelectedMessage(null)}
                  className="rounded-lg p-2 text-muted hover:bg-white/10"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="space-y-5">
                <div>
                  <p className="text-sm text-muted">Customer Name</p>
                  <p className="mt-1 font-semibold text-primary">
                    {selectedMessage.name}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted">Email</p>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="mt-1 block text-secondary"
                  >
                    {selectedMessage.email}
                  </a>
                </div>

                <div>
                  <p className="text-sm text-muted">Phone</p>
                  <p className="mt-1 text-primary">
                    {selectedMessage.phone || "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted">Subject</p>
                  <p className="mt-1 font-semibold text-primary">
                    {selectedMessage.subject}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted">Message</p>
                  <p className="mt-2 whitespace-pre-wrap rounded-lg bg-dark p-4 leading-7 text-primary">
                    {selectedMessage.message}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted">Received</p>
                  <p className="mt-1 text-primary">
                    {formatDate(selectedMessage.createdAt)}
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-muted">
                    Update Message Status
                  </label>

                  <select
                    value={selectedMessage.status}
                    disabled={actionLoading}
                    onChange={(e) =>
                      handleStatusChange(
                        selectedMessage._id,
                        e.target.value
                      )
                    }
                    className="w-full rounded-lg border border-white/10 bg-dark p-3 text-white outline-none"
                  >
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="replied">Replied</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                      `Re: ${selectedMessage.subject}`
                    )}`}
                    className="rounded-lg bg-primary px-5 py-3 text-white hover:opacity-90"
                  >
                    Reply by Email
                  </a>

                  <button
                    onClick={() => handleDelete(selectedMessage._id)}
                    disabled={actionLoading}
                    className="flex items-center gap-2 rounded-lg bg-red-500/10 px-5 py-3 text-red-400 hover:bg-red-500/20 disabled:opacity-50"
                  >
                    <Trash2 size={18} />
                    Delete Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminContactMessages;
