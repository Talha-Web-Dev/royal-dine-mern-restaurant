import React from "react";

import { Link } from "react-router-dom";

import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <section className="container-custom flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="font-heading text-8xl font-bold text-primary md:text-9xl">
        404
      </h1>

      <h2 className="mt-6 font-heading text-3xl font-bold">
        Oops! Page Not Found
      </h2>

      <p className="mt-5 max-w-md leading-7 text-muted">
        The page you're looking for doesn't exist or may have been moved.
      </p>

      <Link to="/" className="btn-primary mt-8 gap-2">
        <ArrowLeft size={18} />
        Back to Home
      </Link>
    </section>
  );
};

export default NotFound;
