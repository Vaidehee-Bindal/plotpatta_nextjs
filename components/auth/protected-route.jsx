"use client";

/* eslint-disable react/prop-types */
import { Navigate, useLocation } from "@/components/shared/navigation";
import { SignInButton, SignUpButton, useUser } from "@/components/shared/clerk";
import { FaSignInAlt, FaUserPlus } from "react-icons/fa";
import { useState, useEffect } from "react";

const ProtectedRoute = ({
  children,
  requireAuth = true,
  allowedRoles = null,
}) => {
  const { isSignedIn, isLoaded, user } = useUser();
  const { pathname } = useLocation();

  const [showModal, setShowModal] = useState(false);
  const [modalClosed, setModalClosed] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [roleModalClosed, setRoleModalClosed] = useState(false);


  // 🔒 Login modal trigger
  useEffect(() => {
    if (isLoaded && requireAuth && !isSignedIn) {
      setShowModal(true);
    }
  }, [isLoaded, isSignedIn, requireAuth]);

  // 👑 Role restriction trigger
  useEffect(() => {
    if (!isLoaded || !isSignedIn || !allowedRoles) return;

    const role =
      user?.publicMetadata?.role || user?.unsafeMetadata?.role;

    if (role && !allowedRoles.includes(role)) {
      setShowRoleModal(true);
    }
  }, [isLoaded, isSignedIn, user, allowedRoles]);

  if (!isLoaded) return <div>Loading...</div>;

  // 🚫 If login modal closed → send home
  if (modalClosed) {
    return <Navigate to="/" replace />;
  }

  // 🔒 Login required modal
  if (showModal) {
    return (
      <div
        className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50"
        onClick={() => {
          setShowModal(false);
          setModalClosed(true);
        }}
      >
        <div
          className="bg-white rounded-xl p-6 shadow-xl text-center max-w-sm w-full relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="absolute top-2 right-3 text-xl text-gray-500 hover:text-black"
            onClick={() => {
              setShowModal(false);
              setModalClosed(true);
            }}
          >
            ×
          </button>

          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Hey!!
          </h2>

          <p className="text-gray-600 mb-6">
            Please sign in or sign up to continue.
          </p>

          <div className="flex justify-between gap-4">
            <SignInButton redirectUrl={pathname}>
              <button className="flex items-center gap-2 px-4 py-2 text-white bg-[#1F4B43] rounded-lg w-full justify-center">
                <FaSignInAlt /> Sign In
              </button>
            </SignInButton>

            <SignUpButton redirectUrl={pathname}>
              <button className="flex items-center gap-2 px-4 py-2 text-white bg-[#1F4B43] rounded-lg w-full justify-center">
                <FaUserPlus /> Sign Up
              </button>
            </SignUpButton>
          </div>
        </div>
      </div>
    );
  }

  // 👑 Owners-only modal
// 🚫 If role modal closed → send home
if (roleModalClosed) {
  return <Navigate to="/" replace />;
}

// 👑 Owners-only modal
if (showRoleModal) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
      <div className="bg-white rounded-xl p-6 shadow-xl text-center max-w-sm w-full relative">
        <button
          className="absolute top-2 right-3 text-xl text-gray-500 hover:text-black"
        onClick={() => {
  setShowRoleModal(false);
  setRoleModalClosed(true);
}}

        >
          ×
        </button>

        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Owners Only
        </h2>

        <p className="text-gray-600 mb-6">
          This feature is only available for property owners.
          <br />
          If you want to post, please contact us.
        </p>

        <a
          href="/contact"
          className="px-4 py-2 bg-[#1F4B43] text-white rounded-lg font-medium hover:bg-[#173830] transition"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}


  // ✅ Signed in onboarding check
  if (isSignedIn) {
    const role =
      user?.publicMetadata?.role || user?.unsafeMetadata?.role;

    if (!role && pathname !== "/onboarding") {
      return (
        <Navigate
          to={`/onboarding?redirect=${pathname}`}
          replace
        />
      );
    }
  }

  return children;
};

export default ProtectedRoute;






