import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ChevronDown,
  ShoppingBag,
  CreditCard,
  CalendarDays,
  Truck,
  MessageCircle,
} from "lucide-react";
import PageHeader from "../components/common/PageHeader";

const faqData = [
  {
    category: "Orders",
    icon: ShoppingBag,
    questions: [
      {
        question: "How can I place an order?",
        answer:
          "Visit our Menu page, select your favorite dishes, add them to your cart, and proceed to checkout.",
      },
      {
        question: "Can I modify or cancel my order?",
        answer:
          "Please contact our restaurant as soon as possible. Changes or cancellations depend on the order preparation status.",
      },
      {
        question: "How can I track my order?",
        answer:
          "Log in to your customer account and visit My Orders to check the latest order status.",
      },
    ],
  },
  {
    category: "Payments",
    icon: CreditCard,
    questions: [
      {
        question: "What payment methods do you accept?",
        answer:
          "Available payment methods are displayed during checkout. Contact our team if you need assistance.",
      },
      {
        question: "Is online payment secure?",
        answer:
          "We aim to protect customer information and use secure payment practices for supported payment methods.",
      },
    ],
  },
  {
    category: "Reservations",
    icon: CalendarDays,
    questions: [
      {
        question: "How can I reserve a table?",
        answer:
          "Visit our Reservation page, complete the reservation form, and submit your preferred date and time.",
      },
      {
        question: "Can I change my reservation?",
        answer:
          "Yes. Contact our restaurant with your reservation details so our team can assist you.",
      },
    ],
  },
  {
    category: "Delivery",
    icon: Truck,
    questions: [
      {
        question: "Do you offer home delivery?",
        answer:
          "Delivery availability depends on your location. Please contact our restaurant to confirm service in your area.",
      },
      {
        question: "How long does delivery take?",
        answer:
          "Delivery time depends on your location, order size, and restaurant activity. Our team can provide an estimated time.",
      },
    ],
  },
];

const FAQ = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openQuestion, setOpenQuestion] = useState(null);

  const categories = ["All", ...faqData.map((item) => item.category)];

  const filteredFAQs = useMemo(() => {
    return faqData
      .filter(
        (group) =>
          activeCategory === "All" || group.category === activeCategory,
      )
      .map((group) => ({
        ...group,
        questions: group.questions.filter(
          (item) =>
            item.question.toLowerCase().includes(search.toLowerCase()) ||
            item.answer.toLowerCase().includes(search.toLowerCase()),
        ),
      }))
      .filter((group) => group.questions.length > 0);
  }, [search, activeCategory]);

  const toggleQuestion = (id) => {
    setOpenQuestion((current) => (current === id ? null : id));
  };

  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about Royal Dine."
      />

      <section className="container-custom py-16">
        {/* Search */}
        <div className="mx-auto mb-12 max-w-2xl">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-dark-light px-5 py-4">
            <Search className="text-primary" size={21} />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenQuestion(null);
              }}
              placeholder="Search your question..."
              className="w-full bg-transparent text-white outline-none placeholder:text-muted"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setOpenQuestion(null);
              }}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-primary text-dark"
                  : "border border-white/10 bg-dark-light text-muted hover:border-primary hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ Groups */}
        <div className="mx-auto max-w-4xl space-y-10">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((group) => {
              const CategoryIcon = group.icon;

              return (
                <div key={group.category}>
                  <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-primary/10 p-3">
                      <CategoryIcon className="text-primary" size={22} />
                    </div>
                    <h2 className="font-heading text-2xl text-primary">
                      {group.category}
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {group.questions.map((item, index) => {
                      const id = `${group.category}-${index}`;
                      const isOpen = openQuestion === id;

                      return (
                        <div
                          key={id}
                          className="overflow-hidden rounded-xl border border-white/10 bg-dark-light"
                        >
                          <button
                            type="button"
                            onClick={() => toggleQuestion(id)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 p-5 text-left"
                          >
                            <span className="font-semibold text-white">
                              {item.question}
                            </span>

                            <ChevronDown
                              size={20}
                              className={`shrink-0 text-primary transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {isOpen && (
                            <div className="border-t border-white/10 px-5 py-4 leading-7 text-muted">
                              {item.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-16 text-center">
              <Search className="mx-auto mb-4 text-muted" size={36} />
              <h3 className="text-xl font-semibold text-white">
                No questions found
              </h3>
              <p className="mt-2 text-muted">
                Try another search term or select a different category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Support CTA */}
      <section className="bg-dark-light py-16">
        <div className="container-custom text-center">
          <MessageCircle size={42} className="mx-auto mb-5 text-primary" />

          <h2 className="font-heading text-3xl text-white">
            Still Have Questions?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-muted">
            Our team is ready to help. Get in touch with us for additional
            information and support.
          </p>

          <Link
            to="/contact"
            className="btn-primary mt-7 inline-flex items-center gap-2"
          >
            Contact Support
          </Link>
        </div>
      </section>
    </>
  );
};

export default FAQ;
