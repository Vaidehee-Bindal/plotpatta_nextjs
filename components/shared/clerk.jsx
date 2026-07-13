"use client";

import * as ClerkReact from "@clerk/clerk-react";
import { cloneElement, isValidElement } from "react";

const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
const hasClerkKey = Boolean(publishableKey);

function previewAuth() {
  return {
    isLoaded: true,
    isSignedIn: false,
    user: null,
    userId: null,
    sessionId: null,
    session: null,
    getToken: async () => null,
    signOut: async () => {},
  };
}

export function ClerkProvider({ children, ...props }) {
  if (!hasClerkKey) return children;
  return (
    <ClerkReact.ClerkProvider publishableKey={publishableKey} {...props}>
      {children}
    </ClerkReact.ClerkProvider>
  );
}

export function useUser() {
  return hasClerkKey ? ClerkReact.useUser() : previewAuth();
}

export function useAuth() {
  return hasClerkKey ? ClerkReact.useAuth() : previewAuth();
}

export function useSession() {
  return hasClerkKey ? ClerkReact.useSession() : previewAuth();
}

export function useClerk() {
  return hasClerkKey
    ? ClerkReact.useClerk()
    : { signOut: async () => {}, openSignIn: () => {}, openSignUp: () => {} };
}

function ActionButton({ children, mode = "sign-in" }) {
  const href = mode === "sign-up" ? "/auth/sign-up" : "/auth/sign-in";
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

export function SignInButton({ children, ...props }) {
  if (hasClerkKey) return <ClerkReact.SignInButton {...props}>{children}</ClerkReact.SignInButton>;
  return <ActionButton>{children}</ActionButton>;
}

export function SignUpButton({ children, ...props }) {
  if (hasClerkKey) return <ClerkReact.SignUpButton {...props}>{children}</ClerkReact.SignUpButton>;
  return <ActionButton mode="sign-up">{children}</ActionButton>;
}

export function SignOutButton({ children, ...props }) {
  if (hasClerkKey) return <ClerkReact.SignOutButton {...props}>{children}</ClerkReact.SignOutButton>;
  return children || null;
}

export function SignedIn({ children }) {
  if (hasClerkKey) return <ClerkReact.SignedIn>{children}</ClerkReact.SignedIn>;
  return null;
}

export function SignedOut({ children }) {
  if (hasClerkKey) return <ClerkReact.SignedOut>{children}</ClerkReact.SignedOut>;
  return children;
}

export function UserButton(props) {
  if (hasClerkKey) return <ClerkReact.UserButton {...props} />;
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

export function SignIn(props) {
  if (hasClerkKey) return <ClerkReact.SignIn {...props} />;
  return <AuthPreview kind="sign-in" />;
}

export function SignUp(props) {
  if (hasClerkKey) return <ClerkReact.SignUp {...props} />;
  return <AuthPreview kind="sign-up" />;
}

export function UserProfile(props) {
  if (hasClerkKey) return <ClerkReact.UserProfile {...props} />;
  return <AuthPreview kind="profile" />;
}




