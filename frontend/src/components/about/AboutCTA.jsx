import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const AboutCTA = () => {
  return (
    <section className="container-custom py-20">
      <div className="rounded-3xl bg-primary px-6 py-16 text-center md:px-16">
        <p className="font-semibold uppercase tracking-widest text-secondary">
          Your Table Awaits
        </p>

        <h2 className="mt-4 font-heading text-3xl font-bold text-white md:text-5xl">
          Experience the Royal Taste
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-200">
          Join us for delicious food, welcoming hospitality, and an
          unforgettable dining experience.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/menu"
            className="btn-primary inline-flex items-center gap-2"
          >
            Order Now <ArrowRight size={18} />
          </Link>

          <Link
            to="/reservation"
            className="rounded-lg border border-white px-6 py-3 text-white transition hover:bg-white hover:text-primary"
          >
            Book a Table
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutCTA;
