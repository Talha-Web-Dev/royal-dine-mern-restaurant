import React from "react";

const PageHeader = ({ title, subtitle }) => {
  return (
    <section className="border-b border-white/10 bg-dark-light py-20 text-center">
      <div className="container-custom">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
          Royal Dine
        </p>

        <h1 className="font-heading text-4xl font-bold md:text-5xl">{title}</h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted">
          {subtitle}
        </p>
      </div>
    </section>
  );
};

export default PageHeader;
