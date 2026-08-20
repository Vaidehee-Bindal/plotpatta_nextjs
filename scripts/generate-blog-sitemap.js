import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BLOG_JSON = path.join(
  __dirname,
  "../features/blog/data/blog.json"
);

const OUTPUT = path.join(
  __dirname,
  "../public/blogs-sitemap.xml"
);

const SITE_URL = "https://plotpatta.com";

const blogs = JSON.parse(fs.readFileSync(BLOG_JSON, "utf8"));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

${blogs
  .map(
    (blog) => `
<url>
    <loc>${SITE_URL}/blogs/${blog.slug}</loc>
    <lastmod>${new Date(blog.date).toISOString()}</lastmod>
    <priority>0.8</priority>
</url>`
  )
  .join("")}

</urlset>`;

fs.writeFileSync(OUTPUT, xml);

console.log(
  `Generated blogs-sitemap.xml with ${blogs.length} blog URLs`
);
