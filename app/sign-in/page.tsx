import Link from "next/link";
import { SignIn } from "@clerk/nextjs";
import MarketingNav from "@/components/MarketingNav";
import MapleLeafMark from "@/components/MapleLeafMark";
import { clerkEnabled } from "@/lib/clerk";

export default function SignInPage() {
  return (
    <div>
      <MarketingNav />
      <main className="max-w-[640px] mx-auto px-5 py-14 flex flex-col items-center">
        {clerkEnabled ? (
          <>
            <h1 className="font-display font-extrabold text-[28px] tracking-tight mb-6">
              Welcome back 🍁
            </h1>
            <SignIn fallbackRedirectUrl="/dashboard" />
          </>
        ) : (
          <div className="bg-white border border-line rounded-[22px] p-8 text-center max-w-[520px]">
            <div className="flex justify-center">
              <MapleLeafMark size={40} />
            </div>
            <h1 className="font-display font-extrabold text-[26px] tracking-tight mt-4">
              Accounts are coming soon
            </h1>
            <p className="text-ink2 text-[15.5px] leading-relaxed mt-3">
              You&apos;re learning as a guest for now — and your progress already
              saves on this device: XP, streaks, lesson mastery and quiz results
              are all kept in your browser profile.
            </p>
            <p className="text-ink2 text-[15.5px] leading-relaxed mt-3">
              When accounts launch, the progress on this device will be linked to
              your new account so nothing is lost.
            </p>
            <div className="flex gap-3 justify-center mt-6 flex-wrap">
              <Link
                href="/dashboard"
                className="bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]"
              >
                Go to my dashboard →
              </Link>
              <Link
                href="/practice"
                className="bg-white border border-line3 font-bold px-6 py-3 rounded-[13px]"
              >
                Keep practising
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
