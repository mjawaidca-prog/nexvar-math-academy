"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { useAccess } from "@/lib/useAccess";
import { useInAppShell } from "@/lib/useInAppShell";

/**
 * Access gate for printable worksheets (upgrade plan v2, item 2),
 * mirroring the practice gate in AccessGate.tsx: signed-in accounts
 * whose plan is in good standing (trialing / active / comped —
 * teachers included) may print any unit's worksheet. Guests get the
 * sign-up card and expired accounts the renewal card, exactly as in
 * practice. When the access check cannot be completed (API
 * unavailable), the worksheet renders — the same fail-open display
 * behaviour as the practice and quiz gates.
 */

function LockCard({
  title,
  body,
  cta,
  href,
}: {
  title: string;
  body: string;
  cta?: string;
  href?: string;
}) {
  return (
    <section className="bg-white border border-line rounded-[20px] p-8 max-w-[560px] mx-auto text-center">
      <div className="text-[34px]">🔒</div>
      <h2 className="font-display font-extrabold text-[22px] mt-3">{title}</h2>
      <p className="text-ink2 text-[14.5px] mt-2 leading-relaxed">{body}</p>
      {cta && href ? (
        <Link
          href={href}
          className="inline-block mt-5 bg-maple text-white font-bold px-6 py-3 rounded-[13px]"
        >
          {cta}
        </Link>
      ) : null}
    </section>
  );
}

const SIGNUP_WORKSHEET = {
  title: "Worksheets come with a free account",
  body: "Printable worksheets — with an answer key for parents and teachers — are part of the full academy. Create a free account to print any unit's worksheet: your first month is free, no card needed.",
  cta: "Start your free month",
  href: "/sign-in",
};

const EXPIRED = {
  title: "Your free month has ended",
  body: "Everything your child has earned is saved and waiting — nothing is lost. Subscribe to a plan to keep printing worksheets and continue right where they left off.",
  cta: "See plans",
  href: "/#pricing",
};

// Inside the store shell there is no purchase path: the expired card is
// informational only (no plans link, no subscribe wording).
const EXPIRED_IN_SHELL = {
  title: "Your free month has ended",
  body: "Everything your child has earned is saved and waiting — nothing is lost. Once your plan is active again, you can keep printing worksheets and continue right where they left off.",
};

export default function WorksheetGate({ children }: { children: ReactNode }) {
  const { settled, access } = useAccess();
  const inShell = useInAppShell();
  if (!settled) {
    return (
      <div className="text-center text-ink3 font-semibold text-[14px] py-10">
        Checking your access…
      </div>
    );
  }
  if (access?.state === "guest") return <LockCard {...SIGNUP_WORKSHEET} />;
  if (access?.state === "expired") {
    return <LockCard {...(inShell ? EXPIRED_IN_SHELL : EXPIRED)} />;
  }
  return <>{children}</>;
}
