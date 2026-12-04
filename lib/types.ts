export type Stage = "Applied" | "Interviewed" | "Take-home" | "Shortlisted";

export type Candidate = {
  id: string;
  name: string;
  headline: string;
  location: string;
  yearsOfExperience: number;
  skills: string[];
  stage: Stage;
  /** Contact details: only the recruiter may see these. */
  email: string;
  phone: string;
};

export type Recruiter = { id: string; name: string };
