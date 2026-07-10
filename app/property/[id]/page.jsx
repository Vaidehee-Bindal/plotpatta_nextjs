import { createPageMetadata } from "@/lib/metadata";
import JobDetails from "@/features/jobs/job-details-page";

export async function generateMetadata({ params }) {
  const { id } = await params;

  return createPageMetadata({
    title: "Property Id",
    description: "Explore Property Id on PlotPatta.",
    path: `/property/${id}`,
  });
}

export default function Page() {
  return <JobDetails />;
}