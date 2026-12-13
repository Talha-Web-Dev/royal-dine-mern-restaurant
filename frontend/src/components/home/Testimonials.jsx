import React from "react";

import { Star, Quote } from "lucide-react";

import SectionHeading from "../common/SectionHeading";

import { testimonials } from "../../data/homeData";

const Testimonials = () => {
  return (
    <section className="bg-dark py-20 sm:py-28">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Guest Experiences"
          title="Kind Words Around the Table"
          description="Great hospitality is about how every guest feels, from the first welcome to the last bite."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-xl border border-white/10 bg-dark-light p-7 transition duration-300 hover:border-primary/40 sm:p-8"
            >
              <Quote size={32} className="mb-6 text-primary/70" />

              <div
                className="mb-5 flex gap-1 text-primary"
                aria-label="Decorative five-star rating"
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              <blockquote className="flex-1 text-sm leading-7 text-cream/80">
                "{review.quote}"
              </blockquote>

              <div className="mt-7 border-t border-white/10 pt-5">
                <h3 className="font-semibold text-cream">{review.name}</h3>

                <p className="mt-1 text-xs text-muted">{review.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
