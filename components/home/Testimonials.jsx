// React import unnecessary with automatic JSX runtime
import { FaStar } from "react-icons/fa";

/* Generate initials */
const getInitials = (name) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

/* Role Styles */
const roleStyles = {
  Buyer: "bg-blue-50 text-blue-600 border-blue-200",
  Seller: "bg-purple-50 text-purple-600 border-purple-200",
  Broker: "bg-green-50 text-green-600 border-green-200",
  Builder: "bg-orange-50 text-orange-600 border-orange-200",
  Investor: "bg-indigo-50 text-indigo-600 border-indigo-200",
};

/* Data */
const allTestimonials = [
  {
    name: "Rahul Sharma",
    city: "Jaipur",
    role: "Buyer",
    feedback:
      "Found a perfect residential plot in Jagatpura. Smooth experience and verified listings.",
    rating: 5,
  },
  {
    name: "Neha Jain",
    city: "Kota",
    role: "Investor",
    feedback:
      "Great platform for commercial investments. High ROI options and genuine deals.",
    rating: 5,
  },
  {
    name: "Amit Verma",
    city: "Ajmer",
    role: "Builder",
    feedback:
      "Got industrial land near highway. Perfect for expansion. Support team was responsive.",
    rating: 4,
  },
  {
    name: "Suresh Meena",
    city: "Jaipur",
    role: "Broker",
    feedback:
      "PlotPatta helped me connect with serious buyers quickly. Very useful platform.",
    rating: 5,
  },
  {
    name: "Vikas Agarwal",
    city: "Jaipur",
    role: "Builder",
    feedback:
      "PlotPatta helped us list our project and connect with genuine buyers in Jaipur. The inquiries were high-quality and the process was smooth and transparent.",
    rating: 4,
  },
];

const Testimonials = ({ selectedCity = "All" }) => {
  const normalizedCity = selectedCity?.toLowerCase().trim() || "all";

  const filtered =
    normalizedCity === "all"
      ? allTestimonials
      : allTestimonials.filter((t) =>
          t.city.toLowerCase().includes(normalizedCity)
        );

  return (
    <section className="mt-10 mb-14 px-2 sm:mt-10 bg-gradient-to-b from-gray-50 to-white pt-6 pb-10 rounded-2xl">
      <div className="container mx-auto px-3 lg:px-20">
        
        {/* Heading */}
        <div className="px-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 inline-block">
            Trusted by Buyers, Brokers & Builders
            <span className="block w-12 h-1 bg-indigo-600 rounded-full mt-2"></span>
          </h2>

          <p className="mt-3 text-gray-600 text-base max-w-md leading-relaxed">
            Real experiences from people using PlotPatta in{" "}
            <span className="font-semibold text-gray-800">
              {selectedCity}
            </span>.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7 mt-10 px-2">
          {filtered.map((item, index) => {
            const roleColor =
              item.role === "Buyer"
                ? "bg-blue-500"
                : item.role === "Broker"
                ? "bg-green-500"
                : item.role === "Builder"
                ? "bg-orange-500"
                : item.role === "Investor"
                ? "bg-indigo-500"
                : "bg-gray-400";

            return (
              <div
                key={index}
                className="group relative bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden"
              >
                {/* Top Accent */}
                <div className={`absolute top-0 left-0 w-full h-[4px] ${roleColor}`} />

                {/* Header */}
                <div className="flex items-center gap-4">
                 <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gray-100 text-gray-700 font-semibold text-base border border-gray-300 shadow-sm">
  {getInitials(item.name)}
</div>

                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-gray-900">
                      {item.name}
                    </h3>

                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <p className="text-sm text-gray-500">
                        {item.city}
                      </p>

                      <span
                        className={`text-xs px-2 py-[4px] rounded-full border font-medium ${roleStyles[item.role]}`}
                      >
                        {item.role}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-4">
                  <div className="flex gap-1 text-yellow-400 text-base">
                    {[...Array(item.rating)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">
                    ({item.rating}.0 rating)
                  </span>
                </div>

                {/* Feedback */}
                <div className="mt-5 relative">
                  <span className="text-4xl text-gray-200 absolute -top-4 left-0">
                    “
                  </span>

                  <p className="text-base text-gray-600 leading-relaxed pl-5">
                    {item.feedback}
                  </p>
                </div>

                {/* Footer */}
                <div className="mt-6">
                  <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
                    Verified User
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {!filtered.length && (
          <p className="text-center text-base text-gray-500 mt-6">
            No reviews available for {selectedCity}.
          </p>
        )}
      </div>
    </section>
  );
};

export default Testimonials;


