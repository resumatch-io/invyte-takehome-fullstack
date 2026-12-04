import { NextResponse } from "next/server";
import { getCandidate } from "@/lib/candidates";

// Public endpoint so the upcoming share page can load a candidate without signing in.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const candidate = getCandidate(id);
  if (!candidate) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(candidate);
}
