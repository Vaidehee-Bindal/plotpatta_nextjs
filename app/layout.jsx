import "@/styles/globals.css";
import "@/styles/app.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/rubik/400.css";
import "@fontsource/rubik/500.css";
import "@fontsource/rubik/700.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import { Suspense } from "react";

import Providers from "./providers";
import AppLayout from "@/components/layout/app-layout";
import {
  getBasicLandingSchema,
  HOME_BANNER_PRELOADS,
  LOGO_IMAGE,
  SEO_IMAGE,
  SITE_URL,
} from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://plotpatta.com"),
  title: {
    default: "PlotPatta | Buy and Sell Plots in Jaipur",
    template: "%s | PlotPatta",
  },
  description:
    "Discover verified residential, commercial, and industrial plots with PlotPatta.",
  icons: { icon: "/assets/favicon.png" },
  robots: { index: true, follow: true },
  openGraph: {
    images: [SEO_IMAGE],
    url: "https://plotpatta.com/",
    type: "website",
  },
  other: {
    "prerender-status-code": "200",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href={LOGO_IMAGE} fetchPriority="high" />
        {HOME_BANNER_PRELOADS.map((href) => (
          <link key={href} rel="preload" as="image" href={href} fetchPriority="high" />
        ))}
        <link rel="preconnect" href="https://clerk.plotpatta.com" crossOrigin="" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
        <link rel="preconnect" href="https://api.plotpatta.com" crossOrigin="" />
        <link rel="dns-prefetch" href="//res.cloudinary.com" />
        <link rel="dns-prefetch" href="//api.plotpatta.com" />
        <link rel="dns-prefetch" href="//clerk.plotpatta.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getBasicLandingSchema(SITE_URL)),
          }}
        />
      </head>
      <body>
        <Providers>
          <Suspense fallback={null}>
            <AppLayout>{children}</AppLayout>
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}

