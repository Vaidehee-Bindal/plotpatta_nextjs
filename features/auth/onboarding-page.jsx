"use client";

import { useUser } from "@/components/shared/clerk";
import { Button } from "@/components/ui/button";
import { useNavigate, useSearchParams, Link } from "@/components/shared/navigation";
import { useEffect } from "react";
import { BarLoader } from "react-spinners";
import { Briefcase, Hammer, Home, User } from "lucide-react"; // icons

const Onboarding = () => {
  const { user, isLoaded } = useUser();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const redirectPath = searchParams.get("redirect") || "/"; // default home

  const navigateUser = () => {
    navigate(redirectPath, { replace: true });
  };

  const handleRoleSelection = async (role) => {
    try {
      await user.update({ unsafeMetadata: { role } });
      navigateUser();
    } catch (err) {
      console.error("Error updating role:", err);
    }
  };

  useEffect(() => {
    if (user?.unsafeMetadata?.role) {
      navigateUser();
    }
  }, [user]);

  if (!isLoaded) {
    return <BarLoader className="mb-4" width={"100%"} color="#6D28D9" />;
  }

  return (
    <div className="flex flex-col items-center justify-center px-6 pt-6 pb-10 min-h-[calc(100vh-4rem)]">
      <h2 className="text-green-700 font-extrabold text-5xl sm:text-6xl tracking-tight text-center">
        Choose Your Role
      </h2>
      <p className="mt-4 text-gray-500 text-lg text-center">
        Select the role that best describes you on PlotPatta
      </p>
      <p className="mt-2 text-sm text-red-600 text-center max-w-md">
        Please select your role carefully. It cannot be changed later. To change your role,{" "}
        <Link to="/contact" className="underline font-medium">
          contact support
        </Link>.
      </p>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-4 gap-6 w-full max-w-5xl">
        {/* Broker */}
        <Button
          variant="outline"
          className="h-40 text-2xl rounded-2xl shadow-md hover:shadow-lg flex flex-col items-center justify-center gap-3"
          onClick={() => handleRoleSelection("Broker")}
        >
          <Briefcase size={36} />
          Broker
        </Button>

        {/* Builder */}
        <Button
          variant="outline"
          className="h-40 text-2xl rounded-2xl shadow-md hover:shadow-lg flex flex-col items-center justify-center gap-3"
          onClick={() => handleRoleSelection("Builder")}
        >
          <Hammer size={36} />
          Builder
        </Button>

        {/* Buyer */}
        <Button
          variant="outline"
          className="h-40 text-2xl rounded-2xl shadow-md hover:shadow-lg flex flex-col items-center justify-center gap-3"
          onClick={() => handleRoleSelection("Buyer")}
        >
          <User size={36} />
          Buyer
        </Button>

        {/* Seller */}
        <Button
          variant="outline"
          className="h-40 text-2xl rounded-2xl shadow-md hover:shadow-lg flex flex-col items-center justify-center gap-3"
          onClick={() => handleRoleSelection("Seller")}
        >
          <Home size={36} />
          Seller
        </Button>
      </div>
    </div>
  );
};

export default Onboarding;






