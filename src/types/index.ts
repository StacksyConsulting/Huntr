export type StageStatus = "completed" | "current" | "upcoming" | "skipped";

export type StageType =
  | "application"
  | "screening"
  | "phone_interview"
  | "technical"
  | "panel_interview"
  | "final_interview"
  | "offer"
  | "rejected";

export type JobStatus =
  | "applied"
  | "screening"
  | "interviewing"
  | "offer"
  | "rejected"
  | "accepted";

export interface StageDetails {
  interviewerName?: string;
  interviewerTitle?: string;
  interviewerLinkedIn?: string;
  purpose?: string;
  desiredNextStep?: string;
  notes?: string;
  duration?: string;
  location?: string;
}

export interface Stage {
  id: string;
  type: StageType;
  title: string;
  status: StageStatus;
  date?: string;
  details?: StageDetails;
}

export interface Job {
  id: string;
  company: string;
  position: string;
  location: string;
  salary?: string;
  status: JobStatus;
  appliedDate: string;
  lastActivity: string;
  companyColor: string;
  stages: Stage[];
}

export interface DashboardStats {
  totalApplied: number;
  screeningCalls: number;
  interviews: number;
  panelInterviews: number;
  offers: number;
  rejected: number;
  responseRate: number;
}
