export type UserType = "mae" | "empresa";
export type Stage =
  | "screening"
  | "interview"
  | "offer"
  | "hired"
  | "retained"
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
  response_days: number;
  status: "open" | "closed";
  created_at: string;
}
export type NewJob = Omit<
  Job,
  "id" | "user_id" | "company" | "status" | "created_at"
>;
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
  offer_at: string | null;
  hired_at: string | null;
  retained_at: string | null;
}
export interface CandidateCard {
  application_id: string;
  name: string;
  city: string | null;
  skills: string[];
  email: string | null;
}
export const cities = [
  "Belo Horizonte, MG",
  "Contagem, MG",
  "Betim, MG",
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
  screening: "Triagem",
  interview: "Entrevista",
  offer: "Proposta",
  hired: "Contratada",
  retained: "Retenção em 30 dias",
  withdrawn: "Retirada",
};
export const nextStage: Partial<Record<Stage, Stage>> = {
  screening: "interview",
  interview: "offer",
  offer: "hired",
  hired: "retained",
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
  weekly_hours: index === 0 || index === 6 ? 30 : 20,
  contract: index < 2 ? "CLT" : "PJ",
  skills: jobSkills[index],
  windows: index < 2 ? ["Manhã"] : ["Assíncrono"],
  flexibility:
    "Pausas e reagendamento por imprevistos mediante combinação com a equipe. Entregas e reuniões acordadas previamente.",
  response_days: 7,
  status: "open",
  created_at: "2026-11-01T12:00:00Z",
}));
export function girassolIndex(job: Job, profile: ProfileData) {
  const normalize = (value: string) => value.trim().toLocaleLowerCase("pt-BR");
  const skills = job.skills.filter((skill) =>
    profile.skills.map(normalize).includes(normalize(skill)),
  ).length;
  const factors = [
    {
      label: "Habilidades declaradas",
      points: Math.round((30 * skills) / Math.max(job.skills.length, 1)),
      max: 30,
    },
    {
      label: "Formato de trabalho",
      points: profile.formats.includes(job.format) ? 15 : 0,
      max: 15,
    },
    {
      label: "Horas semanais",
      points: profile.weekly_hours >= job.weekly_hours ? 15 : 0,
      max: 15,
    },
    {
      label: "Janelas de trabalho",
      points: job.windows.every((window) => profile.windows.includes(window))
        ? 15
        : 0,
      max: 15,
    },
    {
      label: "Renda mensal mínima",
      points: job.salary >= profile.minimum_income ? 10 : 0,
      max: 10,
    },
    {
      label: "Tipo de contrato",
      points: profile.contracts.includes(job.contract) ? 10 : 0,
      max: 10,
    },
    {
      label: "Localização",
      points: job.format === "Remoto" || job.city === profile.city ? 5 : 0,
      max: 5,
    },
  ];
  return {
    score: factors.reduce((total, factor) => total + factor.points, 0),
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
export function dateLabel(value: string) {
  return new Date(value).toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}
export function impactMetrics(applications: Application[]) {
  const hires = applications.filter((application) => application.hired_at);
  const eligible = hires.filter(
    (application) =>
      Date.now() - Date.parse(application.hired_at!) >= 30 * 86400000,
  );
  const retained = eligible.filter((application) => application.retained_at);
  return {
    applications: applications.length,
    interviews: applications.filter((application) => application.interview_at)
      .length,
    hires: hires.length,
    retained: retained.length,
    eligible: eligible.length,
    retention: eligible.length
      ? Math.round((retained.length / eligible.length) * 100)
      : null,
  };
}
