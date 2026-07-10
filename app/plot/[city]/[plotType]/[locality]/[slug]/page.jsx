import { createPageMetadata } from "@/lib/metadata";
import JobPage from "@/features/property/plot-detail-page";

export async function generateMetadata({ params }) {
  const { city, plotType, locality, slug } = await params;

  return createPageMetadata({
    title: "Plot City PlotType Locality Slug",
    description: "Explore Plot City PlotType Locality Slug on PlotPatta.",
    path: `/plot/${city}/${plotType}/${locality}/${slug}`,
  });
}

export default function Page() {
  return <JobPage />;
}