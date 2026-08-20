import { createPageMetadata } from "@/lib/metadata";
import AgentProfilePage from "@/features/agents/agent-details-page";
import agents from "@/data/TopBrokers";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const agent = agents.find((item) => String(item.id) === String(id));
  const agentLocation = [agent?.workingLocation?.area, agent?.workingLocation?.city]
    .filter(Boolean)
    .join(", ");

  return createPageMetadata({
    title: agent
      ? `${agent.name} | ${agent.company || "Real Estate Agent"}`
      : "Agent not found",
    description: agent
      ? [agent.company || "Independent Agent", agentLocation, agent.description]
          .filter(Boolean)
          .join(" - ")
      : "Agent not found.",
    path: `/agents/${id}`,
  });
}

export default function Page() {
  return <AgentProfilePage />;
}
