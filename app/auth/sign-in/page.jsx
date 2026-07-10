import { createPageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return createPageMetadata({
    title: "Auth Sign In",
    description: "Explore Auth Sign In on PlotPatta.",
    path: "/auth/sign-in",
  });
}

import SignInPage from "@/features/auth/sign-in-page";

export default function Page() {
  return <SignInPage />;
}



