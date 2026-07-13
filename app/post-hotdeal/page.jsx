import { createPageMetadata, privateRobots } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return createPageMetadata({
    title: "Post Hotdeal",
    description: "Explore Post Hotdeal on PlotPatta.",
    path: "/post-hotdeal",
    robots: privateRobots,
  });
}

import ProtectedRoute from "@/components/auth/protected-route";
import HotDealPost from "@/features/property/post-hotdeal-page";

export default function Page() {
  return <ProtectedRoute allowedRoles={["Seller"]}><HotDealPost /></ProtectedRoute>;
}






