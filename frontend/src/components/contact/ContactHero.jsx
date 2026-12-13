import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const ContactHero = () => {
  return (
    <section className="relative overflow-hidden bg-primary py-24">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=85"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      <div className="container-custom relative z-10 text-center">
        <p className="font-semibold uppercase tracking-[5px] text-secondary">
          Get In Touch
        </p>

        <h1 className="mt-4 font-heading text-4xl font-bold text-white md:text-6xl">
          Contact Royal Dine
        </h1>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-200">
          Have a question, suggestion, or special request? We would love to hear
          from you. Get in touch with our team and let us make your experience
          special.
        </p>

        <Link
          to="/menu"
          className="btn-primary mt-8 inline-flex items-center gap-2"
        >
          Explore Our Menu
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
};

export default ContactHero;
