import { createPageMetadata } from "@/lib/metadata";
import { getListingSeoData } from "@/lib/property-seo-data";
import { getStaticCityTypeLocalities } from "@/lib/route-params";
import { getListingSchema, getListingSeo } from "@/lib/seo";
import CityListingPage from "@/features/property/city-listing-page";

const PAGE_SIZE = 10;

function getPaginationLinks({ path, page, totalResults }) {
  const links = [];

  if (page > 1) {
    links.push(
      <link
        key="prev"
        rel="prev"
        href={`${path}${page - 1 === 1 ? "" : `?page=${page - 1}`}`}
      />,
    );
  }

  if (page * PAGE_SIZE < totalResults) {
    links.push(<link key="next" rel="next" href={`${path}?page=${page + 1}`} />);
  }

  return links;
}

export async function generateMetadata({ params }) {
  const { city, type, locality } = await params;
  const seo = getListingSeo({ city, type, locality });

  return createPageMetadata({
    title: seo.title,
    description: seo.description,
    path: `/${city}/${type}/${locality}`,
    robots: { index: true, follow: true },
    type: "website",
  });
}

export function generateStaticParams() {
  return getStaticCityTypeLocalities();
}

export default async function Page({ params, searchParams }) {
  const { city, type, locality } = await params;
  const resolvedSearchParams = await searchParams;
  const page = Math.max(1, Number(resolvedSearchParams?.page || 1));
  const path = `/${city}/${type}/${locality}`;
  const seo = getListingSeo({ city, type, locality });
  const { jobs, totalResults } = await getListingSeoData({
    city,
    type,
    locality,
    page,
  });
  const schema = getListingSchema({
    city,
    type,
    locality,
    title: seo.title,
    description: seo.description,
    jobs,
    totalResults,
  });

  return (
    <>
      {getPaginationLinks({ path, page, totalResults })}
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
      <CityListingPage />
    </>
  );
}
