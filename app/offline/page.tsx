import Link from "next/link";
import MapleLeafMark from "@/components/MapleLeafMark";

export const metadata = {
  title: "You're offline — Nexvar Math Academy",
};

/** Shown by the service worker when a navigation fails without a network. */
export default function OfflinePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 py-16 text-center">
      <MapleLeafMark size={56} />
      <h1 className="mt-6 font-display text-3xl font-extrabold text-ink">
        You&apos;re offline
      </h1>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink2">
        Nexvar Math Academy needs an internet connection for lessons, practice
        and Maple. Your progress is saved safely — check your connection and
        try again.
      </p>
      <Link
        href="/"
        className="mt-7 rounded-full bg-maple px-6 py-2.5 font-display text-[15px] font-bold text-white"
      >
        Try again
      </Link>
    </main>
  );
}
