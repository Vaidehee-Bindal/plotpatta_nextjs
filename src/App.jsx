"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

import AppLayout from "./layouts/app-layout";
import ProtectedRoute from "./components/ui/protected-route";
import { ThemeProvider } from "./components/ui/theme-provider";
import { AdminRoute } from "./components/AdminRoute";
import { RouterCompatProvider } from "./lib/router-compat";

import LandingPage from "./views/landing";
import ErrorPage from "./views/ErrorPage";
import ThankYou from "./views/Thankyou_page";
import ClerkUsersPage from "./views/ClerkUsers";

const load = (loader) =>
  dynamic(loader, {
    ssr: false,
    loading: () => <PageLoader />,
  });

const PostJob = load(() => import("./views/post-job"));
const SavedJobs = load(() => import("./views/saved-jobs"));
const Contactus = load(() => import("./views/Contactus"));
const JobPage = load(() => import("./views/job"));
const AdminDashboard = load(() => import("./views/AdminDashboard"));
const AboutUs = load(() => import("./views/AboutUs"));
const Careers = load(() => import("./views/Careers"));
const PlansSelection = load(() => import("./components/PlansSelection"));
const MyDashboard = load(() => import("./views/MyDashboard"));
const EditJob = load(() => import("./views/dummypost"));
const SignInPage = load(() => import("./views/SignInPage"));
const SignUpPage = load(() => import("./views/SignUpPage"));
const HotDealPost = load(() => import("./views/hotdeal_post"));
const EditPlot = load(() => import("./views/dummypages"));
const PostBigChunk = load(() => import("./views/Bigchunk_Post"));
const AdminPanel = load(() => import("./views/AdminPanel"));
const Services = load(() => import("./views/Services"));
const Onboarding = load(() => import("./views/Onboarding"));
const JobDetails = load(() => import("./views/jobdetails"));
const AgentProfilePage = load(() => import("./views/Agent_details"));
const LandingPageWrapper = load(() => import("./routes/LandingPageWrapper"));
const JobListingWrapper = load(() => import("./routes/JobListingWrapper"));
const BlogPage = load(() => import("./components/blog/pages/BlogPage"));
const BlogDetail = load(() => import("./components/blog/pages/BlogDetail"));
const PackagesPage = load(() => import("./views/PackagesPage"));
const AdminPanelPayment = load(() => import("./views/AdminPanel_Payment"));
const SalesPage = load(() => import("./sales_dashboard/SalesPage"));

function PageLoader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background">
      <div className="flex flex-col items-center">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-green-500/20 blur-2xl animate-pulse" />
          <img
            src="https://res.cloudinary.com/dz6qkksvj/image/upload/w_160,h_48,c_fill,f_auto,q_auto/v1776766391/plotpatta-logo-removebg-preview_tvxfvw.png"
            alt="PlotPatta"
            className="relative w-40 sm:w-48 object-contain animate-pulse"
          />
        </div>
        <div className="mt-8 h-1.5 w-64 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-green-600" />
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          Plot Milega, Yahin Milega...!
        </p>
      </div>
    </div>
  );
}

function resolveRoute(pathname) {
  const segments = pathname.split("/").filter(Boolean);
  const [first, second, third, fourth, fifth] = segments;
  const exact = {
    "/": [LandingPage, {}],
    "/blogs": [BlogPage, {}],
    "/packages": [PackagesPage, {}],
    "/contact-us": [Contactus, {}],
    "/plans": [PlansSelection, {}],
    "/aboutus": [AboutUs, {}],
    "/sign-in": [SignInPage, {}],
    "/sign-up": [SignUpPage, {}],
    "/careers": [Careers, {}],
    "/post-plot": [PostJob, {}, "protected"],
    "/post-hotdeal": [HotDealPost, {}, "seller"],
    "/dashboard": [MyDashboard, {}, "protected"],
    "/thankyou": [ThankYou, {}],
    "/saved-plots": [SavedJobs, {}],
    "/onboarding": [Onboarding, {}, "protected"],
    "/services": [Services, {}],
    "/post-bigchunk-property": [PostBigChunk, {}, "protected"],
    "/admin": [AdminPanel, {}, "admin"],
    "/admin-projectpost": [AdminDashboard, {}, "admin"],
    "/clerkuserspage": [ClerkUsersPage, {}, "admin"],
    "/admin-panel-payment": [AdminPanelPayment, {}],
    "/sales-panel": [SalesPage, {}],
  };

  if (exact[pathname]) return exact[pathname];
  if (first === "blogs" && second)
    return [BlogDetail, { slug: second }];
  if (first === "agents" && second)
    return [AgentProfilePage, { id: second }];
  if (first === "jobs" && second) return [JobDetails, { id: second }];
  if (first === "edit-plot" && second) return [EditJob, { id: second }];
  if (first === "edit-plotinfo" && second) return [EditPlot, { id: second }];
  if (first === "plot" && fifth)
    return [
      JobPage,
      { city: second, plotType: third, locality: fourth, slug: fifth },
    ];
  if (segments.length === 1) return [LandingPageWrapper, { city: first }];
  if (segments.length === 2)
    return [JobListingWrapper, { city: first, type: second }];
  if (segments.length === 3)
    return [
      JobListingWrapper,
      { city: first, type: second, locality: third },
    ];
  return [ErrorPage, {}];
}

export default function App({ initialPath = "/" }) {
  const currentPath = usePathname() || initialPath;
  const [Page, params, guard] = resolveRoute(currentPath);
  let content = <Page />;

  if (guard === "protected") {
    content = <ProtectedRoute>{content}</ProtectedRoute>;
  } else if (guard === "seller") {
    content = (
      <ProtectedRoute allowedRoles={["Seller"]}>{content}</ProtectedRoute>
    );
  } else if (guard === "admin") {
    content = <AdminRoute>{content}</AdminRoute>;
  }

  return (
    <RouterCompatProvider params={params}>
      <ThemeProvider defaultTheme="dark" storageKey="plotpatta-ui-theme">
        <AppLayout>{content}</AppLayout>
      </ThemeProvider>
    </RouterCompatProvider>
  );
}
