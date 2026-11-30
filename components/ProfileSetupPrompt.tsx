"use client";
import { useProfiles } from "@/lib/useProfiles";

/**
 * First-use onboarding prompt. A brand-new account silently inherits
 * the anonymous device profile (lib/student.ts): its name is null,
 * its grade/province are defaults, and nothing anywhere asked the
 * parent to set the child up. When the signed-in account's ACTIVE
 * profile is still that unnamed default, this card says so plainly
 * and takes the parent straight to the existing ProfileSwitcher
 * "Add a child" form below (id="profile-switcher") — the profile
 * system itself is unchanged, this is only the missing prompt.
 *
 * Renders nothing for guests, for accounts whose active profile is
 * named, and while profiles load.
 */
export default function ProfileSetupPrompt() {
  const { settled, data } = useProfiles();
  if (!settled || !data || !data.signedIn) return null;

  const active = data.profiles.find((p) => p.id === data.activeId);
  if (!active || active.name?.trim()) return null;

  function goToSetup() {
    const el = document.getElementById("profile-switcher");
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      el.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
    }, 450);
  }

  return (
    <section className="bg-maple-soft/60 border-[1.5px] border-maple rounded-[20px] p-6 mb-6">
      <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-maple">
        👋 One quick setup step
      </div>
      <h3 className="font-display font-bold text-[19px] mt-2">
        Set up your child&rsquo;s profile
      </h3>
      <p className="text-ink2 text-[14.5px] mt-1.5 leading-relaxed max-w-[640px]">
        This account is still learning under a blank profile (Grade{" "}
        {active.grade} · {active.province}), so progress is being saved
        without a name. Add your child&rsquo;s name, grade and province
        in the &ldquo;Who&rsquo;s learning?&rdquo; section below — it
        takes under a minute, and their lessons, streak and badges will
        follow the right child.
      </p>
      <button
        type="button"
        onClick={goToSetup}
        className="mt-4 bg-maple text-white font-bold px-5 py-2.5 rounded-[12px] text-[14px]"
      >
        Set up the profile ↓
      </button>
    </section>
  );
}
