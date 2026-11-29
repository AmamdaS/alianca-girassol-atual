import { describe, expect, it } from "vitest";
import { companyReport, reportCsv } from "./companyReport";
import { demoJobs, type Application, type DemoEvent } from "./pilot";

const application = (id: string, jobId: string, createdAt: string): Application => ({
  id, user_id: id, job_id: jobId, status: "received", consent_contact: false,
  contact_updated_at: createdAt, created_at: createdAt, updated_at: createdAt,
  interview_at: null, offer_at: null, hired_at: null, retained_at: null,
});
const apps = [application("one", demoJobs[0].id, "2026-11-01T10:00:00Z"), application("two", demoJobs[0].id, "2026-11-01T10:00:00Z"), application("other", demoJobs[1].id, "2026-11-01T10:00:00Z")];
const event = (applicationId: string, kind: DemoEvent["kind"], detail: string, createdAt: string): DemoEvent => ({ id: `${applicationId}-${createdAt}`, application_id: applicationId, kind, detail, created_at: createdAt, actor: "Equipe fictícia" });
const events = [event("one", "stage", "Recebida → Em análise", "2026-11-01T11:00:00Z"), event("one", "feedback", "Retorno", "2026-11-01T12:00:00Z"), event("one", "feedback", "Segundo retorno", "2026-11-01T13:00:00Z"), event("two", "feedback", "Retorno", "2026-11-01T14:00:00Z"), event("two", "stage", "Entrevista agendada → Entrevista realizada", "2026-11-01T15:00:00Z")];
const filters = { start: "", end: "", jobId: demoJobs[0].id, unit: "", format: "" };

describe("relatório empresarial", () => {
  it("usa a primeira devolutiva, não a mudança interna, e calcula a mediana", () => {
    const report = companyReport(demoJobs, apps, events, filters, true);
    expect(report.applications).toBe(2);
    expect(report.withFeedback).toBe(2);
    expect(report.withoutFeedback).toBe(0);
    expect(report.medianHours).toBe(3);
    expect(report.interviews).toBe(1);
  });
  it("filtra vaga, unidade, modalidade e período sem misturar registros", () => {
    expect(companyReport(demoJobs, apps, events, { ...filters, unit: "Equipe administrativa", format: "Remoto" }, true).applications).toBe(2);
    expect(companyReport(demoJobs, apps, events, { ...filters, format: "Presencial" }, true).applications).toBe(0);
    expect(companyReport(demoJobs, apps, events, { ...filters, start: "2026-11-03" }, true).applications).toBe(0);
  });
  it("não inventa devolutivas ou entrevistas realizadas no piloto", () => {
    const report = companyReport(demoJobs, apps, [], filters, false);
    expect(report.withFeedback).toBeNull();
    expect(report.withoutFeedback).toBeNull();
    expect(report.interviews).toBeNull();
    expect(report.medianHours).toBeNull();
  });
  it("protege contra fórmulas e aspas em CSV", () => {
    expect(reportCsv([["=1+1", 'Valor "citado"']])).toBe('"\'=1+1";"Valor ""citado"""');
  });
});
