import { NextResponse } from "next/server";
import { CURRICULUM } from "@/lib/curriculum";

/**
 * The full curriculum tree (grades → units → lessons) for pickers —
 * currently the teacher assignment form. The same data the lesson
 * pages render from, exposed read-only.
 */
export async function GET() {
  return NextResponse.json({ ok: true, grades: CURRICULUM });
}
