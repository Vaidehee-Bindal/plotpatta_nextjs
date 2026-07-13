import { createPageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return createPageMetadata({
    title: "Auth Sign Up",
    description: "Explore Auth Sign Up on PlotPatta.",
    path: "/auth/sign-up",
  });
}

import SignUpPage from "@/features/auth/sign-up-page";

export default function Page() {
  return <SignUpPage />;
}



