import { createPageMetadata } from "@/lib/metadata";
import { getStaticCities } from "@/lib/route-params";
import LandingPageWrapper from "@/components/common/LandingPageWrapper";

export async function generateMetadata({ params }) {
  const { city } = await params;

  return createPageMetadata({
    title: "City",
    description: "Explore City on PlotPatta.",
    path: `/${city}`,
  });
}

export function generateStaticParams() {
  return getStaticCities();
}

export default function Page() {
  return <LandingPageWrapper />;
}