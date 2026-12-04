import seed from "@/data/candidates.json";
import type { Candidate } from "./types";

/**
 * The candidates for one open role. Data lives in memory for this exercise:
 * swap in any database you like (SQLite, Postgres, a JSON file on disk).
 */
const candidates: Candidate[] = seed as Candidate[];

export function listCandidates(): Candidate[] {
  return candidates;
}

export function getCandidate(id: string): Candidate | undefined {
  return candidates.find((candidate) => candidate.id === id);
}
