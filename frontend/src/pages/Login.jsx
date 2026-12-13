import React from "react";

import { Link } from "react-router-dom";

import PageHeader from "../components/common/PageHeader";

const Login = () => {
  return (
    <>
      <PageHeader
        title="Welcome Back"
        subtitle="Sign in to your Royal Dine account."
      />

      <section className="container-custom py-20 text-center">
        <h2 className="font-heading text-3xl text-primary">Customer Login</h2>

        <p className="mt-5 text-muted">
          Secure authentication will be implemented in Phase 8.
        </p>

        <p className="mt-6 text-muted">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-primary hover:underline"
          >
            Register here
          </Link>
        </p>
      </section>
    </>
  );
};

export default Login;
