import { createPageMetadata } from "@/lib/metadata";
import BlogPage from "@/features/blog/blog-page";

export function generateMetadata() {
  return createPageMetadata({
    title: "Real Estate Blog | PlotPatta",
    description: "Explore real estate tips, guides, and plot investment insights across Kota & Jaipur.",
    path: "/blogs",
  });
}

export default function Page() {
  return <BlogPage />;
}
