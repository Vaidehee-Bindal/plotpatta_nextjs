import { createPageMetadata } from "@/lib/metadata";
import { getStaticCityTypeLocalities } from "@/lib/route-params";
import JobListingWrapper from "@/components/common/JobListingWrapper";

export async function generateMetadata({ params }) {
  const { city, type, locality } = await params;

  return createPageMetadata({
    title: "City Type Locality",
    description: "Explore City Type Locality on PlotPatta.",
    path: `/${city}/${type}/${locality}`,
  });
}

export function generateStaticParams() {
  return getStaticCityTypeLocalities();
}

export default function Page() {
  return <JobListingWrapper />;
}