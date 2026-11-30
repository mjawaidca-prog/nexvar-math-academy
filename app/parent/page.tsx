import AppShell from "@/components/AppShell";
import ParentOverview from "@/components/ParentOverview";

/**
 * Parent dashboard — real account data only (child profiles,
 * subscription state, saved progress), rendered by ParentOverview
 * from /api/profiles and /api/progress. The Sprint 0 version of this
 * page showed sample children and figures; those are gone — where
 * the account has no data yet, the page says so plainly.
 */
export default function ParentPage() {
  return (
    <AppShell title="Parent dashboard">
      <ParentOverview />
    </AppShell>
  );
}
