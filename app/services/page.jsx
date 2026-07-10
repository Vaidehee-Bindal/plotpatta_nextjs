import { createPageMetadata } from "@/lib/metadata";
import Services from "@/features/services/services-page";

const description =
  "Explore the services offered by PlotPatta, designed to simplify plot discovery, property listings, and connections between buyers, sellers, and brokers.";

export function generateMetadata() {
  return createPageMetadata({
    title: "Our Services | PlotPatta Property Platform Solutions",
    description,
    path: "/services",
    images: [
      "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto,w_1200/v1749716092/plotpatta-03_1_ltav8t.png",
    ],
  });
}

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    provider: {
      "@type": "Organization",
      name: "PlotPatta",
      url: "https://plotpatta.com",
    },
    areaServed: "India",
    serviceType: [
      "Legal Consultation",
      "Property Valuation",
      "Loan & Mortgage",
      "Architecture & Construction",
      "Vaastu & Interior",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Services />
    </>
  );
}
