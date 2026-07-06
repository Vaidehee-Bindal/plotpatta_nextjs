import { Scale, Banknote, Home, Building2, Compass } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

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
    <Helmet>
  <title>Our Services | PlotPatta Property Platform Solutions</title>

  <meta
    name="description"
    content="Explore the services offered by PlotPatta, designed to simplify plot discovery, property listings, and connections between buyers, sellers, and brokers."
  />

  <link rel="canonical" href="https://plotpatta.com/services" />

  {/* Open Graph */}
  <meta
    property="og:title"
    content="Our Services | PlotPatta Property Platform Solutions"
  />
  <meta
    property="og:description"
    content="Discover PlotPatta’s services including legal consultation, valuation, loans, and construction solutions."
  />
  <meta property="og:url" content="https://plotpatta.com/services" />
  <meta property="og:type" content="website" />
  <meta
    property="og:image"
    content="https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto,w_1200/v1749716092/plotpatta-03_1_ltav8t.png"
  />

  {/* Twitter */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta
    name="twitter:title"
    content="PlotPatta Services | Property Solutions Platform"
  />
  <meta
    name="twitter:description"
    content="Explore PlotPatta services for property buying, selling, legal consultation, and more."
  />
  <meta
    name="twitter:image"
    content="https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto,w_1200/v1749716092/plotpatta-03_1_ltav8t.png"
  />

  {/* Schema */}
  <script type="application/ld+json">
    {`
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "provider": {
        "@type": "Organization",
        "name": "PlotPatta",
        "url": "https://plotpatta.com"
      },
      "areaServed": "India",
      "serviceType": [
        "Legal Consultation",
        "Property Valuation",
        "Loan & Mortgage",
        "Architecture & Construction",
        "Vaastu & Interior"
      ]
    }
    `}
  </script>
</Helmet>
    <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 mb-10 pb-5">
      {/* Page Header */}
      <div className="text-center">
        <h2 className="text-4xl font-bold text-green-700 mb-2">
          Our Services
        </h2>
        <p className="text-base text-gray-600 mb-12">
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
  to="/contact-us"
  className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md font-medium transition"
>
  Contact Us
</Link>
      </div>
    </div>
    </>
  );
}
