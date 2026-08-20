import { createPageMetadata } from "@/lib/metadata";
import { getPropertySeoData } from "@/lib/property-seo-data";
import JobDetails from "@/features/jobs/job-details-page";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const property = await getPropertySeoData(id);
  const description =
    property?.plot_desc ||
    [property?.plot_type, property?.locality, property?.city].filter(Boolean).join(", ");
  const image = property?.cover_image || property?.images?.[0];

  return createPageMetadata({
    title: property?.title || "Property not found",
    description: description || "Property not found.",
    path: `/property/${id}`,
    images: image ? [image] : undefined,
  });
}

export default function Page() {
  return <JobDetails />;
}
