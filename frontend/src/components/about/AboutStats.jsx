const stats = [
  { number: "50+", label: "Menu Dishes" },
  { number: "1000+", label: "Happy Customers" },
  { number: "20+", label: "Expert Staff" },
  { number: "100%", label: "Commitment to Quality" },
];

const AboutStats = () => {
  return (
    <section className="bg-primary py-16">
      <div className="container-custom grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <h3 className="text-3xl font-bold text-white md:text-5xl">
              {stat.number}
            </h3>
            <p className="mt-3 text-sm text-gray-200 md:text-base">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutStats;
