import { createPageMetadata } from "@/lib/metadata";
import { getStaticCityTypes } from "@/lib/route-params";
import JobListingWrapper from "@/components/common/JobListingWrapper";

export async function generateMetadata({ params }) {
  const { city, type } = await params;

  return createPageMetadata({
    title: "City Type",
    description: "Explore City Type on PlotPatta.",
    path: `/${city}/${type}`,
  });
}

export function generateStaticParams() {
  return getStaticCityTypes();
}

export default function Page() {
  return <JobListingWrapper />;
}