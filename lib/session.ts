import type { Recruiter } from "./types";

/**
 * The signed-in recruiter. Sign-in is out of scope for this exercise, so the
 * app always acts as this recruiter. Anyone else, such as a hiring manager
 * opening a share link, is not signed in.
 */
export function currentRecruiter(): Recruiter {
  return { id: "rec_maya", name: "Maya Rao" };
}
