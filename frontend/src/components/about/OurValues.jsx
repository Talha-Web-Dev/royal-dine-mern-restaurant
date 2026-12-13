const values = [
  {
    number: "01",
    title: "Quality",
    description: "We focus on quality in every dish we serve.",
  },
  {
    number: "02",
    title: "Hospitality",
    description: "Every guest deserves a warm welcome.",
  },
  {
    number: "03",
    title: "Integrity",
    description: "We believe in honesty and responsible service.",
  },
  {
    number: "04",
    title: "Innovation",
    description: "We continuously improve our dining experience.",
  },
];

const OurValues = () => {
  return (
    <section className="bg-gray-100 py-20 dark:bg-gray-900">
      <div className="container-custom">
        <div className="mb-12 text-center">
          <p className="font-semibold uppercase tracking-widest text-secondary">
            What We Believe
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-primary md:text-4xl">
            Our Core Values
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.number}
              className="rounded-xl bg-white p-7 shadow-sm dark:bg-gray-800"
            >
              <span className="text-4xl font-bold text-secondary">
                {value.number}
              </span>

              <h3 className="mt-5 text-xl font-bold text-primary">
                {value.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-500 dark:text-gray-300">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurValues;
