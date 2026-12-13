import React from "react";

import { Link } from "react-router-dom";

import PageHeader from "../components/common/PageHeader";

const Register = () => {
  return (
    <>
      <PageHeader
        title="Create an Account"
        subtitle="Join Royal Dine and enjoy a personalized dining experience."
      />

      <section className="container-custom py-20 text-center">
        <h2 className="font-heading text-3xl text-primary">
          Customer Registration
        </h2>

        <p className="mt-5 text-muted">
          Our registration system will be implemented in Phase 8.
        </p>

        <p className="mt-6 text-muted">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-primary hover:underline"
          >
            Login here
          </Link>
        </p>
      </section>
    </>
  );
};

export default Register;
