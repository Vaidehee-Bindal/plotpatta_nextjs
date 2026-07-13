"use client";

/* eslint-disable react/prop-types */
import { Navigate, useLocation } from "@/components/shared/navigation";
import { useUser } from "@/components/shared/clerk";

const ProtectedRoleRoute = ({ children }) => {
  const { isSignedIn, isLoaded, user } = useUser();
  const { pathname } = useLocation();

  if (!isLoaded) return <div>Loading...</div>;

  if (!isSignedIn) {
    return <Navigate to="/auth/sign-in" replace />;
  }

  const role = user?.publicMetadata?.role || user?.unsafeMetadata?.role;

  if (!role && pathname !== "/onboarding") {
    // 👇 Pass along the original URL
    return <Navigate to={`/onboarding?redirect=${pathname}`} replace />;
  }

  return children;
};

export default ProtectedRoleRoute;






