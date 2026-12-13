import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const AboutHero = () => {
  return (
    <section className="relative min-h-[520px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="container-custom relative z-10 py-24">
        <div className="max-w-3xl">
          <p className="mb-4 uppercase tracking-[5px] text-secondary font-semibold">
            Welcome to Royal Dine
          </p>

          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white leading-tight">
            More Than Food,
            <span className="block text-primary">It's an Experience.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-gray-200 text-lg leading-8">
            Discover the perfect blend of exceptional flavors, warm hospitality,
            and unforgettable dining experiences. At Royal Dine, every meal
            tells a story.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/menu"
              className="btn-primary inline-flex items-center gap-2"
            >
              Explore Our Menu
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white px-6 py-3 text-white hover:bg-white hover:text-black transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
