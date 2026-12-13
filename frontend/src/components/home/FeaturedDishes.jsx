import React from "react";

import { ArrowRight, Star } from "lucide-react";

import { Link } from "react-router-dom";

import SectionHeading from "../common/SectionHeading";

import { featuredDishes } from "../../data/homeData";

const formatPrice = (price) => `Rs. ${price.toLocaleString("en-PK")}`;

const FeaturedDishes = () => {
  return (
    <section className="bg-dark py-20 sm:py-28">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Our Signature Menu"
          title="Favorites Worth Savoring"
          description="Discover a selection of dishes prepared with care and served fresh from our kitchen."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDishes.map((dish) => (
            <article
              key={dish.id}
              className="group overflow-hidden rounded-xl border border-white/10 bg-dark-light transition duration-300 hover:-translate-y-2 hover:border-primary/50"
            >
              <div className="relative overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold text-dark">
                  {dish.badge}
                </span>
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="text-xs uppercase tracking-wider text-primary">
                    {dish.category}
                  </span>

                  <span className="flex items-center gap-1 text-xs text-muted">
                    <Star
                      size={14}
                      className="text-primary"
                      fill="currentColor"
                    />
                    Chef's selection
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-semibold text-cream">
                  {dish.name}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-muted">
                  {dish.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-lg font-bold text-primary">
                    {formatPrice(dish.price)}
                  </span>

                  <Link
                    to="/menu"
                    aria-label={`View ${dish.name} in the menu`}
                    className="flex items-center gap-2 text-sm font-semibold text-cream transition hover:text-primary"
                  >
                    View Menu
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/menu" className="btn-outline gap-2">
            View Full Menu
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDishes;
