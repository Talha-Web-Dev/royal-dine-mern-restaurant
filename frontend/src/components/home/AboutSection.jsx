import React from "react";

import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Link } from "react-router-dom";

import SectionHeading from "../common/SectionHeading";

const AboutSection = () => {
  return (
    <section className="bg-dark py-20 sm:py-28">
      <div className="container-custom grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Image composition */}

        <div className="relative pb-8 pr-8">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=85"
            alt="Elegant fine dining table with beautifully presented food"
            loading="lazy"
            className="h-[420px] w-full rounded-xl object-cover sm:h-[540px]"
          />

          <div className="absolute -bottom-1 right-0 max-w-[220px] rounded-xl border border-primary/40 bg-dark-light p-5 shadow-xl sm:right-2">
            <p className="font-heading text-3xl font-bold text-primary">
              Royal Dine
            </p>

            <p className="mt-2 text-sm leading-6 text-muted">
              Where flavor meets hospitality.
            </p>
          </div>
        </div>

        {/* Content */}

        <div className="pt-6 lg:pt-0">
          <SectionHeading
            eyebrow="Our Story"
            title="More Than Just a Meal"
            description="We believe great food brings people together. Every dish should be an experience worth sharing."
            centered={false}
          />

          <p className="mb-8 text-sm leading-8 text-muted sm:text-base">
            At Royal Dine, our vision is to create a welcoming destination where
            thoughtful cooking, quality ingredients and attentive hospitality
            come together. Whether you're joining us for a family dinner or a
            special celebration, we want every visit to feel memorable.
          </p>

          <ul className="mb-9 space-y-4">
            {[
              "Carefully selected ingredients",
              "A welcoming dining atmosphere",
              "Thoughtful service and presentation",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm text-cream/90"
              >
                <CheckCircle2 size={20} className="shrink-0 text-primary" />

                {item}
              </li>
            ))}
          </ul>

          <Link to="/about" className="btn-primary gap-2">
            Discover Our Story
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
