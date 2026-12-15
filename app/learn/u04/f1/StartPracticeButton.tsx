"use client";
import Link from "next/link";
import { useAccess } from "@/lib/useAccess";

/**
 * The F1 lesson's practice call-to-action. The muffin check in the
 * lesson is free for everyone, but the full practice set is not a
 * taste lesson, so a guest who taps "Start practice" would only hit
 * the sign-up gate. Guests therefore get an honest label and go
 * straight to sign-in; signed-in students keep the normal label and
 * open the F1 practice set directly. While access is still loading
 * (or the API is unavailable) the normal label shows — display fails
 * open, the gate itself is the enforcement point.
 */
export default function StartPracticeButton() {
  const { settled, access } = useAccess();
  const guest = settled && access !== null && !access.signedIn;
  return guest ? (
    <Link
      href="/sign-in"
      className="bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]"
    >
      Sign in for full practice
    </Link>
  ) : (
    <Link
      href="/practice/f1"
      className="bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]"
    >
      Start practice →
    </Link>
  );
}
