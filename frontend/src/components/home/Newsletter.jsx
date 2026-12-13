import React, { useState } from "react";
import { Mail } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section className="bg-dark-light py-20">
      <div className="container-custom text-center">
        <Mail size={38} className="mx-auto mb-5 text-primary" />
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">
          Stay Updated
        </p>
        <h2 className="font-heading text-3xl font-bold text-cream sm:text-4xl">
          Get News and Special Offers
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted">
          Subscribe to receive updates about seasonal menus, events, and exclusive offers.
        </p>
        <form className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email address"
            className="min-w-0 flex-1 rounded-md border border-white/15 bg-dark px-4 py-3 text-sm text-cream outline-none transition focus:border-primary"
          />
          <button type="submit" className="btn-primary justify-center">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
