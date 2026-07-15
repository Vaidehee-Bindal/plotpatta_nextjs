"use client";

import { useState, useEffect } from "react";
import { Link, useLocation } from "@/components/shared/navigation";
import {
  LogIn,
  Menu,
  PenBox,
  Home,
  Info,
  Phone,
  LayoutDashboard,
  Bookmark,
  Briefcase,
  ClipboardList,
  BookOpen,
  CreditCard,
} from "lucide-react";
import { FaBars, FaTimes } from "react-icons/fa";
import {
  SignInButton,
  UserButton,
  useUser,
} from "@/components/shared/clerk";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import SidebarLinks from "./SidebarLinks.jsx";

const Navbar = () => {
  const location = useLocation();
  const { isLoaded, isSignedIn } = useUser();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSidebarOpen(false);
  }, [location]);

  const handleClick = () => {
  window.dataLayer = window.dataLayer || [];

  window.dataLayer.push({
    event: "property_click",
    event_category: "engagement",
    event_label: window.location.pathname
  });
};

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Contact Us", to: "/contact" },
    { label: "Careers", to: "/careers" },
    { label: "Services", to: "/services" },
    { label: "Blogs", to: "/blogs" },
    { label: "Packages", to: "/packages" },
  ];

const getIcon = (label) => {
  switch (label) {
    case "Home":
      return Home;
    case "About Us":
      return Info;
    case "Contact Us":
      return Phone;
    case "Careers":
      return Briefcase;
    case "Services":
      return ClipboardList;
    case "Blogs":
      return BookOpen;
    case "Packages":
      return CreditCard; // ✅ added
    default:
      return null;
  }
};

  const [isScrolled, setIsScrolled] = useState(false);
  const transparentPages = ["/", "/jaipur","/ajmer","/udaipur","/alwar","/jodhpur","/kota","/kishangarh"]; // add routes where you want this effect
  const isTransparentPage = transparentPages.includes(location.pathname);

useEffect(() => {
  const handleScroll = () => {
    if (window.scrollY > 80) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  // ✅ SAME STYLE FOR SIGN IN & ADD PROPERTY
  const commonButtonStyle =
  "flex items-center gap-2 px-4 py-[0.35rem] border-2 rounded-lg font-medium transition-all duration-200 border-[#1F4B43] text-[#1F4B43] hover:bg-[#1F4B43] hover:text-white hover:border-[#1F4B43] hover:shadow-md hover:-translate-y-[1px]";

const renderAuthButton = () => {
  if (!isLoaded) {
    return (
      <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse"></div>
    );
  }

  if (isSignedIn) {
    return (
      <UserButton
        appearance={{
          elements: {
            userButtonAvatarBox:
              "h-9 w-9 ring-2 ring-yellow-400/40 shadow-md",
          },
        }}
      />
    );
  }

  return (
  <SignInButton>
<button
  onClick={() => {
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: "signin_click",
      event_category: "engagement",
      event_label: window.location.pathname,
    });

    window.gtag?.("event", "login", {
      method: "Clerk",
    });
  }}
  className={`
    ${commonButtonStyle}

    relative
    overflow-hidden
    group

    flex items-center justify-center
    gap-2

    px-3 lg:px-4
    py-2

    text-xs lg:text-sm
    font-semibold

    rounded-xl
    whitespace-nowrap

    bg-yellow-400
    text-black
    border border-yellow-400

    shadow-lg shadow-yellow-500/20

    transition-all duration-300 ease-out

    hover:bg-yellow-500
    hover:border-yellow-500
    hover:shadow-yellow-500/40
    hover:-translate-y-0.5

    active:scale-[0.98]
  `}
>
  {/* Animated Glow */}
  <span
    className="
      absolute inset-0
      opacity-0 group-hover:opacity-100
      transition-opacity duration-300
      bg-gradient-to-r
      from-yellow-300/0
      via-white/20
      to-yellow-300/0
    "
  />

  {/* Shine Animation */}
  <span
    className="
      absolute inset-y-0 -left-10
      w-10
      rotate-12
      bg-white/20
      blur-md

      transition-all duration-700
      group-hover:left-[120%]
    "
  />

  {/* Content */}
  <span
    className="
      relative z-10
      flex items-center gap-2
    "
  >
    <LogIn
      size={16}
      className="
        transition-transform duration-300
        group-hover:translate-x-0.5
      "
    />

    <span className="hidden sm:inline">
      Sign In
    </span>
  </span>
</button>
</SignInButton>
  );
};

  return (
<nav
  className={`w-full h-16 fixed top-0 left-0 z-50 transition-all duration-300 
  ${
    isTransparentPage
      ? isScrolled
        ? "bg-white shadow-md border-b"
        : "bg-transparent border-transparent"
      : "bg-white shadow-md border-b"
  }`}
>
      <div className="flex h-full justify-between items-center px-3 sm:px-4 lg:px-8 max-w-screen-2xl mx-auto">

        {/* Logo */}
<Link to="/" className="flex items-center">
  <img
    src="https://res.cloudinary.com/dz6qkksvj/image/upload/w_200,h_60,c_fill,f_auto,q_auto/v1776766391/plotpatta-logo-removebg-preview_tvxfvw.png"
    alt="PlotPatta Logo"
    decoding="async"
    width="200"
    height="60"
    draggable={false}
    className="
      h-[3rem]
      md:h-[3.75rem]
      w-auto
      max-w-[200px]
      object-contain
    "
  />
</Link>

        {/* Mobile */}
        <div className="flex items-center gap-2 lg:hidden">

          {isLoaded && isSignedIn ? (
            <UserButton appearance={{ elements: { userButtonAvatarBox: "h-8 w-8" } }} />
          ) : (
         <SignInButton mode="modal">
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
      flex
      items-center
      gap-2
      px-3
      py-2
      rounded-md
      bg-[#1F4B43]
      text-white
      text-xs
    "
  >

    <LogIn size={14} />

    Login

  </button>

</SignInButton>
          )}

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <button className="text-2xl ml-3" aria-label="Open navigation menu">
                {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </SheetTrigger>

            <SheetContent side="right" className="w-72 px-4 py-6 bg-white !z-[9999]">

              <SheetHeader>
                <SheetTitle>
                  <Link to="/">
                    <img
                      src="https://res.cloudinary.com/dz6qkksvj/image/upload/w_160,h_48,c_fill,f_auto,q_auto/v1776766391/plotpatta-logo-removebg-preview_tvxfvw.png"
                      className="h-12 mb-4 "
                    />
                  </Link>
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col space-y-4">

                {navLinks.map(({ label, to }) => {
                  const Icon = getIcon(label);

                  return (
                    <Link
                      key={label}
                      to={to}
                      className="flex items-center gap-3 text-[16px]"
                    >
                      {Icon && <Icon className="w-5 h-5" />}
                      {label}
                    </Link>
                  );
                })}

                <Link to="/dashboard" className="flex gap-3">
                  <LayoutDashboard className="w-5 h-5" /> Dashboard
                </Link>

                <Link to="/saved-plots" className="flex gap-3">
                  <Bookmark className="w-5 h-5" /> Saved Plots
                </Link>

              <Link to="/plans" className={commonButtonStyle} onClick={handleClick}>
  <PenBox className="w-5 h-5" /> Add a Property
</Link>

              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop */}
{/* Desktop */}
<div
  className="
    hidden lg:flex
    items-center
    justify-end
    gap-2
    lg:gap-3
    xl:gap-5
    min-w-0
  "
>
  {/* Nav Links */}
<div
  className="
    hidden
    lg:flex
    items-center
    gap-2
    lg:gap-3
    xl:gap-5
    whitespace-nowrap
    overflow-hidden
  "
>
    {navLinks
      .filter((link) =>
        [
          "Home",
          "Packages",
          "About Us",
          "Blogs",
        ].includes(link.label)
      )
      .map(({ label, to }) => (
        <Link
          key={label}
          to={to}
          className={`
            relative
            text-[14px] xl:text-[15px]
            font-semibold
            tracking-[0.2px]
            transition-all duration-300
            group
            px-1 py-1

            ${
              isTransparentPage &&
              !isScrolled
                ? "text-white"
                : "text-[#111827]"
            }
          `}
        >
          <span className="relative z-10">
            {label}
          </span>

          <span
            className={`
              absolute
              left-1/2
              -translate-x-1/2
              bottom-0
              h-[2px]
              w-0
              rounded-full
              transition-all duration-300
              group-hover:w-full

              ${
                isTransparentPage &&
                !isScrolled
                  ? "bg-white"
                  : "bg-[#1F4B43]"
              }
            `}
          />
        </Link>
      ))}
  </div>

  {/* Add Property */}
  <Link
    to="/plans"
    onClick={handleClick}
    className={`
      ${commonButtonStyle}

      hidden sm:flex
      items-center
      gap-2

      text-xs lg:text-sm
      px-3 lg:px-4
      py-2

      whitespace-nowrap
      rounded-xl

      ${
        isTransparentPage && !isScrolled
          ? `
            bg-yellow-400
            text-black
            border-yellow-400
          `
          : `
            text-black
            border-black
            hover:bg-black
            hover:text-white
          `
      }
    `}
  >
    <PenBox className="w-4 h-4" />
    <span className="hidden xl:inline">
      Add a Property
    </span>
  </Link>

  {/* Auth */}
  <div className="scale-[0.85] lg:scale-95 xl:scale-100">
    {renderAuthButton()}
  </div>

  {/* Sidebar */}
  <Sheet
  open={isSidebarOpen}
  onOpenChange={setIsSidebarOpen}
>
  <SheetTrigger asChild>
    <Button
      size="icon"
      className={`
        h-9 w-9
        rounded-lg
        shrink-0

        transition-all duration-300

        ${
          isTransparentPage && !isScrolled
            ? `
              bg-yellow-400
              text-[#1F4B43]
              border border-yellow-500

              hover:bg-yellow-500
            `
            : `
              bg-white
              text-black
              border border-black

              hover:bg-gray-100
            `
        }
      `}
    >
      <Menu className="w-4 h-4" />
    </Button>
  </SheetTrigger>

  <SheetContent
    side="right"
    className="
      w-[280px]
      bg-white
      px-4
      py-5
    "
  >
    <SheetHeader className="mb-5">
      <SheetTitle>
        <Link to="/">
          <img
            src="https://res.cloudinary.com/dz6qkksvj/image/upload/w_160,h_48,c_fill,f_auto,q_auto/v1776766391/plotpatta-logo-removebg-preview_tvxfvw.png"
            alt="PlotPatta"
            className="
              h-[2.5rem]
              w-auto
              object-contain
            "
          />
        </Link>
      </SheetTitle>
    </SheetHeader>

    <SidebarLinks />
  </SheetContent>
</Sheet>
</div>
      </div>
    </nav>
  );
};

export default Navbar;








