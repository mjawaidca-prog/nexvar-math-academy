import Link from "next/link";

/**
 * Dashboard discovery card for the placement check — for families who
 * just signed up and are not sure which grade their child should
 * start in. Pure link card; renders for everyone.
 */
export default function PlacementCard() {
  return (
    <section className="bg-white border border-line rounded-[20px] p-6 mt-6">
      <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-maple">
        New to the academy?
      </div>
      <h3 className="font-display font-bold text-[19px] mt-2">
        Find your child&rsquo;s level
      </h3>
      <p className="text-ink2 text-[14px] mt-1.5 max-w-[640px]">
        A short check — about fifteen questions drawn from our real unit
        quizzes — finds the grade where your child should start, instead of
        guessing. Nothing is recorded; it only gives you a starting point.
      </p>
      <Link
        href="/placement"
        className="inline-block mt-3.5 bg-maple text-white font-bold px-4 py-2 rounded-[11px] text-[13.5px]"
      >
        Find your level →
      </Link>
    </section>
  );
}
