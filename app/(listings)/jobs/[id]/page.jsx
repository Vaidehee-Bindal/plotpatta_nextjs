import { createPageMetadata } from "@/lib/metadata";
import JobDetails from "@/features/jobs/job-details-page";

export async function generateMetadata({ params }) {
  const { id } = await params;

  return createPageMetadata({
    title: "Jobs Id",
    description: "Explore Jobs Id on PlotPatta.",
    path: `/jobs/${id}`,
  });
}

export default function Page() {
  return <JobDetails />;
}