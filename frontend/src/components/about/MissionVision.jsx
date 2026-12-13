import { Target, Eye } from "lucide-react";

const MissionVision = () => {
  return (
    <section className="bg-gray-100 py-20 dark:bg-dark">
      <div className="container-custom">
        <div className="mb-12 text-center">
          <p className="uppercase tracking-widest text-secondary font-semibold">
            What Drives Us
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-primary md:text-4xl">
            Our Mission & Vision
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-md dark:bg-gray-800">
            <Target size={42} className="text-secondary" />
            <h3 className="mt-5 text-2xl font-bold text-primary">
              Our Mission
            </h3>
            <p className="mt-4 leading-8 text-gray-600 dark:text-gray-300">
              To serve delicious, high-quality food while providing exceptional
              hospitality and creating memorable experiences for every guest.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-md dark:bg-gray-800">
            <Eye size={42} className="text-secondary" />
            <h3 className="mt-5 text-2xl font-bold text-primary">Our Vision</h3>
            <p className="mt-4 leading-8 text-gray-600 dark:text-gray-300">
              To become a trusted restaurant destination known for outstanding
              food, innovation, customer satisfaction, and welcoming dining
              experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
