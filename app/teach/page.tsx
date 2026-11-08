import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import TeacherPanel from "@/components/TeacherPanel";

export const metadata: Metadata = {
  title: "For Teachers — Nexvar Math Academy",
  description:
    "Free teacher accounts for Nexvar Math Academy: create a class, share one code, and follow your students' Alberta-curriculum math progress.",
};

export default function TeachPage() {
  return (
    <AppShell title="For Teachers">
      <div className="mb-6 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          Your class, practising the Alberta curriculum
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          Nexvar Math Academy follows the Alberta math curriculum lesson
          by lesson, Grades 1–10. As a teacher you create a class, share
          one short code with your students&rsquo; families, and follow
          each child&rsquo;s practice, quiz results and mastery from
          here. Families keep their own accounts and progress — your
          class simply connects to them. Teacher accounts are free.
        </p>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          Wondering exactly what is covered? Browse the full{" "}
          <a href="/curriculum" className="text-maple-deep font-bold hover:underline">
            Alberta curriculum map
          </a>{" "}
          — every unit and lesson, with its outcome code.
        </p>
      </div>
      <TeacherPanel />
    </AppShell>
  );
}
