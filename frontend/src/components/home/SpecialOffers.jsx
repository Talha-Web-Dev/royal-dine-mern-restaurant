import React from "react";

import { ArrowRight, Sparkles } from "lucide-react";

import { Link } from "react-router-dom";

const SpecialOffers = () => {
  return (
    <section className="bg-dark-light py-16 sm:py-20">
      <div className="container-custom">
        <div className="relative isolate overflow-hidden rounded-2xl border border-primary/40 bg-dark px-6 py-14 sm:px-12 sm:py-16 lg:px-20">
          <div className="absolute -right-12 -top-16 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

          <div className="absolute -bottom-20 left-1/3 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 text-primary">
                <Sparkles size={19} />

                <span className="text-xs font-bold uppercase tracking-[0.25em]">
                  A Special Invitation
                </span>
              </div>

              <h2 className="max-w-2xl font-heading text-4xl font-bold leading-tight text-cream sm:text-5xl">
                Make Your Next Meal
                <span className="block text-primary">
                  A Little More Special
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
                Explore our menu for chef-selected favorites and seasonal dining
                inspiration.
              </p>
            </div>

            <div>
              <Link to="/menu" className="btn-primary gap-2 whitespace-nowrap">
                Explore Offers
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
