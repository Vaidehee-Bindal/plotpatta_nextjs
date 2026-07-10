import { createPageMetadata } from "@/lib/metadata";
import Contactus from "@/features/contact/contact-page";

const description =
  "Get in touch with PlotPatta for property listing assistance, buyer inquiries, or platform support related to plots and land listings.";

export function generateMetadata() {
  return createPageMetadata({
    title: "Contact Us | Plot Buying & Listing Support",
    description,
    path: "/contact",
  });
}

export default function Page() {
  return <Contactus />;
}
