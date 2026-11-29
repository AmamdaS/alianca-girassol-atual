import type { Application, DemoEvent, Job } from "./pilot";

export interface ReportFilters {
  start: string;
  end: string;
  jobId: string;
  unit: string;
  format: string;
}

export function companyReport(jobs: Job[], applications: Application[], events: DemoEvent[], filters: ReportFilters, isDemo: boolean) {
  const selectedJobs = jobs.filter((job) =>
    (!filters.jobId || job.id === filters.jobId) &&
    (!filters.unit || (job.unit || job.city) === filters.unit) &&
    (!filters.format || job.format === filters.format),
  );
  const ids = new Set(selectedJobs.map((job) => job.id));
  const start = filters.start ? new Date(`${filters.start}T00:00:00`).getTime() : -Infinity;
  const end = filters.end ? new Date(`${filters.end}T23:59:59.999`).getTime() : Infinity;
  const cohort = applications.filter((application) => ids.has(application.job_id) && Date.parse(application.created_at) >= start && Date.parse(application.created_at) <= end);
  const cohortIds = new Set(cohort.map((application) => application.id));
  const selectedEvents = events.filter((event) => cohortIds.has(event.application_id));
  const firstReturns = cohort.map((application) => {
    const first = selectedEvents.filter((event) => event.application_id === application.id && event.kind === "feedback" && Date.parse(event.created_at) >= Date.parse(application.created_at)).sort((left, right) => Date.parse(left.created_at) - Date.parse(right.created_at))[0];
    return first ? Date.parse(first.created_at) - Date.parse(application.created_at) : null;
  }).filter((value): value is number => value !== null).sort((left, right) => left - right);
  const middle = Math.floor(firstReturns.length / 2);
  const medianHours = firstReturns.length ? (firstReturns.length % 2 ? firstReturns[middle] : (firstReturns[middle - 1] + firstReturns[middle]) / 2) / 3600000 : null;
  const completedInterviews = new Set(selectedEvents.filter((event) => event.kind === "stage" && event.detail.endsWith("→ Entrevista realizada")).map((event) => event.application_id));
  const agreements = selectedEvents.filter((event) => event.kind === "agreement");
  return {
    selectedJobs,
    applications: cohort.length,
    withFeedback: isDemo ? firstReturns.length : null,
    withoutFeedback: isDemo ? cohort.length - firstReturns.length : null,
    medianHours: isDemo ? medianHours : null,
    interviews: isDemo ? completedInterviews.size : null,
    hires: cohort.filter((application) => !!application.hired_at).length,
    agreements: isDemo ? agreements : null,
  };
}

export function reportCsv(rows: string[][]) {
  return rows.map((row) => row.map((value) => `"${(/^[\s]*[=+\-@\t\r]/.test(value) ? "'" : "") + value.replace(/"/g, '""')}"`).join(";")).join("\r\n");
}
