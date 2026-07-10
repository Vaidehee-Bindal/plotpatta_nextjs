import { SignUp } from "@/lib/clerk";

export default function SignUpPage() {
  return (
    <div className="flex justify-center items-center min-h-screen pt-10">
      <SignUp fallbackRedirectUrl="/onboarding" />
      
    </div>
  );
}



