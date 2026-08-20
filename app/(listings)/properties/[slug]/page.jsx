import { createPageMetadata } from "@/lib/metadata";
import { getPropertySeoData } from "@/lib/property-seo-data";
import PropertyDetailPage from "@/features/property/plot-detail-page";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const id = Number(slug.split("-").pop());
  const property = Number.isFinite(id) ? await getPropertySeoData(id) : null;
  const description =
    property?.plot_desc ||
    [property?.plot_type, property?.locality, property?.city].filter(Boolean).join(", ");
  const image = property?.cover_image || property?.images?.[0];

  return createPageMetadata({
    title: property?.title || "Property not found",
    description: description || "Property not found.",
    path: `/properties/${slug}`,
    images: image ? [image] : undefined,
  });
}

export default function Page() {
  return <PropertyDetailPage />;
}
