"use client";

import { Link, useLocation } from "@/components/shared/navigation";
import {
  Home,
  LayoutDashboard,
  Bookmark,
  Info,
  Phone,
  LogOut,
  ClipboardList,
} from "lucide-react";
import {
  useUser,
  useClerk,
  SignedIn,
  SignedOut,
  SignInButton,
} from "@/components/shared/clerk";
import {
  Briefcase,
  BookOpen,
} from "lucide-react";

const navItems = [
  {
    label: "Home",
    icon: Home,
    path: "/",
  },

  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },

  {
    label: "Shortlisted Properties",
    icon: Bookmark,
    path: "/saved-plots",
  },

  {
    label: "Contact Us",
    icon: Phone,
    path: "/contact",
  },

  {
    label: "Careers",
    icon: Briefcase,
    path: "/careers",
  },

  {
    label: "Services",
    icon: ClipboardList,
    path: "/services",
  },
];

const SidebarLinks = () => {
  const { user } = useUser();
  const { signOut } = useClerk();
  const location = useLocation();

  return (
    <aside className="w-full min-h-screen flex flex-col justify-between bg-transparent">
      <div>
        {/* Profile Section */}
        <div className="p-5 border-b border-gray-800">
          <SignedIn>
            <div className="flex items-center gap-3">
              <img
                src={user?.imageUrl}
                alt={user?.fullName}
                className="w-11 h-11 rounded-full object-cover border"
              />
              <div className="leading-tight">
                <p className="text-sm font-semibold text-gray-900">
                  {user?.fullName?.split(" ")[0] || "User"}
                </p>
                <p className="text-xs text-gray-500 truncate max-w-[140px]">
                  {user?.primaryPhoneNumber?.phoneNumber || "+91-XXXXXXXXXX"}
                </p>
              </div>
            </div>
          </SignedIn>

          <SignedOut>
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-gray-700">Welcome, Guest</span>
         <SignInButton>
  <button
    onClick={() => {
      window.dataLayer =
        window.dataLayer || [];

      window.dataLayer.push({
        event: "signin_click",
        event_category: "engagement",
        event_label:
          window.location.pathname,
      });

      window.gtag?.("event", "login", {
        method: "Clerk",
      });
    }}
    className="
      text-sm font-medium
      text-white
      px-4 py-2
      rounded-md
      bg-indigo-600
      hover:bg-indigo-700
      transition-colors
    "
  >
    Sign In
  </button>
</SignInButton>

            </div>
          </SignedOut>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-4 px-3 mt-6 text-sm font-medium text-gray-700">
          {navItems.map(({ label, icon: Icon, path }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                to={path}
                key={label}
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition 
                  ${isActive ? "bg-primary text-white" : "hover:bg-gray-100 hover:text-primary"}`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? "text-white" : "text-gray-500"
                  }`}
                />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 px-5 py-4">
        <SignedIn>
          <button
            onClick={() => signOut()}
            className="flex items-center gap-3 text-sm text-gray-600 hover:text-red-600 transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </SignedIn>

        <SignedOut>
          <SignInButton>
            <button className="text-sm font-medium text-primary hover:underline">
              Sign In
            </button>
          </SignInButton>
        </SignedOut>
      </div>
    </aside>
  );
};

export default SidebarLinks;






