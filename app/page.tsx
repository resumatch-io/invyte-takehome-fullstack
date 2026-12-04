import { listCandidates } from "@/lib/candidates";
import { formatYears } from "@/lib/format";
import { currentRecruiter } from "@/lib/session";

/** The recruiter's board: every candidate for the role. Build the share flow from here. */
export default function BoardPage() {
  const recruiter = currentRecruiter();
  const candidates = listCandidates();
  return (
    <main>
      <h1>Senior Frontend Engineer</h1>
      <p className="muted">
        Signed in as {recruiter.name} · {candidates.length} candidates
      </p>
      <ul className="list">
        {candidates.map((candidate) => (
          <li key={candidate.id} className="card">
            <div>
              <strong>{candidate.name}</strong>
              <div className="muted">
                {candidate.headline} · {candidate.location} ·{" "}
                {formatYears(candidate.yearsOfExperience)}
              </div>
              <div className="muted">{candidate.email}</div>
            </div>
            <span className="tag">{candidate.stage}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
