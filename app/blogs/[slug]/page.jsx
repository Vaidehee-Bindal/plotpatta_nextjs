import { createPageMetadata } from "@/lib/metadata";
import blogs from "@/features/blog/data/blog.json";
import BlogDetail from "@/features/blog/blog-detail-page";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);

  return createPageMetadata({
    title: blog?.metaTitle || blog?.title || "Blog",
    description: blog?.metaDescription || "Read real estate insights on PlotPatta.",
    path: `/blogs/${slug}`,
  });
}

export default function Page() {
  return <BlogDetail />;
}
