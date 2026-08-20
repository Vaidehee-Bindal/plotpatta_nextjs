import { createPageMetadata } from "@/lib/metadata";
import localitiesData from "@/data/localities.json";
import { titleCaseSlug } from "@/lib/seo";
import LocalityPage from "@/features/locality/locality-page";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const formattedLocality = titleCaseSlug(slug);
  const locality = localitiesData.find(
    (item) => item.locality.toLowerCase() === formattedLocality.toLowerCase(),
  );
  const city = locality?.city || "Jaipur";
  const name = locality?.locality || formattedLocality;

  return createPageMetadata({
    title: `Plots in ${name}, ${city}`,
    description: `Explore plots in ${name}, ${city} on PlotPatta.`,
    path: `/locality/${slug}`,
  });
}

export default function Page() {
  return <LocalityPage />;
}
