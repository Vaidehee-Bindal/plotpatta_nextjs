import { createPageMetadata } from "@/lib/metadata";
import blogs from "@/features/blog/data/blog.json";
import BlogDetail from "@/features/blog/blog-detail-page";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);
  if (!blog) return {};

  const images = blog?.image ? [blog.image] : undefined;

  return createPageMetadata({
    title: blog.metaTitle || blog.title,
    description: blog.metaDescription,
    path: `/blogs/${slug}`,
    images,
    type: "article",
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) notFound();

  return <BlogDetail slug={slug} />;
}
