import { createPageMetadata } from "@/lib/metadata";
import AboutUs from "@/features/about/about-page";

const description =
  "Discover PlotPatta, a platform created to make plot discovery and property listings transparent and accessible for buyers and sellers in Jaipur.";

export function generateMetadata() {
  const metadata = createPageMetadata({
    title: "About PlotPatta | Trusted Plot Marketplace in Jaipur",
    description,
    path: "/about",
    images: [
      "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto,w_1200/v1749716092/plotpatta-03_1_ltav8t.png",
    ],
  });

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      description:
        "Learn about PlotPatta and how we are simplifying plot buying and selling in Jaipur with transparency and trust.",
      url: "/about",
    },
    twitter: {
      ...metadata.twitter,
      card: "summary_large_image",
      title: "About PlotPatta | Trusted Plot Marketplace",
      description:
        "Explore PlotPatta’s mission to bring transparency and trust in plot buying and selling.",
    },
  };
}

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About PlotPatta",
    url: "https://plotpatta.com/aboutus",
    description: "Learn about PlotPatta and our mission to simplify plot buying and selling.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AboutUs />
    </>
  );
}
