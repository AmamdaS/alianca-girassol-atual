import { afterEach, describe, expect, it, vi } from "vitest";
import {
  demoJobs,
  demoProfile,
  emptyProfile,
  girassolIndex,
  impactMetrics,
  initialInterview,
  interviewDateLabel,
  addCalendarDays,
  parseCalendarDate,
  retentionMilestones,
  retentionMetrics,
  salaryLabel,
  validateInterview,
  type Application,
} from "./pilot";

describe("Índice Girassol", () => {
  it("usa os pesos iniciais e exclui critérios indisponíveis", () => {
    const result = girassolIndex(demoJobs[0], demoProfile.data);
    expect(result.factors.map((factor) => factor.max)).toEqual([
      35, 30, 20, 10, 5,
    ]);
    expect(result.available).toBe(85);
    expect(result.score).toBe(100);
    expect(result.factors[3].points).toBeNull();
    expect(result.factors[4].points).toBeNull();
    expect(
      girassolIndex(demoJobs[0], {
        ...demoProfile.data,
        care_intensity: "alta",
      }),
    ).toEqual(result);
  });

  it("normaliza e deduplica competências sem inventar experiência", () => {
    const job = { ...demoJobs[0], skills: ["Excel", " excel "] };
    const profile = { ...emptyProfile, skills: [" excel "] };
    const result = girassolIndex(job, profile);
    expect(result.factors[0].points).toBe(35);
    expect(result.factors[3].points).toBeNull();
    expect(result.available).toBe(35);
  });

  it("não atribui nota quando faltam dados comparáveis", () => {
    const result = girassolIndex(demoJobs[0], emptyProfile);
    expect(result.score).toBeNull();
    expect(result.available).toBe(0);
  });

  it("distingue critérios não informados de incompatíveis", () => {
    const job = { ...demoJobs[0], format: "Híbrido", city: "Outra cidade" };
    const profile = {
      ...demoProfile.data,
      skills: ["Python"],
      city: "Outra cidade",
      formats: ["Remoto"],
    };
    const result = girassolIndex(job, profile);
    expect(result.factors[0].points).toBe(0);
    expect(result.factors[2].points).toBe(0);
    expect(result.factors[4].points).toBeNull();
  });

  it("valida pesos configuráveis", () => {
    expect(() =>
      girassolIndex(demoJobs[0], demoProfile.data, {
        skills: 1,
        availability: 1,
        format: 1,
        experience: 1,
        location: 1,
      }),
    ).toThrow();
    const result = girassolIndex(demoJobs[0], demoProfile.data, {
      skills: 40,
      availability: 30,
      format: 20,
      experience: 5,
      location: 5,
    });
    expect(result.factors[0].max).toBe(40);
  });
});

describe("remuneração da vaga", () => {
  it("apresenta valor definido ou remuneração a combinar", () => {
    expect(salaryLabel(2500)).toBe("R$\u00a02.500/mês");
    expect(salaryLabel(0)).toBe("A combinar");
  });
});

describe("agendamento de entrevista", () => {
  it("valida entrevista online e preserva data e fuso escolhidos", () => {
    const schedule = validateInterview({ ...initialInterview, date: "2026-12-03", time: "14:30", location: "https://meet.example.test/entrevista" });
    expect(schedule.location).toBe("https://meet.example.test/entrevista");
    expect(interviewDateLabel(schedule)).toBe("3 de dezembro de 2026");
  });

  it("aceita endereço presencial e rejeita link inseguro ou data inválida", () => {
    expect(validateInterview({ ...initialInterview, date: "2026-12-03", time: "14:30", modality: "Presencial", location: "Rua Fictícia, 100, Centro, Itabirito, MG" }).modality).toBe("Presencial");
    expect(() => validateInterview({ ...initialInterview, date: "2026-12-03", time: "14:30", location: "http://meet.example.test" })).toThrow("HTTPS");
    expect(() => validateInterview({ ...initialInterview, date: "2026-02-30", time: "14:30", location: "https://meet.example.test" })).toThrow("válidos");
    expect(() => validateInterview({ ...initialInterview, date: "2026-12-03", time: "14:60", location: "https://meet.example.test" })).toThrow();
  });
});

describe("indicadores de impacto", () => {
  afterEach(() => vi.useRealTimers());

  it("não calcula retenção sem contratações elegíveis", () => {
    expect(impactMetrics([])).toEqual({
      applications: 0,
      interviews: 0,
      hires: 0,
      retained: 0,
      eligible: 0,
      retention: null,
    });
  });

  it("considera retenção apenas após 30 dias", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-31T00:00:00Z"));
    const application: Application = {
      id: "application",
      user_id: "mother",
      job_id: "job",
      status: "retained",
      consent_contact: false,
      contact_updated_at: "2026-01-01T00:00:00Z",
      created_at: "2026-01-01T00:00:00Z",
      updated_at: "2026-12-31T00:00:00Z",
      interview_at: "2026-01-02T00:00:00Z",
      offer_at: "2026-01-03T00:00:00Z",
      hired_at: "2026-11-01T00:00:00Z",
      retained_at: "2026-12-01T00:00:00Z",
    };
    const recent = {
      ...application,
      id: "recent",
      hired_at: "2026-12-20T00:00:00Z",
      retained_at: null,
    };
    expect(impactMetrics([application, recent])).toEqual({
      applications: 2,
      interviews: 2,
      hires: 2,
      retained: 1,
      eligible: 1,
      retention: 100,
    });
  });

  it("conta uma única entrevista mesmo após alterar o horário", () => {
    const scheduled = {
      id: "scheduled",
      user_id: "mother",
      job_id: "job",
      status: "interview" as const,
      consent_contact: false,
      contact_updated_at: "2026-01-01T00:00:00Z",
      created_at: "2026-01-01T00:00:00Z",
      updated_at: "2026-12-01T00:00:00Z",
      interview_at: "2026-12-01T00:00:00Z",
      interview: { date: "2026-12-03", time: "14:30", timezone: "America/Sao_Paulo", modality: "Online" as const, location: "https://meet.example.test/entrevista" },
      offer_at: null,
      hired_at: null,
      retained_at: null,
    };
    const rescheduled = { ...scheduled, interview: { ...scheduled.interview!, time: "16:00" } };
    expect(impactMetrics([scheduled]).interviews).toBe(1);
    expect(impactMetrics([rescheduled]).interviews).toBe(1);
  });
});

describe("acompanhamento de permanência", () => {
  const hiredApplication = (admissionDate: string): Application => ({
    id: `hire-${admissionDate}`,
    user_id: "mother",
    job_id: "job",
    status: "hired",
    consent_contact: false,
    contact_updated_at: "2026-01-01T00:00:00Z",
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    interview_at: "2026-01-02T00:00:00Z",
    offer_at: "2026-01-03T00:00:00Z",
    hired_at: "2026-01-04T00:00:00Z",
    admission_date: admissionDate,
    retained_at: null,
  });

  it("calcula os marcos de 30 e 90 dias a partir da admissão", () => {
    const application = hiredApplication("2026-12-01");
    const milestones = retentionMilestones(application, new Date("2026-12-02T12:00:00Z"));
    expect(addCalendarDays("2026-12-01", 30)).toBe("2026-12-31");
    expect(addCalendarDays("2026-12-01", 90)).toBe("2027-03-01");
    expect(milestones.map((item) => [item.days, item.dueDate, item.status])).toEqual([
      [30, "2026-12-31", "not_reached"],
      [90, "2027-03-01", "not_reached"],
    ]);
  });

  it("muda para aguardando confirmação exatamente no marco", () => {
    const application = hiredApplication("2026-09-01");
    const at30 = retentionMilestones(application, new Date("2026-10-01T12:00:00Z"));
    expect(at30[0]).toMatchObject({ days: 30, dueDate: "2026-10-01", status: "awaiting" });
    expect(at30[1]).toMatchObject({ days: 90, dueDate: "2026-11-30", status: "not_reached" });
    const with30 = { ...application, status: "retained" as const, retention_30: { outcome: "retained" as const, date: "2026-10-01", recorded_at: "2026-10-01T12:00:00Z" } };
    const at90 = retentionMilestones(with30, new Date("2026-11-30T12:00:00Z"));
    expect(at90[0].status).toBe("retained");
    expect(at90[1].status).toBe("awaiting");
  });

  it("reflete desligamento antes dos 90 dias nos dois acompanhamentos", () => {
    const application = { ...hiredApplication("2026-09-01"), status: "terminated" as const, retention_30: { outcome: "terminated" as const, date: "2026-10-15", recorded_at: "2026-10-15T12:00:00Z" } };
    const milestones = retentionMilestones(application, new Date("2026-12-15T12:00:00Z"));
    expect(milestones.map((item) => item.status)).toEqual(["terminated", "terminated"]);
    expect(milestones[1]).toMatchObject({ carriedFrom: 30, record: { date: "2026-10-15" } });
    expect(retentionMetrics([application], 90, new Date("2026-12-15T12:00:00Z"))).toMatchObject({ awaiting: 0, retained: 0, terminated: 1 });
  });

  it("preserva a permanência de 30 dias quando ocorre desligamento posterior antes dos 90", () => {
    const application = {
      ...hiredApplication("2026-10-01"),
      status: "terminated" as const,
      retention_30: { outcome: "retained" as const, date: "2026-10-31", recorded_at: "2026-10-31T12:00:00Z" },
      retention_90: { outcome: "terminated" as const, date: "2026-11-15", recorded_at: "2026-11-15T12:00:00Z" },
    };
    const milestones = retentionMilestones(application, new Date("2026-11-15T12:00:00Z"));
    expect(milestones.map((item) => item.status)).toEqual(["retained", "terminated"]);
    expect(retentionMetrics([application], 30, new Date("2026-11-15T12:00:00Z"))).toMatchObject({ retained: 1, terminated: 0 });
    expect(retentionMetrics([application], 90, new Date("2026-11-15T12:00:00Z"))).toMatchObject({ notReached: 0, retained: 0, terminated: 1 });
  });

  it("valida datas de calendário e informa ausência de admissão", () => {
    expect(parseCalendarDate("2026-02-30")).toBeNull();
    expect(parseCalendarDate("2028-02-29")?.toISOString().slice(0, 10)).toBe("2028-02-29");
    const application = { ...hiredApplication("2026-12-01"), admission_date: null, hired_at: null };
    expect(retentionMilestones(application).every((item) => item.status === "unavailable")).toBe(true);
  });
});
