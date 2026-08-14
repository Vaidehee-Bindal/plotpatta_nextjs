import { createPageMetadata } from "@/lib/metadata";
import blogs from "@/features/blog/data/blog.json";
import BlogDetail from "@/features/blog/blog-detail-page";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);
  const images = blog?.image ? [blog.image] : undefined;

  return createPageMetadata({
    title: blog?.metaTitle || blog?.title || "Blog",
    description: blog?.metaDescription || "Read real estate insights on PlotPatta.",
    path: `/blogs/${slug}`,
    images,
    type: "article",
  });
}

export default async function Page({ params }) {
  const { slug } = await params;

  return <BlogDetail slug={slug} />;
}
