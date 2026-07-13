import { createPageMetadata, privateRobots } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return createPageMetadata({
    title: "Post Plot",
    description: "Explore Post Plot on PlotPatta.",
    path: "/post-plot",
    robots: privateRobots,
  });
}

import ProtectedRoute from "@/components/auth/protected-route";
import PostJob from "@/features/property/post-plot-page";

export default function Page() {
  return <ProtectedRoute><PostJob /></ProtectedRoute>;
}






