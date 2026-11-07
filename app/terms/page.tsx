import Link from "next/link";
import MapleLeafMark from "@/components/MapleLeafMark";

export const metadata = {
  title: "Terms of Use — Nexvar Math Academy",
  description: "The terms that govern using Nexvar Math Academy.",
};

/** Terms of use (effective November 7, 2026). */
export default function TermsPage() {
  return (
    <main className="bg-cream min-h-screen">
      <div className="max-w-[760px] mx-auto px-5 py-12">
        <Link href="/" className="flex items-center gap-2 font-display font-bold text-ink">
          <MapleLeafMark size={24} /> Nexvar Math Academy
        </Link>
        <h1 className="font-display font-extrabold text-[34px] text-ink mt-8">
          Terms of Use
        </h1>
        <p className="text-ink3 text-[14px] font-medium mt-2">
          Effective November 7, 2026 · Nexvar Lab Inc., Calgary, Alberta, Canada
        </p>

        <div className="text-ink2 text-[15.5px] leading-relaxed mt-8 space-y-7">
          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">The service</h2>
            <p className="mt-2">
              Nexvar Math Academy provides online mathematics lessons, practice
              and quizzes for Grades 1–10, aligned with the Alberta curriculum,
              together with Maple, an automated math coach that gives hints and
              explanations. It is a learning support tool and does not replace
              school instruction. By using the service you accept these terms.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">Accounts</h2>
            <p className="mt-2">
              Accounts are for adults (parents and guardians). The account
              holder is responsible for the child profiles on the account and
              for keeping sign-in credentials private. One account serves one
              household.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">
              Free trial and subscriptions
            </h2>
            <p className="mt-2">
              New accounts include a 30-day free trial; no payment card is
              required to start. Paid plans are sold on our website and billed
              through Stripe in Canadian dollars, GST included: Student at
              $19/month or $169/year, and Family (up to 4 child profiles) at
              $34/month or $299/year. Subscriptions renew automatically until
              cancelled; you can cancel any time through the billing portal on
              our website, and access continues until the end of the paid
              period. When a trial or subscription ends, learning progress is
              preserved, and lessons are locked until a plan is active again.
              Our mobile apps are for signing in and learning; they do not sell
              subscriptions.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">Fair use</h2>
            <p className="mt-2">
              Please don&rsquo;t misuse the service: no sharing accounts outside
              your household, no attempting to disrupt or reverse-engineer the
              platform, and no submitting unlawful or harmful content. Maple is
              for mathematics help; it may decline other topics.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">Content</h2>
            <p className="mt-2">
              Lessons, questions, graphics and software are © 2026 Nexvar Lab
              Inc. and are provided for your family&rsquo;s learning. Curriculum
              alignment references Alberta Education program outcomes; Alberta
              Education does not endorse this product.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">
              Availability and liability
            </h2>
            <p className="mt-2">
              We work to keep the service available and accurate, but it is
              provided &ldquo;as is&rdquo; without warranties of any kind. To
              the extent permitted by law, our liability for any claim arising
              from the service is limited to the amounts you paid us in the 12
              months before the claim.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-[19px] text-ink">
              Governing law and contact
            </h2>
            <p className="mt-2">
              These terms are governed by the laws of Alberta and Canada. If we
              change these terms materially, we will update this page with a
              new effective date. Questions:{" "}
              <a href="mailto:hello@nexvarlab.com" className="text-maple font-semibold">
                hello@nexvarlab.com
              </a>
              .
            </p>
          </section>
        </div>

        <p className="mt-12 text-[13.5px] text-ink3 font-medium">
          See also our{" "}
          <Link href="/privacy" className="text-maple font-semibold">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
