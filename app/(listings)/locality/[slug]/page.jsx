import { createPageMetadata } from "@/lib/metadata";
import LocalityPage from "@/features/locality/locality-page";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  return createPageMetadata({
    title: "Locality Slug",
    description: "Explore Locality Slug on PlotPatta.",
    path: `/locality/${slug}`,
  });
}

export default function Page() {
  return <LocalityPage />;
}