import { createPageMetadata } from "@/lib/metadata";
import { jobs } from "@/data/jobs";
import JobDetails from "@/features/jobs/job-details-page";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const job = jobs.find((item) => String(item.id) === String(id));

  return createPageMetadata({
    title: job ? job.title : "Job not found",
    description: job?.description || "Job not found.",
    path: `/jobs/${id}`,
  });
}

export default function Page() {
  return <JobDetails />;
}
