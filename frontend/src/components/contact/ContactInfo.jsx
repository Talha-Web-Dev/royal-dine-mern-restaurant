import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactDetails = [
  {
    icon: MapPin,
    title: "Our Location",
    value: "Add Your Restaurant Address",
    description: "Visit us and enjoy a wonderful dining experience.",
  },
  {
    icon: Phone,
    title: "Phone Number",
    value: "+92 XXX XXXXXXX",
    description: "Contact our team for assistance.",
  },
  {
    icon: Mail,
    title: "Email Address",
    value: "info@royaldine.com",
    description: "Send us your questions and feedback.",
  },
  {
    icon: Clock,
    title: "Opening Hours",
    value: "Monday - Sunday",
    description: "Add your actual restaurant opening hours.",
  },
];

const ContactInfo = () => {
  return (
    <section className="container-custom py-16">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {contactDetails.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-200 p-6 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-lg dark:border-gray-700"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Icon size={30} className="text-secondary" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-primary">
                {item.title}
              </h3>

              <p className="mt-2 break-words font-semibold text-secondary">
                {item.value}
              </p>

              <p className="mt-3 text-sm leading-6 text-muted">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ContactInfo;
