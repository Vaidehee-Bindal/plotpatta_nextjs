import { createPageMetadata } from "@/lib/metadata";
import Careers from "@/features/careers/careers-page";

const description =
  "Explore career opportunities at PlotPatta and join our growing proptech platform. Help build innovative solutions for the future of real estate and plot discovery.";

export function generateMetadata() {
  const metadata = createPageMetadata({
    title: "Join PlotPatta | Work With Our Real Estate Platform",
    description,
    path: "/careers",
    images: [
      "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto,w_1200/v1749716092/plotpatta-03_1_ltav8t.png",
    ],
  });

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      description:
        "Join PlotPatta and be part of a fast-growing real estate platform transforming plot buying and selling.",
    },
    twitter: {
      ...metadata.twitter,
      card: "summary_large_image",
      title: "Careers at PlotPatta | Join Our Team",
      description:
        "Explore job openings at PlotPatta and grow your career in the real estate tech space.",
    },
  };
}

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Careers at PlotPatta",
    url: "https://plotpatta.com/careers",
    description: "Explore career opportunities at PlotPatta and join our growing team.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Careers />
    </>
  );
}
