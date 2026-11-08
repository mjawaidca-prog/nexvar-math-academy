import Link from "next/link";
import MapleLeafMark from "@/components/MapleLeafMark";

export const metadata = {
  title: "Privacy Policy — Nexvar Math Academy",
  description:
    "How Nexvar Math Academy collects, uses and protects your family's information.",
};

/**
 * Privacy policy (effective November 7, 2026). Written to match what the
 * product actually does: Clerk authentication, progress stored in a
 * Canadian-region database, Stripe billing on the web, the Maple tutor
 * (OpenAI) for math help, essential cookies only, no advertising and no
 * third-party behavioural tracking.
 */
export default function PrivacyPage() {
  return (
    <main className="bg-cream min-h-screen">
      <div className="max-w-[760px] mx-auto px-5 py-12">
        <Link href="/" className="flex items-center gap-2 font-display font-bold text-ink">
          <MapleLeafMark size={24} /> Nexvar Math Academy
        </Link>
        <h1 className="font-display font-extrabold text-[34px] text-ink mt-8">
          Privacy Policy
        </h1>
        <p className="text-ink3 text-[14px] font-medium mt-2">
          Effective November 7, 2026 · Nexvar Lab Inc., Calgary, Alberta, Canada
        </p>

        <div className="text-ink2 text-[15.5px] leading-relaxed mt-8 space-y-7">
          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">Who we are</h2>
            <p className="mt-2">
              Nexvar Math Academy is operated by Nexvar Lab Inc. (&ldquo;we&rdquo;,
              &ldquo;us&rdquo;). We provide online mathematics practice for
              Grades 1–10, aligned with the Alberta curriculum. Questions about
              this policy or your information:{" "}
              <a href="mailto:hello@nexvarlab.com" className="text-maple font-semibold">
                hello@nexvarlab.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">
              Accounts are held by adults
            </h2>
            <p className="mt-2">
              Accounts are created by a parent or guardian. Children learn under
              child profiles that the account holder creates — each profile
              holds only a display name (a first name or nickname is enough) and
              a grade level. We never ask children for an email address, a home
              address, or any other contact information.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">
              Information we collect
            </h2>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>
                <strong className="text-ink">Account information:</strong> the
                account holder&rsquo;s email address and sign-in credentials,
                managed by our authentication provider, Clerk.
              </li>
              <li>
                <strong className="text-ink">Learning progress:</strong> lessons
                completed, practice and quiz results, XP and streaks, stored
                per child profile so progress follows the account on any device.
              </li>
              <li>
                <strong className="text-ink">Subscription status:</strong>{" "}
                whether the account is on a trial or a paid plan. Payments are
                processed by Stripe on our website; your card details go to
                Stripe and never touch our servers.
              </li>
              <li>
                <strong className="text-ink">Maple tutor messages:</strong> the
                math questions and chat messages a learner sends to Maple, our
                automated math coach, so it can reply with hints and
                explanations. Maple is designed for math only and is instructed
                never to ask for or repeat personal information.
              </li>
              <li>
                <strong className="text-ink">Essential technical data:</strong>{" "}
                cookies and similar storage needed to keep you signed in,
                remember the active child profile on a device, and save
                on-device preferences such as tutor settings.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">
              Where information is stored
            </h2>
            <p className="mt-2">
              Our application database is hosted in Canada (the Canada Central
              region). Service providers that process information for us
              include Clerk (authentication), Stripe (payments, on the web
              only) and OpenAI (powering Maple&rsquo;s replies). Each processes
              information only to provide its service to us.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">
              What we do not do
            </h2>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>We do not sell or rent personal information.</li>
              <li>We do not show advertising, and we do not use third-party behavioural tracking or advertising cookies.</li>
              <li>We do not ask children for personal information, and child profiles require nothing beyond a display name and grade.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">
              How we use information
            </h2>
            <p className="mt-2">
              To run the academy: signing you in, saving and showing learning
              progress, enforcing plan limits (such as the number of child
              profiles), answering with Maple, processing subscriptions, and
              keeping the service secure. We may email the account holder about
              the account or the service itself.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">
              Your choices and rights
            </h2>
            <p className="mt-2">
              The account holder can edit or delete child profiles at any time
              from the dashboard, and can delete the whole account — sign-in,
              profiles and progress — at any time from the dashboard&rsquo;s
              Account section. The account holder can also ask us to access,
              correct or export the account&rsquo;s information by emailing{" "}
              <a href="mailto:hello@nexvarlab.com" className="text-maple font-semibold">
                hello@nexvarlab.com
              </a>
              . When an account is deleted, its profiles and progress are
              deleted with it, subject to routine backup cycles and legal
              record-keeping (for example, payment records held by Stripe).
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">Retention</h2>
            <p className="mt-2">
              Progress is kept while the account exists — including after a
              trial or subscription ends, so a family that returns finds
              everything where they left it. Information is deleted on request
              as described above.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">Changes</h2>
            <p className="mt-2">
              If this policy changes in a way that matters, we will update this
              page and note the new effective date. Continuing to use Nexvar
              Math Academy after a change means the updated policy applies.
            </p>
          </section>
        </div>

        <p className="mt-12 text-[13.5px] text-ink3 font-medium">
          See also our{" "}
          <Link href="/terms" className="text-maple font-semibold">
            Terms of Use
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
