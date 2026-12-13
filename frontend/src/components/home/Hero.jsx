import React from "react";

import { ArrowRight, CalendarDays, Star } from "lucide-react";

import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-dark">
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=90"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-dark via-dark/85 to-dark/35" />

      <div className="container-custom flex min-h-[680px] items-center py-24 sm:min-h-[760px]">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-primary/40 bg-dark/50 px-4 py-2 text-primary">
            <Star size={15} fill="currentColor" />

            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Welcome to Royal Dine
            </span>
          </div>

          <h1 className="font-heading text-5xl font-bold leading-[1.1] text-cream sm:text-6xl lg:text-8xl">
            Good Food.
            <span className="block text-primary">Great Moments.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-cream/75 sm:text-lg">
            Discover exceptional flavors, carefully crafted dishes and warm
            hospitality in an atmosphere designed for memorable moments.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/menu" className="btn-primary gap-2">
              Explore Our Menu
              <ArrowRight size={18} />
            </Link>

            <Link to="/reservation" className="btn-outline gap-2">
              <CalendarDays size={18} />
              Reserve a Table
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/20 pt-7 text-sm text-cream/80">
            <div>
              <span className="block font-heading text-2xl font-bold text-primary">
                Fresh
              </span>
              <span>Quality Ingredients</span>
            </div>

            <div>
              <span className="block font-heading text-2xl font-bold text-primary">
                Crafted
              </span>
              <span>With Passion</span>
            </div>

            <div>
              <span className="block font-heading text-2xl font-bold text-primary">
                Memorable
              </span>
              <span>Dining Experiences</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
