import { describe, expect, it } from "vitest";
import { formatYears } from "@/lib/format";
import { addNote, deleteNote, notesFor } from "@/lib/notes";

describe("notes", () => {
  it("adds a note to a candidate", () => {
    const note = addNote("cand_01", "rec_maya", "Strong React answers");
    expect(notesFor("cand_01")).toContainEqual(note);
  });

  it("deletes a note", () => {
    const note = addNote("cand_02", "rec_maya", "Follow up on Friday");
    deleteNote(note.id);
  });
});

describe("formatYears", () => {
  it("uses the singular for one year", () => {
    expect(formatYears(1)).toBe("1 year");
    expect(formatYears(4)).toBe("4 years");
  });
});
