import { createPageMetadata } from "@/lib/metadata";
import EditPlot from "@/features/property/edit-plot-info-page";

export async function generateMetadata({ params }) {
  const { id } = await params;

  return createPageMetadata({
    title: "Edit Plotinfo Id",
    description: "Explore Edit Plotinfo Id on PlotPatta.",
    path: `/edit-plotinfo/${id}`,
  });
}

export default function Page() {
  return <EditPlot />;
}