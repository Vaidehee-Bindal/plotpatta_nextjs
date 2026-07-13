import { createPageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return createPageMetadata({
    title: "Thankyou",
    description: "Explore Thankyou on PlotPatta.",
    path: "/thankyou",
  });
}

import ThankYou from "@/features/payment/thank-you-page";

export default function Page() {
  return <ThankYou />;
}



