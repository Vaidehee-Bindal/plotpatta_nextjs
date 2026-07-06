import App from "@/App";

const PAGE_TITLES = {
  blogs: "Property Insights and Guides",
  packages: "Property Listing Packages",
  "contact-us": "Contact Us",
  aboutus: "About PlotPatta",
  careers: "Careers",
  services: "Our Services",
  "sign-in": "Sign In",
  "sign-up": "Create an Account",
};

export async function generateMetadata({ params }) {
  const { path = [] } = await params;
  const section = path[0] || "";
  const title = PAGE_TITLES[section];
  const canonicalPath = `/${path.join("/")}`;

  return {
    ...(title ? { title } : {}),
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: title || "PlotPatta",
      url: canonicalPath,
      siteName: "PlotPatta",
      type: path[0] === "blogs" && path[1] ? "article" : "website",
    },
  };
}

export default async function CatchAllPage({ params }) {
  const { path = [] } = await params;
  return <App initialPath={`/${path.join("/")}`} />;
}
