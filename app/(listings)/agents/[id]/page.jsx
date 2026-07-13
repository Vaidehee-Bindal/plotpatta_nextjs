import { createPageMetadata } from "@/lib/metadata";
import AgentProfilePage from "@/features/agents/agent-details-page";

export async function generateMetadata({ params }) {
  const { id } = await params;

  return createPageMetadata({
    title: "Agents Id",
    description: "Explore Agents Id on PlotPatta.",
    path: `/agents/${id}`,
  });
}

export default function Page() {
  return <AgentProfilePage />;
}