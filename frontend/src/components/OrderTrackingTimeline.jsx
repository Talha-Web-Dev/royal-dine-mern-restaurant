import {
  CheckCircle2,
  Clock,
  ChefHat,
  PackageCheck,
  Truck,
  XCircle,
  AlertCircle,
} from "lucide-react";

const steps = [
  {
    status: "Pending",
    label: "Order Received",
    description: "We have received your order.",
    icon: Clock,
  },
  {
    status: "Confirmed",
    label: "Order Confirmed",
    description: "Your order has been confirmed.",
    icon: CheckCircle2,
  },
  {
    status: "Preparing",
    label: "Preparing Food",
    description: "Our chefs are preparing your food.",
    icon: ChefHat,
  },
  {
    status: "Ready",
    label: "Ready for Delivery",
    description: "Your food is ready.",
    icon: PackageCheck,
  },
  {
    status: "Delivered",
    label: "Delivered",
    description: "Your order has been delivered.",
    icon: Truck,
  },
];

const OrderTrackingTimeline = ({ status }) => {
  // Cancelled order
  if (status === "Cancelled") {
    return (
      <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6">
        <div className="flex items-center gap-3 text-red-400">
          <XCircle size={30} />

          <div>
            <h3 className="font-semibold text-lg">Order Cancelled</h3>

            <p className="text-sm mt-1">
              This order will not continue through the delivery process.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const currentIndex = steps.findIndex((step) => step.status === status);

  // Unknown order status
  if (currentIndex === -1) {
    return (
      <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-5">
        <div className="flex items-center gap-3 text-yellow-400">
          <AlertCircle size={24} />

          <div>
            <h3 className="font-semibold">Order Status Unavailable</h3>

            <p className="text-sm mt-1">
              Current status: {status || "Unknown"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-light border border-white/10 rounded-xl p-6">
      <div className="flex justify-between items-center mb-7">
        <h2 className="text-xl font-semibold">Order Progress</h2>

        <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
          {status}
        </span>
      </div>

      <div className="space-y-6">
        {steps.map((step, index) => {
          const Icon = step.icon;

          const completed = currentIndex >= index;
          const current = currentIndex === index;

          return (
            <div key={step.status} className="flex gap-4">
              {/* Timeline Icon and Line */}
              <div className="flex flex-col items-center">
                <div
                  className={`rounded-full p-3 transition ${
                    completed
                      ? "bg-primary text-dark"
                      : "bg-white/10 text-muted"
                  } ${current ? "ring-4 ring-primary/20" : ""}`}
                >
                  <Icon size={21} />
                </div>

                {index !== steps.length - 1 && (
                  <div
                    className={`w-0.5 h-10 ${
                      currentIndex > index ? "bg-primary" : "bg-white/10"
                    }`}
                  />
                )}
              </div>

              {/* Timeline Content */}
              <div className="pt-2 pb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <p
                    className={
                      completed ? "font-semibold text-primary" : "text-muted"
                    }
                  >
                    {step.label}
                  </p>

                  {completed && (
                    <CheckCircle2 size={15} className="text-primary" />
                  )}
                </div>

                <p className="text-xs text-muted mt-1">{step.description}</p>

                {current && (
                  <p className="text-xs text-primary mt-2 font-semibold">
                    Your order is currently at this stage.
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTrackingTimeline;
