import type { Student, User } from "@prisma/client";
import { prisma } from "./db";
import { profileAllowanceFor } from "./access";

// Child profiles (plan §4): a profile IS a Student row linked to the
// account (userId). Profiles are ordered by createdAt — the order is the
// allowance order, so the earliest profiles keep recording when a plan
// shrinks and later ones pause (never deleted, progress stays readable).

export interface ProfileView {
  id: string;
  /** The child's display name, or null when never set (the account's
   *  original profile predates naming; UIs apply their own fallback). */
  name: string | null;
  grade: number;
  /** The profile's region ("Alberta" | "BC" | "United States") — the
   *  profile sees that region's grades/units/lessons (lib/provinces.ts). */
  province: string;
  xp: number;
  /** True when this profile is beyond the account's recording allowance. */
  locked: boolean;
}

export interface ProfileContext {
  profiles: ProfileView[];
  activeId: string;
  allowance: number;
  /** True when the ACTIVE profile is beyond the allowance. */
  profileLocked: boolean;
  /** Shape accessInfoFor() expects for its profile block. */
  accessProfile: { locked: boolean; allowance: number; count: number };
}

/** The account's profiles in createdAt (allowance) order. */
export async function listAccountStudents(userId: string): Promise<Student[]> {
  return prisma.student.findMany({
    where: { userId },
    orderBy: { createdAt: "asc" },
  });
}

function toView(student: Student, index: number, allowance: number): ProfileView {
  return {
    id: student.id,
    name: student.displayName,
    grade: student.grade,
    province: student.province,
    xp: student.xpTotal,
    locked: index >= allowance,
  };
}

/**
 * Full profile context for an account + its resolved active student:
 * the list for the switcher, and whether the active profile may record.
 */
export async function profileContextFor(
  user: User,
  activeStudentId: string
): Promise<ProfileContext> {
  const students = await listAccountStudents(user.id);
  const allowance = profileAllowanceFor(user);
  const profiles = students.map((s, i) => toView(s, i, allowance));
  const activeIndex = students.findIndex((s) => s.id === activeStudentId);
  const profileLocked = activeIndex >= allowance;
  return {
    profiles,
    activeId: activeStudentId,
    allowance,
    profileLocked,
    accessProfile: {
      locked: profileLocked,
      allowance,
      count: students.length,
    },
  };
}
