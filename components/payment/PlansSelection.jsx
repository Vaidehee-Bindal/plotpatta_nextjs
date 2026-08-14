import Link from "next/link";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

const listingOptions = [
  {
    href: "/post-plot",
    title: "List Your Plot for Free",
    description:
      "Sell your residential, commercial, or agricultural plot with ease. Post your individual plot for free and reach verified buyers.",
    icon: "📍",
  },
  {
    href: "/post-bigchunk-property",
    title: "List Your Big Chunk Property",
    description:
      "Do you own a big plot (5,000 sqft or more) suitable for buildings, gated communities, or large developments? List your property here to attract serious buyers and investors.",
    icon: "🏢",
  },
  {
    href: "/post-hotdeal",
    title: "List a Hot Deal",
    description:
      "Think your plot is priced below market rates? Submit as a Hot Deal to reach bargain hunters. Our team will review before featuring it.",
    icon: "🔥",
  },
  {
    href: "/contact",
    title: "Advertise Your Plot Project!",
    description:
      "Get your plot project featured in premium sections like City's Top Projects. Free promotion for a limited time — contact us to secure your spot!",
    icon: "🏗️",
  },
];

const PlansSelection = () => {
  return (
    <div className="container min-h-screen px-4 pb-10">
      <h2 className="pt-20 pb-20 text-center text-3xl font-bold md:pt-24 md:pb-24">
        Choose How You Want to List Your Property
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {listingOptions.map(({ href, title, description, icon }) => (
          <Link key={href} href={href} className="block h-full">
            <Card className="h-full cursor-pointer transition hover:shadow-2xl">
              <CardHeader>
                <span className="mb-2 block text-4xl leading-none" aria-hidden="true">
                  {icon}
                </span>
                <CardTitle className="text-xl">{title}</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-600">
                {description}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PlansSelection;
