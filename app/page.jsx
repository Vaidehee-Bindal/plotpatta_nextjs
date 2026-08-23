import { createPageMetadata } from "@/lib/metadata";
import {
  getBasicLandingSchema,
  getHomeSeo,
  getLandingSchema,
  SEO_IMAGE,
  SITE_URL,
} from "@/lib/seo";

export function generateMetadata() {
  const seo = getHomeSeo("jaipur");

  return createPageMetadata({
    title: seo.title,
    description: seo.description,
    path: "/",
    images: [SEO_IMAGE],
    type: "website",
  });
}

import LandingPage from "@/features/home/landing-page";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getBasicLandingSchema(SITE_URL)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getLandingSchema(`${SITE_URL}/`)),
        }}
      />
      <LandingPage />
    </>
  );
}



