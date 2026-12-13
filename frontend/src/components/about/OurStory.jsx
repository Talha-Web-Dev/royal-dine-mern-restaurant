import { Award, Heart, Utensils } from "lucide-react";

const OurStory = () => {
  return (
    <section className="container-custom py-20">
      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* Images */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=85"
            alt="Royal Dine restaurant dining experience"
            className="h-[450px] w-full rounded-2xl object-cover shadow-xl"
          />

          <div className="absolute -bottom-6 -right-4 rounded-xl bg-primary p-6 shadow-lg md:-right-6">
            <p className="text-3xl font-bold text-white">Royal</p>
            <p className="text-sm text-white">Taste & Hospitality</p>
          </div>
        </div>

        {/* Content */}
        <div>
          <p className="font-semibold uppercase tracking-widest text-secondary">
            Our Story
          </p>

          <h2 className="mt-3 font-heading text-3xl font-bold text-primary md:text-4xl">
            A Passion for Great Food and Hospitality
          </h2>

          <p className="mt-6 leading-8 text-gray-600 dark:text-gray-300">
            Royal Dine was created with a simple vision: to bring people
            together through delicious food and memorable dining experiences.
          </p>

          <p className="mt-4 leading-8 text-gray-600 dark:text-gray-300">
            We believe that dining is more than just eating. It is about
            enjoying quality ingredients, carefully prepared dishes, friendly
            service, and an atmosphere where everyone feels welcome.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <Utensils className="mb-2 text-secondary" size={30} />
              <h3 className="font-bold text-primary">Quality Food</h3>
              <p className="mt-1 text-sm text-gray-500">
                Carefully prepared dishes.
              </p>
            </div>

            <div>
              <Heart className="mb-2 text-secondary" size={30} />
              <h3 className="font-bold text-primary">Our Passion</h3>
              <p className="mt-1 text-sm text-gray-500">
                Made with care and love.
              </p>
            </div>

            <div>
              <Award className="mb-2 text-secondary" size={30} />
              <h3 className="font-bold text-primary">Excellence</h3>
              <p className="mt-1 text-sm text-gray-500">
                A commitment to quality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
