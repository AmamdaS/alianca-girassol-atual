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
  demoProfile,
  nextStage,
  type Application,
  type CandidateCard,
  type Job,
  type NewJob,
  type Stage,
} from "@/lib/pilot";

interface DemoData {
  jobs: Job[];
  applications: Application[];
  saved: string[];
}
const initialDemo: DemoData = { jobs: demoJobs, applications: [], saved: [] };
function readDemo(): DemoData {
  try {
    const stored = JSON.parse(
      sessionStorage.getItem("ag_pilot_demo_v2") || "null",
    );
    return Array.isArray(stored?.jobs) &&
      Array.isArray(stored?.applications) &&
      Array.isArray(stored?.saved)
      ? stored
      : initialDemo;
  } catch {
    return initialDemo;
  }
}
interface PilotContextType {
  jobs: Job[];
  applications: Application[];
  candidates: CandidateCard[];
  saved: string[];
  loading: boolean;
  error: string;
  refresh: () => Promise<void>;
  createJob: (job: NewJob) => Promise<void>;
  closeJob: (id: string) => Promise<void>;
  apply: (jobId: string, contact: boolean) => Promise<void>;
  updateApplication: (id: string, stage: Stage) => Promise<void>;
  revokeContact: (id: string) => Promise<void>;
  toggleSaved: (id: string) => Promise<void>;
}
const PilotContext = createContext<PilotContextType | null>(null);
export function PilotProvider({ children }: { children: ReactNode }) {
  const { user, profile, isDemo, saveProfile } = useAuth();
  const [demo, setDemo] = useState<DemoData>(readDemo);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [candidates, setCandidates] = useState<CandidateCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const requestVersion = useRef(0);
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
      setError("");
    } catch (failure) {
      if (version === requestVersion.current)
        setError(
          failure instanceof Error ? failure.message : "Falha na conexão.",
        );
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
          !previous.jobs.some((job) => job.id === jobId && job.status === "open")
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
              status: "screening",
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
      const { error: failure } = await supabase
        .from("ag_applications")
        .insert({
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
          ? stage === "withdrawn" && current.user_id === userId
          : nextStage[current.status] === stage;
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
        interview: "interview_at",
        offer: "offer_at",
        hired: "hired_at",
        retained: "retained_at",
      }[stage as "interview" | "offer" | "hired" | "retained"];
      setDemo((previous) => ({
        ...previous,
        applications: previous.applications.map((application) =>
          application.id === id
            ? {
                ...application,
                status: stage,
                updated_at: now,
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
  const activeApplications = isDemo
    ? demo.applications.filter((application) =>
        userType === "mae"
          ? application.user_id === userId
          : demo.jobs.some(
              (job) => job.id === application.job_id && job.user_id === userId,
            ),
      )
    : applications;
  const activeCandidates = isDemo
    ? activeApplications.map((application) => ({
        application_id: application.id,
        name: demoProfile.name,
        city: demoProfile.data.city,
        skills: demoProfile.data.skills,
        email:
          application.consent_contact && application.status !== "withdrawn"
            ? "ana@example.test"
            : null,
      }))
    : candidates;
  return (
    <PilotContext.Provider
      value={{
        jobs: isDemo ? demo.jobs : jobs,
        applications: activeApplications,
        candidates: activeCandidates,
        saved,
        loading,
        error,
        refresh,
        createJob,
        closeJob,
        apply,
        updateApplication,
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
