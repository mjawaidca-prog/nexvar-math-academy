import Link from "next/link";
import AppShell from "@/components/AppShell";
import DashboardStats from "@/components/DashboardStats";
import DashboardGreeting from "@/components/DashboardGreeting";
import ProfileSwitcher from "@/components/ProfileSwitcher";
import BcDashboardLink from "@/components/BcDashboardLink";
import UsDashboardLink from "@/components/UsDashboardLink";
import SkDashboardLink from "@/components/SkDashboardLink";
import OnDashboardLink from "@/components/OnDashboardLink";
import MbDashboardLink from "@/components/MbDashboardLink";
import DeleteAccountButton from "@/components/DeleteAccountButton";
import SignOutButton from "@/components/SignOutButton";
import JoinClassCard from "@/components/JoinClassCard";
import AssignmentsCard from "@/components/AssignmentsCard";
import GuidedClassCard from "@/components/GuidedClassCard";
import PlacementCard from "@/components/PlacementCard";
import ReviewCard from "@/components/ReviewCard";
import TrialBanner from "@/components/TrialBanner";
import ContinueLearningCard from "@/components/ContinueLearningCard";
import StreakCard from "@/components/StreakCard";
import BadgesCard from "@/components/BadgesCard";
import ProfileSetupPrompt from "@/components/ProfileSetupPrompt";

export default function Dashboard() {
  return (
    <AppShell title={<DashboardGreeting />}>
      <TrialBanner />
      <ProfileSetupPrompt />
      <ProfileSwitcher />
      <BcDashboardLink />
      <UsDashboardLink />
      <SkDashboardLink />
      <OnDashboardLink />
      <MbDashboardLink />
      <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
        <div className="space-y-5">
          <ContinueLearningCard />
          <section className="bg-white border border-line rounded-[20px] p-6">
            <h3 className="font-display font-bold text-[19px]">Topics to review</h3>
            <p className="text-ink2 text-[14px] mt-1.5 leading-relaxed">
              Questions missed in practice come back in the Review round,
              spaced out over days so they stick. When a round is waiting,
              it appears on this dashboard with the real questions.
            </p>
            <Link href="/review" className="inline-block mt-4 font-bold text-mgreen text-[14.5px]">Open the Review round →</Link>
          </section>
          <DashboardStats />
        </div>
        <aside className="space-y-4">
          <Link href="/ai-tutor" className="block bg-gradient-to-br from-mblue to-[#2c5f9e] text-white rounded-[20px] p-6">
            <div className="font-display font-bold text-[19px]">Ask Maple</div>
            <p className="text-white/85 text-[14px] mt-1">Stuck? Maple gives a hint, never the answer.</p>
            <span className="inline-block mt-3.5 bg-white text-mblue font-bold px-4 py-2 rounded-[11px] text-[13.5px]">Chat with Maple →</span>
          </Link>
          <StreakCard />
          <BadgesCard />
          <section className="bg-white border border-line rounded-[20px] p-6">
            <h3 className="font-display font-bold text-[17px]">Certificates</h3>
            <p className="text-ink2 text-[13.5px] mt-1">A printable certificate for every unit quiz passed — name, unit, and the day it was mastered.</p>
            <Link href="/certificates" className="inline-block mt-3 font-bold text-maple text-[14.5px]">View mastery certificates →</Link>
          </section>
          <section className="bg-white border border-line rounded-[20px] p-6">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-maple">Guided classes</div>
            <h3 className="font-display font-bold text-[18px] mt-2">A weekly plan, set for you</h3>
            <p className="text-ink2 text-[14px] mt-1">Guided Classes are live: join the free class for your grade and Maple follows a weekly plan set by our learning team.</p>
            <Link href="/guided" className="inline-block mt-3.5 bg-mgreen text-white font-bold px-4 py-2 rounded-[11px] text-[13.5px]">See Guided Classes →</Link>
          </section>
        </aside>
      </div>
      <PlacementCard />
      <GuidedClassCard />
      <AssignmentsCard />
      <ReviewCard />
      <JoinClassCard />
      <section className="bg-white border border-line rounded-[20px] p-6 mt-6">
        <h3 className="font-display font-bold text-[19px]">Account</h3>
        <SignOutButton />
        <div className="border-t border-line mt-6 pt-5">
          <p className="text-ink2 text-[14px] mb-4 max-w-[640px]">
            Deleting your account permanently removes your sign-in, every
            child profile, and all learning progress. If you only need a
            break, your progress is kept even after a trial or subscription
            ends — there is no need to delete.
          </p>
          <DeleteAccountButton />
        </div>
      </section>
    </AppShell>
  );
}
