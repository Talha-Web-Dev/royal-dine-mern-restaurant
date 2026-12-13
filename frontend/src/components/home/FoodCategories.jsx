import React from "react";

import { ArrowUpRight } from "lucide-react";

import { Link } from "react-router-dom";

import SectionHeading from "../common/SectionHeading";

import { foodCategories } from "../../data/homeData";

const FoodCategories = () => {
  return (
    <section className="bg-dark-light py-20 sm:py-28">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Explore Our Menu"
          title="Something for Every Craving"
          description="From traditional favorites to modern classics, discover the flavors you love."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {foodCategories.map((category) => (
            <Link
              key={category.id}
              to={`/menu?category=${encodeURIComponent(category.name)}`}
              className="group relative isolate min-h-[320px] overflow-hidden rounded-xl border border-white/10"
            >
              <img
                src={
                  category.id === "pizza"
                    ? "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85"
                    : category.image
                }
                alt={category.name}
                loading="lazy"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-dark via-dark/35 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-heading text-2xl font-bold text-cream">
                    {category.name}
                  </h3>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary text-primary transition group-hover:bg-primary group-hover:text-dark">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                <p className="text-sm text-cream/75">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodCategories;
