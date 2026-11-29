import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "./AuthContext";
import { supabase } from "@/lib/platform";
import {
  demoJobs,
  calendarDateLabel,
  interviewSummary,
  isActiveSelection,
  nextStage,
  parseCalendarDate,
  retentionMilestones,
  salaryLabel,
  stages,
  type Application,
  type CandidateCard,
  type DemoEvent,
  type InterviewSchedule,
  type Job,
  type NewJob,
  type Proposal,
  type RetentionRecord,
  type Stage,
} from "@/lib/pilot";

interface DemoDraft {
  id: string;
  job: NewJob;
  updated_at: string;
}
interface DemoData {
  jobs: Job[];
  applications: Application[];
  saved: string[];
  events: DemoEvent[];
  drafts: DemoDraft[];
}
const demoNow = Date.now();
const seedApplication = (id: string, status: Stage, hoursAgo: number): Application => {
  const created = new Date(demoNow - hoursAgo * 3600000).toISOString();
  return { id, user_id: `demo-pessoa-${id}`, job_id: "demo-vaga-1", status, consent_contact: false, contact_updated_at: created, created_at: created, updated_at: created, interview_at: null, offer_at: null, hired_at: null, retained_at: null };
};
const initialDemo: DemoData = {
  jobs: demoJobs,
  applications: [
    { ...seedApplication("demo-candidatura-1", "received", 48), user_id: "demo-pessoa-demo-candidatura-1" },
    { ...seedApplication("demo-candidatura-2", "review", 24), user_id: "demo-mae" },
  ],
  saved: [],
  events: [{ id: "demo-evento-1", application_id: "demo-candidatura-2", kind: "stage", detail: "Recebida → Em análise", created_at: new Date(demoNow - 12 * 3600000).toISOString(), actor: "Equipe demonstrativa" }],
  drafts: [],
};
function readDemo(): DemoData {
  try {
    const stored = JSON.parse(
      sessionStorage.getItem("ag_pilot_demo_v2") || "null",
    );
    return Array.isArray(stored?.jobs) &&
      Array.isArray(stored?.applications) &&
      Array.isArray(stored?.saved)
      ? { ...stored, applications: stored.applications.map((application: Application) => application.id === "demo-candidatura-2" ? { ...application, user_id: "demo-mae" } : application), events: Array.isArray(stored.events) ? stored.events : [], drafts: Array.isArray(stored.drafts) ? stored.drafts : [] }
      : initialDemo;
  } catch {
    return initialDemo;
  }
}
interface PilotContextType {
  jobs: Job[];
  applications: Application[];
  candidates: CandidateCard[];
  demoEvents: DemoEvent[];
  demoDrafts: DemoDraft[];
  saveDemoDraft: (job: NewJob, id?: string) => void;
  deleteDemoDraft: (id: string) => void;
  addDemoEvent: (applicationId: string, kind: "feedback" | "agreement", detail: string) => void;
  saved: string[];
  loading: boolean;
  error: string;
  refresh: () => Promise<void>;
  createJob: (job: NewJob) => Promise<void>;
  editJob: (id: string, job: NewJob) => Promise<void>;
  closeJob: (id: string) => Promise<void>;
  apply: (jobId: string, contact: boolean) => Promise<void>;
  updateApplication: (id: string, stage: Stage) => Promise<void>;
  scheduleDemoInterview: (id: string, schedule: InterviewSchedule) => Promise<void>;
  sendDemoProposal: (id: string, proposal: Omit<Proposal, "sent_at">) => Promise<void>;
  closeDemoApplication: (id: string) => Promise<void>;
  confirmDemoHiring: (id: string, admissionDate: string) => Promise<void>;
  recordDemoRetention: (id: string, days: 30 | 90, outcome: RetentionRecord["outcome"], date: string) => Promise<void>;
  revokeContact: (id: string) => Promise<void>;
  toggleSaved: (id: string) => Promise<void>;
}
const PilotContext = createContext<PilotContextType | null>(null);
export function PilotProvider({ children }: { children: ReactNode }) {
  const { user, profile, isDemo, saveProfile, demoMotherProfile } = useAuth();
  const [demo, setDemo] = useState<DemoData>(readDemo);
  const demoRef = useRef(demo);
  demoRef.current = demo;
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [candidates, setCandidates] = useState<CandidateCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loadedOwner, setLoadedOwner] = useState<string | null>(null);
  const requestVersion = useRef(0);
  const demoProposalRequests = useRef(new Set<string>());
  const demoActionRequests = useRef(new Set<string>());
  const userId = user?.id;
  const userType = user?.type;
  useEffect(() => {
    try {
      sessionStorage.setItem("ag_pilot_demo_v2", JSON.stringify(demo));
    } catch {
      setError(
        "As alterações da demonstração não podem ser mantidas neste navegador.",
      );
    }
  }, [demo]);
  const refresh = useCallback(async () => {
    const version = ++requestVersion.current;
    if (isDemo || !userId) {
      setJobs([]);
      setApplications([]);
      setCandidates([]);
      setLoadedOwner(null);
      setLoading(false);
      setError("");
      return;
    }
    setLoading(true);
    try {
      const [jobResult, applicationResult, candidateResult] = await Promise.all(
        [
          supabase
            .from("ag_jobs")
            .select("*")
            .order("created_at", { ascending: false }),
          supabase
            .from("ag_applications")
            .select("*")
            .order("created_at", { ascending: false }),
          userType === "empresa"
            ? supabase.rpc("ag_candidate_cards")
            : Promise.resolve({ data: [], error: null }),
        ],
      );
      if (jobResult.error || applicationResult.error || candidateResult.error)
        throw new Error(
          "Não foi possível carregar os registros. Tente atualizar.",
        );
      if (version !== requestVersion.current) return;
      setJobs(jobResult.data as Job[]);
      setApplications(applicationResult.data as Application[]);
      setCandidates(candidateResult.data as CandidateCard[]);
      setLoadedOwner(userId);
      setError("");
    } catch (failure) {
      if (version === requestVersion.current) {
        setJobs([]);
        setApplications([]);
        setCandidates([]);
        setLoadedOwner(userId);
        setError(
          failure instanceof Error ? failure.message : "Falha na conexão.",
        );
      }
    } finally {
      if (version === requestVersion.current) setLoading(false);
    }
  }, [isDemo, userId, userType]);
  useEffect(() => {
    setJobs([]);
    setApplications([]);
    setCandidates([]);
    void refresh();
    const onFocus = () => void refresh();
    window.addEventListener("focus", onFocus);
    const timer = window.setInterval(onFocus, 30000);
    return () => {
      requestVersion.current++;
      clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [refresh]);
  const createJob = async (job: NewJob) => {
    if (!user || user.type !== "empresa")
      throw new Error("Entre como empresa para publicar uma vaga.");
    const record = {
      ...job,
      requirements: job.requirements?.trim() || null,
      work_days: job.work_days?.trim() || null,
      schedule_details: job.schedule_details?.trim() || null,
      user_id: user.id,
      company: user.name,
      city: job.format === "Remoto" ? "Qualquer cidade" : job.city,
    };
    if (isDemo)
      setDemo((previous) => ({
        ...previous,
        jobs: [
          {
            ...record,
            id: crypto.randomUUID(),
            status: "open",
            created_at: new Date().toISOString(),
          },
          ...previous.jobs,
        ],
      }));
    else {
      const { data: verified } = await supabase.auth.getUser();
      if (!verified.user) throw new Error("Sessão expirada.");
      const { error: failure } = await supabase
        .from("ag_jobs")
        .insert({ ...record, user_id: verified.user.id });
      if (failure)
        throw new Error(
          "Não foi possível publicar. Verifique os campos obrigatórios.",
        );
      await refresh();
    }
  };
  const editJob = async (id: string, job: NewJob) => {
    if (!user || user.type !== "empresa")
      throw new Error("Entre como empresa para editar uma vaga.");
    const changes = {
      ...job,
      requirements: job.requirements?.trim() || null,
      work_days: job.work_days?.trim() || null,
      schedule_details: job.schedule_details?.trim() || null,
      city: job.format === "Remoto" ? "Qualquer cidade" : job.city,
    };
    if (isDemo) {
      if (!demo.jobs.some((item) => item.id === id && item.user_id === user.id))
        throw new Error("Vaga não encontrada ou sem permissão para edição.");
      setDemo((previous) => ({
        ...previous,
        jobs: previous.jobs.map((item) =>
          item.id === id && item.user_id === user.id
            ? { ...item, ...changes }
            : item,
        ),
      }));
    } else {
      const { data: verified } = await supabase.auth.getUser();
      if (!verified.user) throw new Error("Sessão expirada.");
      const { data, error: failure } = await supabase
        .from("ag_jobs")
        .update(changes)
        .eq("id", id)
        .eq("user_id", verified.user.id)
        .select("id");
      if (failure || !data?.length)
        throw new Error(
          "Não foi possível editar a vaga. Verifique os dados e suas permissões.",
        );
      await refresh();
    }
  };
  const closeJob = async (id: string) => {
    if (isDemo)
      setDemo((previous) => ({
        ...previous,
        jobs: previous.jobs.map((job) =>
          job.id === id && job.user_id === userId
            ? { ...job, status: "closed" }
            : job,
        ),
      }));
    else {
      const { data, error: failure } = await supabase
        .from("ag_jobs")
        .update({ status: "closed" })
        .eq("id", id)
        .select("id");
      if (failure || !data?.length)
        throw new Error("Não foi possível encerrar a vaga.");
      await refresh();
    }
  };
  const apply = async (jobId: string, contact: boolean) => {
    if (!user || user.type !== "mae" || !profile?.data.consent_profile)
      throw new Error(
        "Autorize o compartilhamento profissional em Meus dados para se candidatar.",
      );
    if (isDemo) {
      const now = new Date().toISOString();
      if (
        demo.applications.some(
          (application) =>
            application.job_id === jobId && application.user_id === user.id,
        )
      )
        throw new Error("Você já se candidatou a esta vaga.");
      if (!demo.jobs.some((job) => job.id === jobId && job.status === "open"))
        throw new Error("Esta vaga foi encerrada.");
      setDemo((previous) => {
        if (
          previous.applications.some(
            (application) =>
              application.job_id === jobId && application.user_id === user.id,
          ) ||
          !previous.jobs.some(
            (job) => job.id === jobId && job.status === "open",
          )
        )
          return previous;
        return {
          ...previous,
          applications: [
            ...previous.applications,
            {
              id: crypto.randomUUID(),
              user_id: user.id,
              job_id: jobId,
              status: "received",
              consent_contact: contact,
              contact_updated_at: now,
              created_at: now,
              updated_at: now,
              interview_at: null,
              offer_at: null,
              hired_at: null,
              retained_at: null,
            },
          ],
        };
      });
    } else {
      const { data: verified } = await supabase.auth.getUser();
      if (!verified.user) throw new Error("Sessão expirada.");
      const { error: failure } = await supabase.from("ag_applications").insert({
        user_id: verified.user.id,
        job_id: jobId,
        consent_contact: contact,
      });
      if (failure)
        throw new Error(
          failure.code === "23505"
            ? "Você já se candidatou a esta vaga."
            : "Não foi possível enviar. Confira seu consentimento e se a vaga continua aberta.",
        );
      await refresh();
    }
  };
  const updateApplication = async (id: string, stage: Stage) => {
    if (isDemo) {
      const current = demo.applications.find(
        (application) => application.id === id,
      );
      if (!current) throw new Error("Candidatura não encontrada.");
      const allowed =
        userType === "mae"
          ? stage === "withdrawn" && current.user_id === userId && isActiveSelection(current.status)
          : userType === "empresa" && demo.jobs.some((job) => job.id === current.job_id && job.user_id === userId) && (current.status === "interview" ? stage === "interview_done" && !!current.interview : nextStage[current.status] === stage && (stage !== "offer" || !!current.proposal));
      if (!allowed) throw new Error("Transição inválida.");
      if (
        stage === "retained" &&
        (!current.hired_at ||
          Date.now() - Date.parse(current.hired_at) < 30 * 86400000)
      )
        throw new Error(
          "A retenção só pode ser registrada após 30 dias da contratação.",
        );
      const now = new Date().toISOString();
      const stamp = {
        offer: "offer_at",
        hired: "hired_at",
        retained: "retained_at",
      }[stage as "offer" | "hired" | "retained"];
      setDemo((previous) => ({
        ...previous,
        events: [
          ...previous.events,
          { id: crypto.randomUUID(), application_id: id, kind: "stage", detail: `${stages[current.status]} → ${stages[stage]}`, created_at: now, actor: user?.name || "Equipe demonstrativa" },
          ...(stage === "withdrawn" ? [{ id: crypto.randomUUID(), application_id: id, kind: "closure" as const, detail: "Candidatura retirada pela própria candidata.", created_at: now, actor: user?.name || "Candidata demonstrativa" }] : []),
        ],
        applications: previous.applications.map((application) =>
          application.id === id
            ? {
                ...application,
                status: stage,
                updated_at: now,
                closed_at: stage === "withdrawn" ? now : application.closed_at,
                ...(stamp ? { [stamp]: now } : {}),
              }
            : application,
        ),
      }));
    } else {
      const { data, error: failure } = await supabase
        .from("ag_applications")
        .update({ status: stage })
        .eq("id", id)
        .select("id");
      if (failure || !data?.length)
        throw new Error(
          "Não foi possível atualizar. Siga as etapas; retenção exige 30 dias desde a contratação.",
        );
      await refresh();
    }
  };
  const scheduleDemoInterview = async (id: string, schedule: InterviewSchedule) => {
    if (!isDemo || userType !== "empresa")
      throw new Error("Agendamento detalhado disponível somente na demonstração.");
    const current = demo.applications.find((application) => application.id === id);
    if (!current || !demo.jobs.some((job) => job.id === current.job_id && job.user_id === userId))
      throw new Error("Candidatura indisponível nesta demonstração.");
    if (!isActiveSelection(current.status))
      throw new Error("Esta candidatura não aceita novo agendamento.");
    const now = new Date().toISOString();
    const detail = `${current.interview ? "Entrevista reagendada" : "Entrevista agendada"}: ${interviewSummary(schedule)}`;
    setDemo((previous) => ({
      ...previous,
      events: [
        ...previous.events,
        ...(current.status === "interview" ? [] : [{ id: crypto.randomUUID(), application_id: id, kind: "stage" as const, detail: `${stages[current.status]} → ${stages.interview}`, created_at: now, actor: user?.name || "Equipe demonstrativa" }]),
        { id: crypto.randomUUID(), application_id: id, kind: "interview", detail, created_at: now, actor: user?.name || "Equipe demonstrativa" },
      ],
      applications: previous.applications.map((application) =>
        application.id === id
          ? { ...application, status: "interview", interview: schedule, interview_at: application.interview_at || now, updated_at: now }
          : application,
      ),
    }));
  };
  const sendDemoProposal = async (id: string, input: Omit<Proposal, "sent_at">) => {
    if (!isDemo || userType !== "empresa")
      throw new Error("Proposta disponível somente na demonstração.");
    const current = demoRef.current.applications.find((application) => application.id === id);
    const job = demoRef.current.jobs.find((item) => item.id === current?.job_id && item.user_id === userId);
    if (!current || !job || current.status !== "interview_done")
      throw new Error("Registre a entrevista realizada antes de enviar a proposta.");
    if (current.proposal || demoProposalRequests.current.has(id)) return;
    if (input.job_title !== job.title || input.weekly_hours !== job.weekly_hours || input.format !== job.format || input.salary_label !== salaryLabel(job.salary))
      throw new Error("Revise os dados da proposta e tente novamente.");
    const message = input.message.trim();
    if (message.length < 20 || message.length > 2000)
      throw new Error("Escreva uma mensagem entre 20 e 2.000 caracteres.");
    const now = new Date().toISOString();
    const proposal = { ...input, message, sent_at: now };
    demoProposalRequests.current.add(id);
    setDemo((previous) => ({
      ...previous,
      applications: previous.applications.map((application) => application.id === id ? { ...application, status: "offer", proposal, offer_at: now, updated_at: now } : application),
      events: [
        ...previous.events,
        { id: crypto.randomUUID(), application_id: id, kind: "stage", detail: `${stages[current.status]} → ${stages.offer}`, created_at: now, actor: user?.name || "Equipe demonstrativa" },
        { id: crypto.randomUUID(), application_id: id, kind: "offer", detail: `Proposta enviada para ${job.title}: ${proposal.salary_label}; ${job.weekly_hours}h/semana; ${job.format}.`, created_at: now, actor: user?.name || "Equipe demonstrativa" },
      ],
    }));
  };
  const closeDemoApplication = async (id: string) => {
    if (!isDemo || userType !== "empresa") throw new Error("Encerramento pelo RH disponível somente na demonstração.");
    const current = demoRef.current.applications.find((application) => application.id === id);
    if (!current || !demoRef.current.jobs.some((job) => job.id === current.job_id && job.user_id === userId))
      throw new Error("Candidatura indisponível nesta demonstração.");
    if (!isActiveSelection(current.status)) throw new Error("Esta candidatura já está encerrada ou contratada.");
    if (demoActionRequests.current.has(`close:${id}`)) return;
    demoActionRequests.current.add(`close:${id}`);
    const now = new Date().toISOString();
    setDemo((previous) => ({
      ...previous,
      applications: previous.applications.map((application) => application.id === id ? { ...application, status: "closed", closed_at: now, updated_at: now } : application),
      events: [...previous.events, { id: crypto.randomUUID(), application_id: id, kind: "closure", detail: "Processo encerrado pelo RH. Entrevistas e propostas anteriores foram preservadas.", created_at: now, actor: user?.name || "Equipe demonstrativa" }],
    }));
  };
  const confirmDemoHiring = async (id: string, admissionDate: string) => {
    if (!isDemo || userType !== "empresa") throw new Error("Confirmação de contratação disponível somente na demonstração.");
    const current = demoRef.current.applications.find((application) => application.id === id);
    const job = demoRef.current.jobs.find((item) => item.id === current?.job_id && item.user_id === userId);
    if (!current || !job || current.status !== "offer" || !current.proposal)
      throw new Error("Envie uma proposta antes de confirmar a contratação.");
    if (current.hired_at || demoActionRequests.current.has(`hire:${id}`)) return;
    if (!parseCalendarDate(admissionDate)) throw new Error("Informe uma data de admissão válida.");
    demoActionRequests.current.add(`hire:${id}`);
    const now = new Date().toISOString();
    setDemo((previous) => ({
      ...previous,
      applications: previous.applications.map((application) => application.id === id ? { ...application, status: "hired", hired_at: now, admission_date: admissionDate, updated_at: now } : application),
      events: [
        ...previous.events,
        { id: crypto.randomUUID(), application_id: id, kind: "stage", detail: `${stages[current.status]} → ${stages.hired}`, created_at: now, actor: user?.name || "Equipe demonstrativa" },
        { id: crypto.randomUUID(), application_id: id, kind: "hiring", detail: `Contratação confirmada para ${job.title}. Admissão: ${calendarDateLabel(admissionDate)}.`, created_at: now, actor: user?.name || "Equipe demonstrativa" },
      ],
    }));
  };
  const recordDemoRetention = async (id: string, days: 30 | 90, outcome: RetentionRecord["outcome"], date: string) => {
    if (!isDemo || userType !== "empresa") throw new Error("Acompanhamento de permanência disponível somente na demonstração.");
    const current = demoRef.current.applications.find((application) => application.id === id);
    if (!current || !current.hired_at || !current.admission_date || !demoRef.current.jobs.some((job) => job.id === current.job_id && job.user_id === userId))
      throw new Error("Contratação indisponível nesta demonstração.");
    const milestone = retentionMilestones(current).find((item) => item.days === days)!;
    if (milestone.status === "retained" || milestone.status === "terminated" || demoActionRequests.current.has(`retention:${id}:${days}`)) return;
    if (!["awaiting", "not_reached"].includes(milestone.status) || !milestone.dueDate)
      throw new Error("Informe uma data de admissão válida antes do acompanhamento.");
    const today = new Date().toISOString().slice(0, 10);
    if (!parseCalendarDate(date) || date > today || date < current.admission_date)
      throw new Error("Informe uma data entre a admissão e hoje.");
    if (outcome === "retained" && (milestone.status !== "awaiting" || date < milestone.dueDate))
      throw new Error(`A permanência de ${days} dias deve ser registrada com data no marco ou depois dele.`);
    demoActionRequests.current.add(`retention:${id}:${days}`);
    const now = new Date().toISOString();
    const record: RetentionRecord = { outcome, date, recorded_at: now };
    const field = days === 30 ? "retention_30" : "retention_90";
    const nextStatus = outcome === "terminated" ? "terminated" : "retained";
    setDemo((previous) => ({
      ...previous,
      applications: previous.applications.map((application) => application.id === id ? {
        ...application,
        status: nextStatus,
        [field]: record,
        retained_at: days === 30 && outcome === "retained" ? application.retained_at || now : application.retained_at,
        updated_at: now,
      } : application),
      events: [...previous.events, { id: crypto.randomUUID(), application_id: id, kind: "retention", detail: `${days} dias: ${outcome === "retained" ? "permanência confirmada" : "desligamento registrado"} em ${calendarDateLabel(date)}.`, created_at: now, actor: user?.name || "Equipe demonstrativa" }],
    }));
  };
  const revokeContact = async (id: string) => {
    if (isDemo)
      setDemo((previous) => ({
        ...previous,
        applications: previous.applications.map((application) =>
          application.id === id && application.user_id === userId
            ? {
                ...application,
                consent_contact: false,
                contact_updated_at: new Date().toISOString(),
              }
            : application,
        ),
      }));
    else {
      const { data, error: failure } = await supabase
        .from("ag_applications")
        .update({ consent_contact: false })
        .eq("id", id)
        .select("id");
      if (failure || !data?.length)
        throw new Error("Não foi possível revogar o contato.");
      await refresh();
    }
  };
  const saveDemoDraft = (draftJob: NewJob, id?: string) => {
    if (!isDemo || userType !== "empresa") throw new Error("Rascunhos estão disponíveis somente na demonstração.");
    const draft = { id: id || crypto.randomUUID(), job: draftJob, updated_at: new Date().toISOString() };
    setDemo((previous) => ({ ...previous, drafts: [draft, ...previous.drafts.filter((item) => item.id !== draft.id)] }));
  };
  const deleteDemoDraft = (id: string) => {
    if (!isDemo || userType !== "empresa") throw new Error("Rascunhos estão disponíveis somente na demonstração.");
    setDemo((previous) => ({ ...previous, drafts: previous.drafts.filter((item) => item.id !== id) }));
  };
  const addDemoEvent = (applicationId: string, kind: "feedback" | "agreement", detail: string) => {
    const application = demo.applications.find((item) => item.id === applicationId);
    if (!isDemo || userType !== "empresa" || !application || !demo.jobs.some((job) => job.id === application.job_id && job.user_id === userId)) throw new Error("Candidatura indisponível nesta demonstração.");
    const text = detail.trim();
    if (!text || text.length > 1000) throw new Error("Informe uma descrição fictícia de até 1000 caracteres.");
    setDemo((previous) => ({ ...previous, events: [...previous.events, { id: crypto.randomUUID(), application_id: applicationId, kind, detail: text, created_at: new Date().toISOString(), actor: user?.name || "Equipe demonstrativa" }] }));
  };
  const saved = isDemo ? demo.saved : profile?.data.saved_jobs || [];
  const toggleSaved = async (id: string) => {
    const updated = saved.includes(id)
      ? saved.filter((value) => value !== id)
      : [...saved, id];
    if (isDemo) setDemo((previous) => ({ ...previous, saved: updated }));
    else if (profile)
      await saveProfile(profile.name, profile.user_type, {
        ...profile.data,
        saved_jobs: updated,
      });
  };
  const dataReady = !!userId && loadedOwner === userId;
  const activeApplications = isDemo
    ? demo.applications.filter((application) =>
        userType === "mae"
          ? application.user_id === userId
          : demo.jobs.some(
              (job) => job.id === application.job_id && job.user_id === userId,
            ),
      )
    : dataReady ? applications : [];
  const activeCandidates = isDemo
    ? activeApplications.map((application) => application.user_id !== "demo-mae" ? {
        application_id: application.id,
        name: application.id === "demo-candidatura-1" ? "Marina Silva (fictícia)" : "Lívia Santos (fictícia)",
        city: "Belo Horizonte, MG",
        skills: ["Organização", "Comunicação"],
        email: null,
      } : ({
        application_id: application.id,
        name: demoMotherProfile.data.consent_profile
          ? demoMotherProfile.name
          : "Perfil não compartilhado",
        city: demoMotherProfile.data.consent_profile
          ? demoMotherProfile.data.city
          : null,
        skills: demoMotherProfile.data.consent_profile
          ? demoMotherProfile.data.skills
          : [],
        windows: demoMotherProfile.data.consent_profile
          ? demoMotherProfile.data.windows
          : [],
        email:
          demoMotherProfile.data.consent_profile &&
          application.consent_contact &&
          application.status !== "withdrawn"
            ? "ana@example.test"
            : null,
      }))
    : dataReady ? candidates : [];
  return (
    <PilotContext.Provider
      value={{
        jobs: isDemo ? demo.jobs : dataReady ? jobs : [],
        applications: activeApplications,
        candidates: activeCandidates,
        demoEvents: isDemo && userType === "empresa" ? demo.events.filter((event) => activeApplications.some((application) => application.id === event.application_id)) : [],
        demoDrafts: isDemo && userType === "empresa" ? demo.drafts : [],
        saveDemoDraft,
        deleteDemoDraft,
        addDemoEvent,
        saved,
        loading: isDemo ? false : loading || (!!userId && !dataReady),
        error: isDemo || dataReady ? error : "",
        refresh,
        createJob,
        editJob,
        closeJob,
        apply,
        updateApplication,
        scheduleDemoInterview,
        sendDemoProposal,
        closeDemoApplication,
        confirmDemoHiring,
        recordDemoRetention,
        revokeContact,
        toggleSaved,
      }}
    >
      {children}
    </PilotContext.Provider>
  );
}
export function usePilot() {
  const value = useContext(PilotContext);
  if (!value) throw new Error("PilotProvider necessário");
  return value;
}
