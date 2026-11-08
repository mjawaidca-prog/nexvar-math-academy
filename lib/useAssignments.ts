"use client";
import { useEffect, useState } from "react";

export interface StudentAssignment {
  id: string;
  className: string;
  teacherName: string;
  kind: string;
  unitSlug: string;
  unitTitle: string;
  lessonSlug: string | null;
  lessonTitle: string | null;
  quizForm: string | null;
  dueDate: string | null;
  href: string;
  label: string;
  done: boolean;
  coversLessons: string[];
  coversQuizzes: string[];
}

/**
 * Reads GET /api/assignments (child view) once on mount — the active
 * profile's teacher assignments with done flags and the coverage
 * arrays the access gates match on. Fails open (empty list): the API
 * remains the enforcement point for the lapsed-account override.
 */
export function useAssignments(): {
  settled: boolean;
  assignments: StudentAssignment[];
  studentName: string | null;
} {
  const [state, setState] = useState<{
    settled: boolean;
    assignments: StudentAssignment[];
    studentName: string | null;
  }>({ settled: false, assignments: [], studentName: null });

  useEffect(() => {
    let live = true;
    fetch("/api/assignments")
      .then((r) => r.json())
      .then((json) => {
        if (live) {
          setState({
            settled: true,
            assignments:
              json && json.ok === true && Array.isArray(json.assignments)
                ? (json.assignments as StudentAssignment[])
                : [],
            studentName:
              json && typeof json.studentName === "string"
                ? json.studentName
                : null,
          });
        }
      })
      .catch(() => {
        if (live) setState({ settled: true, assignments: [], studentName: null });
      });
    return () => {
      live = false;
    };
  }, []);

  return state;
}
