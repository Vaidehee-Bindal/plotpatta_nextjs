import { createPageMetadata } from "@/lib/metadata";
import Contactus from "@/features/contact/contact-page";

const description =
  "Get in touch with PlotPatta for property listing assistance, buyer inquiries, or platform support related to plots and land listings.";

export function generateMetadata() {
  const metadata = createPageMetadata({
    title: "Contact Us | Plot Buying & Listing Support",
    description,
    path: "/contact",
    type: "website",
  });

  return {
    ...metadata,
    twitter: {
      ...metadata.twitter,
      card: "summary_large_image",
      title: "Contact PlotPatta",
      description:
        "Get in touch with PlotPatta for buying, selling, or investment queries.",
    },
  };
}

export default function Page() {
  return <Contactus />;
}
