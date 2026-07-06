"use client";

import { cloneElement, isValidElement } from "react";

export function ClerkProvider({ children }) {
  return children;
}

export function useUser() {
  return {
    isLoaded: true,
    isSignedIn: false,
    user: null,
  };
}

export function useAuth() {
  return {
    isLoaded: true,
    isSignedIn: false,
    userId: null,
    sessionId: null,
    getToken: async () => null,
    signOut: async () => {},
  };
}

export function useSession() {
  return {
    isLoaded: true,
    isSignedIn: false,
    session: null,
  };
}

export function useClerk() {
  return {
    signOut: async () => {},
    openSignIn: () => {},
    openSignUp: () => {},
  };
}

function ActionButton({ children, mode = "sign-in" }) {
  const href = mode === "sign-up" ? "/sign-up" : "/sign-in";
  if (isValidElement(children)) {
    return cloneElement(children, {
      onClick: (event) => {
        children.props.onClick?.(event);
        window.location.href = href;
      },
    });
  }
  return <a href={href}>{children}</a>;
}

export function SignInButton({ children }) {
  return <ActionButton>{children}</ActionButton>;
}

export function SignUpButton({ children }) {
  return <ActionButton mode="sign-up">{children}</ActionButton>;
}

export function SignOutButton({ children }) {
  return children || null;
}

export function SignedIn() {
  return null;
}

export function SignedOut({ children }) {
  return children;
}

export function UserButton() {
  return null;
}

function AuthPreview({ kind }) {
  return (
    <div className="mx-auto w-full max-w-md rounded-lg border bg-white p-8 text-center shadow-sm">
      <h1 className="text-2xl font-semibold text-gray-900">
        {kind === "sign-up" ? "Create your account" : "Welcome back"}
      </h1>
      <p className="mt-3 text-sm text-gray-600">
        Authentication is disabled in this local UI preview.
      </p>
      <a
        href="/"
        className="mt-6 inline-flex rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white"
      >
        Return home
      </a>
    </div>
  );
}

export function SignIn() {
  return <AuthPreview kind="sign-in" />;
}

export function SignUp() {
  return <AuthPreview kind="sign-up" />;
}

export function UserProfile() {
  return <AuthPreview kind="profile" />;
}
