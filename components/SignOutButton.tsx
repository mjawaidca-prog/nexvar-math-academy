"use client";
import { useState } from "react";
import { useAuth, useClerk } from "@clerk/nextjs";
import { clerkEnabled } from "@/lib/clerk";

/**
 * Sign out of the Clerk account (dashboard → Account section, above the
 * delete zone).
 *
 * Identity note: this ends ONLY the Clerk account session. The
 * anonymous `mm_student` device cookie is a separate guest identity and
 * is deliberately left alone — progress saved on this device stays put,
 * and the account's profiles are untouched in the database (they are
 * back at the next sign-in).
 *
 * Clerk is env-gated (lib/clerk.ts): with no publishable key no
 * ClerkProvider is mounted, so the hooks live in an inner component
 * that renders only when Clerk is enabled — the same gate the sign-in
 * page applies. Rendering is further gated on a loaded, signed-in
 * session, so signed-out and cookie-only visitors never see the
 * button, and build-time prerender (session not yet loaded) emits
 * nothing.
 */
export default function SignOutButton() {
  if (!clerkEnabled) return null;
  return <ClerkSignOutButton />;
}

function ClerkSignOutButton() {
  const { isLoaded, isSignedIn } = useAuth();
  const { signOut } = useClerk();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isLoaded || !isSignedIn) return null;

  async function handleSignOut() {
    setBusy(true);
    setError(null);
    try {
      // Ends the current Clerk session and lands on the signed-out
      // home page.
      await signOut({ redirectUrl: "/" });
    } catch {
      setError("Sign-out did not complete. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="mt-1.5">
      <p className="text-ink2 text-[14px] max-w-[640px]">
        Signed in on a shared or family device? Sign out when you are
        done — your child profiles and progress stay saved to your
        account and are here when you sign back in.
      </p>
      <button
        type="button"
        onClick={handleSignOut}
        disabled={busy}
        className="mt-4 font-bold text-[14.5px] text-ink border border-line3 bg-white px-5 py-2.5 rounded-[12px] hover:bg-cream transition-colors disabled:opacity-45"
      >
        {busy ? "Signing out…" : "Sign out"}
      </button>
      {error ? (
        <p className="mt-3 text-[13.5px] font-semibold text-maple-deep">{error}</p>
      ) : null}
    </div>
  );
}
