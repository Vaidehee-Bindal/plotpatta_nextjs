const SITE_NAME = "PlotPatta";
const DEFAULT_DESCRIPTION =
  "Discover verified residential, commercial, and industrial plots with PlotPatta.";

const trimSlash = (value = "") => value.replace(/^\/+|\/+$/g, "");

export const privateRobots = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
};

export function createPageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  robots,
  images,
  type = "website",
}) {
  const normalizedPath = path === "/" ? "/" : `/${trimSlash(path)}`;
  const fullTitle = title?.includes(SITE_NAME) ? title : `${title || SITE_NAME} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    robots,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: normalizedPath,
      siteName: SITE_NAME,
      type,
      images,
      locale: "en_IN",
    },
    twitter: {
      card: images?.length ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      images,
    },
  };
}
