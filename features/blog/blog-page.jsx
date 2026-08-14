import blogs from "@/features/blog/data/blog.json";
import BlogCard from "@/features/blog/components/blog-card";
import BlogHero from "@/features/blog/components/blog-hero";

const BlogPage = () => {
  const sortedBlogs = [...blogs].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <>
      <BlogHero />

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Latest Articles
          </h1>

          <span className="text-sm text-gray-500">
            {sortedBlogs.length} Articles
          </span>
        </div>

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-3
            gap-5
            lg:gap-7
          "
        >
          {sortedBlogs.map((blog) => (
            <BlogCard
              key={blog.slug}
              blog={blog}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default BlogPage;
