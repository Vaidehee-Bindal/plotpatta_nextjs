import { createPageMetadata, privateRobots } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  return createPageMetadata({
    title: "Post Bigchunk Property",
    description: "Explore Post Bigchunk Property on PlotPatta.",
    path: "/post-bigchunk-property",
    robots: privateRobots,
  });
}

import ProtectedRoute from "@/components/auth/protected-route";
import PostBigChunk from "@/features/property/post-bigchunk-property-page";

export default function Page() {
  return <ProtectedRoute><PostBigChunk /></ProtectedRoute>;
}






