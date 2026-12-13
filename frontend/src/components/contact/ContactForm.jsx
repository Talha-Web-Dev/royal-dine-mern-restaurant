import { useState } from "react";
import { Send, LoaderCircle } from "lucide-react";
import { submitContactMessage } from "../../services/contactService";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const ContactForm = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await submitContactMessage(form);

      setSuccess(
        response.message || "Your message has been sent successfully!",
      );
      setForm(initialForm);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to send your message. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white";

  return (
    <section className="container-custom py-16">
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Form Introduction */}
        <div>
          <p className="font-semibold uppercase tracking-widest text-secondary">
            Send Us a Message
          </p>

          <h2 className="mt-3 font-heading text-3xl font-bold text-primary md:text-4xl">
            We'd Love to Hear From You
          </h2>

          <p className="mt-5 leading-8 text-muted">
            Whether you have questions about our menu, reservations, orders, or
            services, our team is ready to help. Complete the form and we will
            get back to you.
          </p>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-gray-200 p-6 shadow-lg dark:border-gray-700 md:p-8"
        >
          {success && (
            <div
              role="status"
              className="rounded-lg bg-green-100 p-4 text-green-700"
            >
              {success}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-lg bg-red-100 p-4 text-red-700"
            >
              {error}
            </div>
          )}

          <div>
            <label className="mb-2 block font-medium text-primary">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              maxLength={80}
              required
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium text-primary">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@email.com"
                maxLength={120}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-primary">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+92 300 1234567"
                maxLength={25}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium text-primary">
              Subject *
            </label>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="How can we help you?"
              maxLength={120}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-primary">
              Message *
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="5"
              placeholder="Write your message here..."
              maxLength={2000}
              required
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle className="animate-spin" size={18} />
                Sending...
              </>
            ) : (
              <>
                <Send size={18} />
                Send Message
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
