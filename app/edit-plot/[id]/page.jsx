import { createPageMetadata } from "@/lib/metadata";
import EditJob from "@/features/property/edit-plot-page";

export async function generateMetadata({ params }) {
  const { id } = await params;

  return createPageMetadata({
    title: "Edit Plot Id",
    description: "Explore Edit Plot Id on PlotPatta.",
    path: `/edit-plot/${id}`,
  });
}

export default function Page() {
  return <EditJob />;
}