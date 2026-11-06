import AppShell from "@/components/AppShell";
import TutorChat from "@/components/TutorChat";

/**
 * Maple — the guided math tutor (components/TutorChat.tsx against
 * POST /api/tutor). This page is only the shell; all conversation state,
 * parent controls and lesson context live in the client component. (The
 * pre-2026-11-05 static preview that used to live here is gone — it never
 * answered, which is exactly what a parent would have found first.)
 */
export default function AiTutor() {
  return (
    <AppShell title="Maple · Guided Math Help">
      <TutorChat />
    </AppShell>
  );
}
