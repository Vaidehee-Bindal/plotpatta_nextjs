import FAQ from "@/components/home/FAQ";
import { createPageMetadata } from "@/lib/metadata";

const description =
  "Find answers to common PlotPatta questions about buying plots, selling properties, investment, accounts, and support.";

export function generateMetadata() {
  return createPageMetadata({
    title: "Frequently Asked Questions",
    description,
    path: "/faq",
  });
}

export default function Page() {
  return <FAQ />;
}
