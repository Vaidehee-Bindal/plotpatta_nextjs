import { createPageMetadata, privateRobots } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return createPageMetadata({
    title: "Onboarding",
    description: "Explore Onboarding on PlotPatta.",
    path: "/onboarding",
    robots: privateRobots,
  });
}

import ProtectedRoute from "@/components/auth/protected-route";
import Onboarding from "@/features/auth/onboarding-page";

export default function Page() {
  return <ProtectedRoute><Onboarding /></ProtectedRoute>;
}






