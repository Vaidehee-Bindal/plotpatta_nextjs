"use client";

import { ClerkProvider } from "@/components/shared/clerk";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import ReactGA from "react-ga4";

import WhatsAppButton from "@/components/shared/WhatsAppButton";

export default function Providers({ children }) {
  useEffect(() => {
    ReactGA.initialize("G-6LGDZK6SJH");
  }, []);

  return (
    <ClerkProvider
      afterSignOutUrl="/"
      signUpFallbackRedirectUrl="/onboarding"
      signInFallbackRedirectUrl="/"
    >
      <Toaster position="center" reverseOrder={false} />
      <WhatsAppButton />
      {children}
    </ClerkProvider>
  );
}





