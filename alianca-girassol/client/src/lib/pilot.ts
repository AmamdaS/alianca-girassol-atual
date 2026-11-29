export type UserType = "mae" | "empresa";
export type Stage =
  | "received"
  | "review"
  | "screening"
  | "interview"
  | "interview_done"
  | "offer"
  | "hired"
  | "retained"
  | "terminated"
  | "closed"
  | "withdrawn";
export interface ProfileData {
  city: string;
  skills: string[];
  profession: string;
  experience: string;
  weekly_hours: number;
  windows: string[];
  formats: string[];
  minimum_income: number;
  contracts: string[];
  source: string;
  consent_care: boolean;
  consent_profile: boolean;
  consent_community: boolean;
  pilot_terms: boolean;
  care_intensity?: string;
  care_blocks?: string[];
  unpredictability?: string;
  sector?: string;
  company_size?: string;
  website?: string;
  culture?: string;
  commitments?: string;
  planned_jobs?: string;
  saved_jobs?: string[];
}
export interface Profile {
  user_id: string;
  user_type: UserType;
  name: string;
  data: ProfileData;
  created_at?: string;
}
export interface Job {
  id: string;
  user_id: string;
  company: string;
  title: string;
  description: string;
  area: string;
  format: string;
  city: string;
  salary: number;
  weekly_hours: number;
  contract: string;
  skills: string[];
  windows: string[];
  flexibility: string;
  requirements?: string | null;
  work_days?: string | null;
  schedule_details?: string | null;
  fixed_presence?: string;
  salary_max?: number;
  unit?: string;
  response_days: number;
  status: "open" | "closed";
  created_at: string;
}
export type NewJob = Omit<
  Job,
  "id" | "user_id" | "company" | "status" | "created_at"
>;
export interface InterviewSchedule {
  date: string;
  time: string;
  timezone: string;
  modality: "Online" | "Presencial";
  location: string;
}
export interface Proposal {
  job_title: string;
  salary_label: string;
  weekly_hours: number;
  format: string;
  message: string;
  sent_at: string;
}
export interface RetentionRecord {
  outcome: "retained" | "terminated";
  date: string;
  recorded_at: string;
}
export interface Application {
  id: string;
  user_id: string;
  job_id: string;
  status: Stage;
  consent_contact: boolean;
  contact_updated_at: string;
  created_at: string;
  updated_at: string;
  interview_at: string | null;
  interview?: InterviewSchedule | null;
  offer_at: string | null;
  proposal?: Proposal | null;
  hired_at: string | null;
  admission_date?: string | null;
  retained_at: string | null;
  retention_30?: RetentionRecord | null;
  retention_90?: RetentionRecord | null;
  closed_at?: string | null;
}
export interface DemoEvent {
  id: string;
  application_id: string;
  kind: "stage" | "feedback" | "agreement" | "interview" | "offer" | "closure" | "hiring" | "retention";
  detail: string;
  created_at: string;
  actor: string;
}
export interface CandidateCard {
  application_id: string;
  name: string;
  city: string | null;
  skills: string[];
  email: string | null;
  windows?: string[];
}
export const cities = [
  "Belo Horizonte, MG",
  "Contagem, MG",
  "Betim, MG",
  "Itabirito, MG",
  "Ribeirão das Neves, MG",
  "Outra cidade",
];
export const skillOptions = [
  "Excel",
  "Organização",
  "Comunicação",
  "Atendimento",
  "Digitação",
  "Canva",
  "Marketing",
  "Português",
  "Gestão",
  "Didática",
  "Python",
];
export const windowOptions = [
  "Manhã",
  "Tarde",
  "Noite",
  "Fim de semana",
  "Assíncrono",
];
export const contractOptions = ["CLT", "PJ", "Autônomo", "Estágio"];
export const formatOptions = ["Remoto", "Híbrido", "Presencial"];
export const stages: Record<Stage, string> = {
  received: "Recebida",
  review: "Em análise",
  screening: "Triagem",
  interview: "Entrevista",
  interview_done: "Entrevista realizada",
  offer: "Proposta",
  hired: "Contratada",
  retained: "Permanência acompanhada",
  terminated: "Desligamento registrado",
  closed: "Processo encerrado",
  withdrawn: "Retirada pela candidata",
};
export function isActiveSelection(stage: Stage) {
  return ["received", "review", "screening", "interview", "interview_done", "offer"].includes(stage);
}
export const nextStage: Partial<Record<Stage, Stage>> = {
  received: "review",
  review: "interview",
  screening: "interview",
  interview: "offer",
  interview_done: "offer",
};
export const emptyProfile: ProfileData = {
  city: "",
  skills: [],
  profession: "",
  experience: "",
  weekly_hours: 20,
  windows: [],
  formats: [],
  minimum_income: 0,
  contracts: [],
  source: "",
  consent_care: false,
  consent_profile: false,
  consent_community: false,
  pilot_terms: false,
};
export const demoProfile: Profile = {
  user_id: "demo-mae",
  user_type: "mae",
  name: "Ana Beatriz",
  data: {
    ...emptyProfile,
    city: "Belo Horizonte, MG",
    profession: "Assistente administrativa",
    skills: ["Excel", "Organização", "Comunicação"],
    windows: ["Manhã", "Assíncrono"],
    weekly_hours: 30,
    formats: ["Remoto", "Híbrido"],
    contracts: ["CLT", "PJ"],
    minimum_income: 1800,
    consent_profile: true,
    pilot_terms: true,
  },
};
export const demoCompany: Profile = {
  user_id: "demo-empresa",
  user_type: "empresa",
  name: "Estúdio Horizonte (fictício)",
  data: { ...emptyProfile, pilot_terms: true },
};
const titles = [
  "Assistente Administrativa",
  "Atendimento ao Cliente",
  "Digitadora de Dados",
  "Mídias Sociais Júnior",
  "Professora de Reforço Online",
  "Revisora de Textos",
  "Coordenadora de Projetos",
  "Transcritora de Áudio",
];
const areas = [
  "Administrativo",
  "Atendimento",
  "Dados",
  "Marketing",
  "Educação",
  "Comunicação",
  "Gestão",
  "Dados",
];
const jobSkills = [
  ["Excel", "Organização"],
  ["Atendimento", "Comunicação"],
  ["Digitação", "Excel"],
  ["Canva", "Marketing"],
  ["Didática", "Comunicação"],
  ["Português"],
  ["Gestão", "Comunicação"],
  ["Digitação", "Português"],
];
export const demoJobs: Job[] = titles.map((title, index) => ({
  id: `demo-vaga-${index + 1}`,
  user_id: "demo-empresa",
  company: demoCompany.name,
  title,
  description: [
    "Apoio a processos internos, organização de documentos e planilhas.",
    "Atendimento humanizado com comunicação escrita e apoio à equipe.",
    "Organização e digitação de dados em planilhas por entrega.",
    "Criação de conteúdo para redes sociais com autonomia de horário.",
    "Aulas de reforço online para ensino fundamental, em horários combinados.",
    "Revisão de textos acadêmicos e corporativos por projeto.",
    "Coordenação de projetos sociais e organização das atividades da equipe.",
    "Transcrição de áudios e vídeos por entrega, sem turno fixo.",
  ][index],
  area: areas[index],
  format: index === 1 || index === 6 ? "Híbrido" : "Remoto",
  city: index === 1 || index === 6 ? "Belo Horizonte, MG" : "Qualquer cidade",
  salary: [2800, 2200, 1800, 2000, 2100, 2400, 3200, 1500][index],
  weekly_hours: index === 6 ? 30 : 20,
  contract: index < 2 ? "CLT" : "PJ",
  skills: jobSkills[index],
  windows: index < 2 ? ["Manhã"] : ["Assíncrono"],
  flexibility: index === 0
    ? "Demais horários combináveis com a equipe. Pausas e reagendamentos podem ser combinados."
    : "Pausas e reagendamento por imprevistos mediante combinação com a equipe. Entregas e reuniões acordadas previamente.",
  fixed_presence: index === 0 ? "Reunião fixa às terças-feiras" : undefined,
  unit: index === 0 ? "Equipe administrativa" : undefined,
  response_days: 7,
  status: "open",
  created_at: "2026-11-01T12:00:00Z",
}));
export interface MatchWeights {
  skills: number;
  availability: number;
  format: number;
  experience: number;
  location: number;
}

export const defaultMatchWeights: MatchWeights = {
  skills: 35,
  availability: 30,
  format: 20,
  experience: 10,
  location: 5,
};

export function girassolIndex(
  job: Job,
  profile: ProfileData,
  weights: MatchWeights = defaultMatchWeights,
) {
  const values = Object.values(weights);
  if (
    values.some((value) => !Number.isFinite(value) || value < 0) ||
    Math.abs(values.reduce((sum, value) => sum + value, 0) - 100) > 0.0001
  )
    throw new Error(
      "Os pesos de compatibilidade devem ser não negativos e somar 100.",
    );

  const normalize = (value: string) => value.trim().toLocaleLowerCase("pt-BR");
  const requiredSkills = Array.from(
    new Set(job.skills.map(normalize).filter(Boolean)),
  );
  const profileSkills = new Set(profile.skills.map(normalize).filter(Boolean));
  const knownSkills = requiredSkills.length > 0 && profileSkills.size > 0;
  const skillsMatched = requiredSkills.filter((skill) =>
    profileSkills.has(skill),
  ).length;
  const knownAvailability =
    job.weekly_hours > 0 &&
    profile.weekly_hours > 0 &&
    job.windows.length > 0 &&
    profile.windows.length > 0;
  const hoursMatch = profile.weekly_hours >= job.weekly_hours;
  const windowsMatch = job.windows.every((window) =>
    profile.windows.includes(window),
  );
  const knownFormat = !!job.format && profile.formats.length > 0;
  const remote = job.format === "Remoto";
  const knownLocation =
    !remote &&
    !!job.city &&
    !!profile.city &&
    job.city !== "Outra cidade" &&
    profile.city !== "Outra cidade";
  const factors = [
    {
      label: "Competências profissionais",
      points: knownSkills
        ? (weights.skills * skillsMatched) / requiredSkills.length
        : null,
      max: weights.skills,
      detail: knownSkills
        ? `${skillsMatched} de ${requiredSkills.length} competências coincidem`
        : "Competências não informadas para comparação",
    },
    {
      label: "Disponibilidade de horário",
      points: knownAvailability
        ? (weights.availability * (Number(hoursMatch) + Number(windowsMatch))) /
          2
        : null,
      max: weights.availability,
      detail: knownAvailability
        ? `Jornada ${hoursMatch ? "compatível" : "diferente"}; horários ${windowsMatch ? "compatíveis" : "diferentes"}`
        : "Jornada ou horários não informados",
    },
    {
      label: "Modalidade de trabalho",
      points: knownFormat
        ? profile.formats.includes(job.format)
          ? weights.format
          : 0
        : null,
      max: weights.format,
      detail: knownFormat
        ? profile.formats.includes(job.format)
          ? "Modalidade escolhida no perfil"
          : "Modalidade não escolhida no perfil"
        : "Modalidade não informada",
    },
    {
      label: "Experiência profissional",
      points: null,
      max: weights.experience,
      detail: "A vaga ainda não informa experiência de forma estruturada",
    },
    {
      label: "Localização",
      points: knownLocation
        ? normalize(job.city) === normalize(profile.city)
          ? weights.location
          : 0
        : null,
      max: weights.location,
      detail: remote
        ? "Não aplicável a vaga remota"
        : knownLocation
          ? "Comparação pelas cidades informadas"
          : "Localização não informada com precisão",
    },
  ];
  const available = factors.reduce(
    (sum, factor) => sum + (factor.points === null ? 0 : factor.max),
    0,
  );
  const earned = factors.reduce((sum, factor) => sum + (factor.points ?? 0), 0);
  return {
    score: available > 0 ? Math.round((earned / available) * 100) : null,
    available,
    factors,
  };
}
export function money(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}
export function salaryLabel(value: number) {
  return value > 0 ? `${money(value)}/mês` : "A combinar";
}
export function dateLabel(value: string) {
  return new Date(value).toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}
export const interviewTimezones = [
  { value: "America/Sao_Paulo", label: "Horário de Brasília (BRT, UTC−3)" },
  { value: "America/Manaus", label: "Horário do Amazonas (AMT, UTC−4)" },
  { value: "America/Rio_Branco", label: "Horário do Acre (ACT, UTC−5)" },
  { value: "America/Noronha", label: "Horário de Fernando de Noronha (FNT, UTC−2)" },
];
export const initialInterview: InterviewSchedule = {
  date: "",
  time: "",
  timezone: "America/Sao_Paulo",
  modality: "Online" as const,
  location: "",
};
export function validateInterview(schedule: InterviewSchedule) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(schedule.date) || !/^\d{2}:\d{2}$/.test(schedule.time))
    throw new Error("Informe a data e o horário da entrevista.");
  if (Number.isNaN(new Date(`${schedule.date}T${schedule.time}:00`).getTime()) || new Date(`${schedule.date}T${schedule.time}:00`).getHours() !== Number(schedule.time.slice(0, 2)) || new Date(`${schedule.date}T${schedule.time}:00`).toISOString().slice(0, 10) !== schedule.date)
    throw new Error("Informe uma data e um horário válidos.");
  if (!interviewTimezones.some((item) => item.value === schedule.timezone))
    throw new Error("Selecione um fuso horário válido.");
  const location = schedule.location.trim();
  if (schedule.modality === "Online") {
    let url: URL;
    try {
      url = new URL(location);
    } catch {
      throw new Error("Informe um link completo para a entrevista online.");
    }
    if (url.protocol !== "https:" || !url.hostname.includes(".") || url.username || url.password)
      throw new Error("Use um link HTTPS válido, sem credenciais no endereço.");
    return { ...schedule, location: url.toString() };
  }
  if (schedule.modality !== "Presencial")
    throw new Error("Selecione a modalidade da entrevista.");
  if (location.length < 8 || location.length > 300)
    throw new Error("Informe o endereço completo da entrevista presencial.");
  return { ...schedule, location };
}
export function interviewDateLabel(schedule: InterviewSchedule) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
    timeZone: schedule.timezone,
  }).format(new Date(`${schedule.date}T12:00:00Z`));
}
export function interviewSummary(schedule: InterviewSchedule) {
  const timezone = interviewTimezones.find((item) => item.value === schedule.timezone)?.label || schedule.timezone;
  return `${interviewDateLabel(schedule)}, às ${schedule.time} · ${timezone} · ${schedule.modality}: ${schedule.location}`;
}
export function parseCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value ? parsed : null;
}
export function calendarDateLabel(value: string) {
  const parsed = parseCalendarDate(value);
  return parsed ? new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(parsed) : "Data não informada";
}
export function addCalendarDays(value: string, days: number) {
  const parsed = parseCalendarDate(value);
  if (!parsed) return null;
  parsed.setUTCDate(parsed.getUTCDate() + days);
  return parsed.toISOString().slice(0, 10);
}
export interface RetentionMilestone {
  days: 30 | 90;
  dueDate: string | null;
  status: "not_reached" | "awaiting" | "retained" | "terminated" | "unavailable";
  record: RetentionRecord | null;
  carriedFrom?: 30 | 90;
}
export function retentionMilestones(application: Application, now = new Date()): RetentionMilestone[] {
  const admission = application.admission_date || null;
  const validAdmission = admission && parseCalendarDate(admission) ? admission : null;
  const today = now.toISOString().slice(0, 10);
  return ([30, 90] as const).map((days): RetentionMilestone => {
    const dueDate = validAdmission ? addCalendarDays(validAdmission, days) : null;
    const ownRecord = days === 30 ? application.retention_30 : application.retention_90;
    const otherRecord = days === 30 ? application.retention_90 : application.retention_30;
    const carriedTermination = otherRecord?.outcome === "terminated" ? otherRecord : null;
    const legacyRetention = days === 30 && application.retained_at && !application.retention_30
      ? { outcome: "retained" as const, date: application.retained_at.slice(0, 10), recorded_at: application.retained_at }
      : null;
    const record = ownRecord || carriedTermination || legacyRetention;
    if (record) return { days, dueDate, status: record.outcome, record, ...(!ownRecord && carriedTermination ? { carriedFrom: days === 30 ? 90 : 30 } : {}) };
    if (!dueDate) return { days, dueDate, status: "unavailable", record: null };
    return { days, dueDate, status: dueDate <= today ? "awaiting" : "not_reached", record: null };
  });
}
export function retentionMetrics(applications: Application[], days: 30 | 90, now = new Date()) {
  const counts = { total: applications.length, notReached: 0, awaiting: 0, retained: 0, terminated: 0, unavailable: 0 };
  applications.forEach((application) => {
    const milestone = retentionMilestones(application, now).find((item) => item.days === days)!;
    if (milestone.status === "not_reached") counts.notReached += 1;
    else counts[milestone.status] += 1;
  });
  return counts;
}
export function impactMetrics(applications: Application[], now = new Date()) {
  const hires = applications.filter((application) => application.hired_at);
  const followup = retentionMetrics(hires, 30, now);
  const eligible = followup.awaiting + followup.retained + followup.terminated;
  return {
    applications: applications.length,
    interviews: applications.filter((application) => application.interview_at).length,
    hires: hires.length,
    retained: followup.retained,
    eligible,
    retention: eligible ? Math.round((followup.retained / eligible) * 100) : null,
  };
}
