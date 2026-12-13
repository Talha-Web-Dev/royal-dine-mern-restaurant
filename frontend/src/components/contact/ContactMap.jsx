const ContactMap = () => {
  const address = "Royal Dine Restaurant";

  return (
    <section className="container-custom pb-20">
      <div className="mb-8 text-center">
        <p className="font-semibold uppercase tracking-widest text-secondary">
          Find Us
        </p>

        <h2 className="mt-3 font-heading text-3xl font-bold text-primary">
          Visit Royal Dine
        </h2>
      </div>

      <div className="overflow-hidden rounded-2xl shadow-lg">
        <iframe
          title="Royal Dine Google Maps Location"
          src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
          width="100%"
          height="400"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
};

export default ContactMap;
