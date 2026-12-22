export type Progress = {
  reportId: string; recruiterUserId: string; periodStart: string; periodEnd: string;
  candidatesReviewed: number; candidatesContacted: number; interviewsScheduled: number; notes: string | null;
};