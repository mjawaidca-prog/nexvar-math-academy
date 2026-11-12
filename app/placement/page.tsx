import AppShell from "@/components/AppShell";
import PlacementRunner from "@/components/PlacementRunner";
import { PLACEMENT_BLOCKS, PLACEMENT_START_INFO } from "@/lib/placement";

/**
 * "Find your level" — public placement check (works for guests and
 * signed-in families alike; it is a sign-up funnel). The pools are
 * built server-side from the real Quiz A sets by lib/placement.ts;
 * the runner writes no progress records.
 */
export default function PlacementPage() {
  return (
    <AppShell title="Find Your Level">
      <PlacementRunner
        blocks={PLACEMENT_BLOCKS}
        startInfo={PLACEMENT_START_INFO}
      />
    </AppShell>
  );
}
