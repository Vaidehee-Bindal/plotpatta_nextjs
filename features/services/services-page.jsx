"use client";

import { Scale, Banknote, Home, Building2, Compass } from "lucide-react";
import { Link } from "@/components/shared/navigation";

export default function Services() {
  const services = [
    {
      title: "Legal Consultation",
      description:
        "Get expert legal advice for property verification, agreements, and RERA compliance. We ensure your investments are safe and transparent.",
      icon: <Scale className="w-10 h-10 text-green-600" />,
    },
    {
      title: "Valuation",
      description:
        "Accurate property valuation services to help you understand the true market worth of your land or plot before buying or selling.",
      icon: <Banknote className="w-10 h-10 text-indigo-600" />,
    },
    {
      title: "Loan & Mortgage",
      description:
        "Hassle-free property loans and mortgage solutions with tie-ups from leading banks to turn your dreams into reality.",
      icon: <Home className="w-10 h-10 text-blue-600" />,
    },
    {
      title: "Architecture & Construction",
      description:
        "End-to-end planning, designing, and construction services tailored to your vision and lifestyle.",
      icon: <Building2 className="w-10 h-10 text-orange-600" />,
    },
    {
      title: "Vaastu & Interior",
      description:
        "Enhance positivity and harmony with Vaastu-compliant designs and modern interior solutions for your home or office.",
      icon: <Compass className="w-10 h-10 text-purple-600" />,
    },
  ];

  return (
    <>
<div className="max-w-7xl mx-auto px-6 pt-16 md:pt-20 mt-0 mb-8 pb-4">
      {/* Page Header */}
      <div className="text-center mb-8 md:mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-green-700 mb-1">
          Our Services
        </h2>
        <p className="text-sm md:text-base text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Comprehensive solutions to guide you at every step of your property journey.  
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md border hover:shadow-xl transition p-8 flex flex-col items-center text-center"
          >
            <div className="mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-10 text-center">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          Need a custom solution?
        </h1>
        <p className="text-gray-600 mb-6">
          Our experts are ready to help you with tailored services for your property needs.
        </p>
    <Link
  to="/contact"
  className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md font-medium transition"
>
  Contact Us
</Link>
      </div>
    </div>
    </>
  );
}







