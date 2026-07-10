import { createPageMetadata } from "@/lib/metadata";
import PropertyDetailPage from "@/features/property/plot-detail-page";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  return createPageMetadata({
    title: "Property Details",
    description: "View property details on PlotPatta.",
    path: `/properties/${slug}`,
  });
}

export default function Page() {
  return <PropertyDetailPage />;
}