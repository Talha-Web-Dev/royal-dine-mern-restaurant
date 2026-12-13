import React from "react";

const SectionHeading = ({ eyebrow, title, description, centered = true }) => {
  return (
    <div className={`mb-12 ${centered ? "text-center" : "text-left"}`}>
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-primary sm:text-sm">
        {eyebrow}
      </p>

      <h2 className="font-heading text-3xl font-bold leading-tight text-cream sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
