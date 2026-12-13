import React from "react";

import { ArrowRight, CalendarDays } from "lucide-react";

import { Link } from "react-router-dom";

const ReservationCTA = () => {
  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32">
      <img
        src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=85"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-dark/85" />

      <div className="container-custom text-center">
        <CalendarDays size={42} className="mx-auto mb-6 text-primary" />

        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-primary sm:text-sm">
          Your Table Awaits
        </p>

        <h2 className="mx-auto max-w-3xl font-heading text-4xl font-bold leading-tight text-cream sm:text-5xl lg:text-6xl">
          Turn Ordinary Moments Into Special Memories
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-cream/75 sm:text-base">
          Planning a family dinner, a date night or a celebration? Let Royal
          Dine be part of your next special occasion.
        </p>

        <Link to="/reservation" className="btn-primary mt-9 gap-2">
          Reserve Your Table
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
};

export default ReservationCTA;
