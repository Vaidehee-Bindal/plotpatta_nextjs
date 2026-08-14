import { createPageMetadata } from "@/lib/metadata";
import BlogPage from "@/features/blog/blog-page";

const description =
  "Explore real estate tips, guides, and plot investment insights across Kota & Jaipur.";

export function generateMetadata() {
  const metadata = createPageMetadata({
    title: "Real Estate Blog | PlotPatta",
    description,
    path: "/blogs",
    type: "website",
  });

  return {
    ...metadata,
    twitter: {
      ...metadata.twitter,
      card: "summary_large_image",
      title: "Real Estate Blog | PlotPatta",
      description,
    },
  };
}

export default function Page() {
  return <BlogPage />;
}
