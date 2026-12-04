import { describe, expect, it } from "vitest";
import { getCandidate, listCandidates } from "@/lib/candidates";

describe("candidates", () => {
  it("lists every seeded candidate", () => {
    expect(listCandidates()).toHaveLength(12);
  });

  it("finds a candidate by id", () => {
    expect(getCandidate("cand_01")?.name).toBe("Ananya Iyer");
    expect(getCandidate("missing")).toBeUndefined();
  });
});
