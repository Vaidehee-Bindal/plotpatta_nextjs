import { createPageMetadata } from "@/lib/metadata";
import { getStaticCities } from "@/lib/route-params";
import { getHomeSeo, getLandingSchema, SEO_IMAGE, SITE_URL } from "@/lib/seo";
import CityPage from "@/features/home/city-page";

export async function generateMetadata({ params }) {
  const { city } = await params;
  const seo = getHomeSeo(city);

  return createPageMetadata({
    title: seo.title,
    description: seo.description,
    path: `/${city}`,
    images: [SEO_IMAGE],
    type: "website",
  });
}

export function generateStaticParams() {
  return getStaticCities().filter(({ city }) => city !== "jaipur");
}

export default async function Page({ params }) {
  const { city } = await params;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getLandingSchema(`${SITE_URL}/${city}`)),
        }}
      />
      <CityPage />
    </>
  );
}
