import { ChefHat, Clock, Sparkles, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: ChefHat,
    title: "Expert Chefs",
    description:
      "Our culinary team prepares every dish with skill and attention.",
  },
  {
    icon: Sparkles,
    title: "Fresh Ingredients",
    description: "We value quality ingredients and carefully prepared meals.",
  },
  {
    icon: Clock,
    title: "Timely Service",
    description: "We respect your time and aim to provide efficient service.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description:
      "Your comfort and satisfaction are at the heart of our service.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="container-custom py-20">
      <div className="mb-12 text-center">
        <p className="font-semibold uppercase tracking-widest text-secondary">
          The Royal Difference
        </p>
        <h2 className="mt-3 font-heading text-3xl font-bold text-primary md:text-4xl">
          Why Choose Royal Dine?
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div
              key={index}
              className="rounded-2xl border border-gray-200 p-7 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-gray-700"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Icon size={32} className="text-secondary" />
              </div>

              <h3 className="mt-5 text-xl font-bold text-primary">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500 dark:text-gray-300">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WhyChooseUs;
