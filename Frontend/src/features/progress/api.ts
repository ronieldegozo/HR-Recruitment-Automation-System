export const progressPaths = {
  mine: "/recruiter/progress",
  save: (start: string) => "/recruiter/progress/" + encodeURIComponent(start),
  byRecruiter: (id: string) => "/team-lead/recruiters/" + encodeURIComponent(id) + "/progress",
};