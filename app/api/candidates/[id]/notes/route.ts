import { NextResponse } from "next/server";
import { getCandidate } from "@/lib/candidates";
import { addNote, notesFor } from "@/lib/notes";
import { currentRecruiter } from "@/lib/session";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return NextResponse.json(notesFor(id));
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!getCandidate(id)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const { body } = (await request.json()) as { body?: string };
  if (!body?.trim()) {
    return NextResponse.json({ error: "A note needs some text" }, { status: 400 });
  }
  const note = addNote(id, currentRecruiter().id, body.trim());
  return NextResponse.json(note, { status: 201 });
}
