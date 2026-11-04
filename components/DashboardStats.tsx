"use client";
import StatTile from "./StatTile";
import { useProgress } from "@/lib/useProgress";

/**
 * Dashboard stat tiles. Shows the Sprint 0 mocked numbers until real saved
 * progress loads from /api/progress; once it does, lessons done, XP, quiz
 * average and streak are the student's real values.
 */
export default function DashboardStats() {
  const data = useProgress();

  if (!data) {
    return (
      <div className="grid grid-cols-3 gap-4">
        <StatTile label="Lessons done" value="7" delta="this month" />
        <StatTile label="Avg quiz score" value="86%" color="#3FAE6E" />
        <StatTile label="Day streak" value="5" color="#E0A23C" delta="keep it going ⚡" />
      </div>
    );
  }

  const entries = Object.values(data.progress);
  const lessonsDone = entries.filter(
    (p) => p.status === "mastered" || p.status === "completed"
  ).length;
  const quizResults = Object.values(data.quiz).flatMap((byForm) => Object.values(byForm));
  const avgQuiz =
    quizResults.length > 0
      ? Math.round(quizResults.reduce((sum, q) => sum + q.scorePct, 0) / quizResults.length)
      : null;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatTile label="Lessons mastered" value={String(lessonsDone)} delta="saved progress" />
      <StatTile label="XP total" value={String(data.student.xpTotal)} color="#C8392B" delta="10 XP per correct answer" />
      <StatTile
        label="Avg quiz score"
        value={avgQuiz != null ? `${avgQuiz}%` : "—"}
        color="#3FAE6E"
        delta={avgQuiz != null ? "your latest forms" : "no quizzes yet"}
      />
      <StatTile
        label="Day streak"
        value={String(data.student.streak)}
        color="#E0A23C"
        delta={data.student.streak > 0 ? "keep it going ⚡" : "practise today to start one"}
      />
    </div>
  );
}
