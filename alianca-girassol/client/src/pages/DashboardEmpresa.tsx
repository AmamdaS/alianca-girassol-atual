import { useState, type FormEvent } from "react";
import {
  BarChart3,
  Briefcase,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  Plus,
  UserCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import AppShell from "@/components/AppShell";
import CompanyReport from "@/components/CompanyReport";
import RetentionTimeline from "@/components/RetentionTimeline";
import {
  Field,
  SelectField,
  Tags,
  errorMessage,
} from "@/components/PilotForms";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/contexts/AuthContext";
import { usePilot } from "@/contexts/PilotContext";
import {
  cities,
  contractOptions,
  calendarDateLabel,
  dateLabel,
  formatOptions,
  initialInterview,
  interviewDateLabel,
  interviewSummary,
  interviewTimezones,
  isActiveSelection,
  nextStage,
  retentionMetrics,
  retentionMilestones,
  salaryLabel,
  skillOptions,
  stages,
  windowOptions,
  validateInterview,
  type InterviewSchedule,
  type Proposal,
  type NewJob,
  type RetentionRecord,
  type Stage,
} from "@/lib/pilot";

const initialJob: NewJob = {
  title: "",
  description: "",
  area: "",
  format: "",
  city: "",
  salary: 0,
  weekly_hours: 20,
  contract: "",
  skills: [],
  windows: [],
  flexibility: "",
  requirements: "",
  work_days: "",
  schedule_details: "",
  response_days: 7,
};
const tabs = [
  { id: "overview", label: "Visão geral", Icon: LayoutDashboard },
  { id: "vagas", label: "Oportunidades", Icon: Briefcase },
  { id: "candidatas", label: "Candidaturas", Icon: Users },
  { id: "selecao", label: "Seleção", Icon: ClipboardList },
  { id: "contratacoes", label: "Contratações", Icon: UserCheck },
  { id: "relatorios", label: "Relatórios", Icon: BarChart3 },
];
const eventLabels = {
  stage: "Mudança interna de etapa",
  feedback: "Devolutiva à candidata",
  agreement: "Ajuste acordado",
  interview: "Agendamento de entrevista",
  offer: "Proposta enviada",
  closure: "Encerramento do processo",
  hiring: "Contratação confirmada",
  retention: "Acompanhamento de permanência",
};
function IndicatorChart({ title, description, data }: { title: string; description: string; data: { label: string; value: number }[] }) {
  const hasData = data.some((item) => item.value > 0);
  return (
    <section className="glass-card rounded-2xl p-6">
      <h4 className="text-lg font-bold">{title}</h4>
      <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
      {hasData ? (
        <div aria-hidden="true" className="mt-5 h-56 w-full print:hidden">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
              <CartesianGrid stroke="#ffffff18" horizontal={false} />
              <XAxis type="number" allowDecimals={false} tick={{ fill: "#cbd5e1", fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="label" width={90} tick={{ fill: "#cbd5e1", fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "#102039", border: "1px solid #ffffff30", borderRadius: 12 }} labelStyle={{ color: "#fff" }} itemStyle={{ color: "#FFD287" }} formatter={(value: number) => [value, "Registros"]} />
              <Bar dataKey="value" fill="#FFB020" radius={[0, 5, 5, 0]} maxBarSize={28} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : <p className="mt-5 text-sm text-slate-300">Nenhum registro para exibir neste gráfico.</p>}
      <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {data.map((item) => <div key={item.label} className="rounded-xl bg-white/5 p-3"><dt className="text-xs text-slate-300">{item.label}</dt><dd className="mt-1 text-lg font-bold text-[#FFD287]">{item.value}</dd></div>)}
      </dl>
    </section>
  );
}

export default function DashboardEmpresa() {
  const { user, isDemo } = useAuth();
  const {
    jobs,
    applications: allApplications,
    candidates,
    demoEvents,
    demoDrafts,
    saveDemoDraft,
    deleteDemoDraft,
    addDemoEvent,
    loading,
    error,
    createJob,
    editJob,
    closeJob,
    updateApplication,
    scheduleDemoInterview,
    sendDemoProposal,
    closeDemoApplication,
    confirmDemoHiring,
    recordDemoRetention,
    refresh,
  } = usePilot();
  const [tab, setTab] = useState("overview");
  const [modal, setModal] = useState(false);
  const [job, setJob] = useState<NewJob>(initialJob);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [editingDraftId, setEditingDraftId] = useState<string | null>(null);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [selectedApplicationId, setSelectedApplicationId] = useState("");
  const [reportJobId, setReportJobId] = useState("");
  const [reportView, setReportView] = useState<"esg" | "piloto">("esg");
  const [profileApplicationId, setProfileApplicationId] = useState<string | null>(null);
  const [interviewApplicationId, setInterviewApplicationId] = useState<string | null>(null);
  const [interview, setInterview] = useState<InterviewSchedule>(initialInterview);
  const [proposalApplicationId, setProposalApplicationId] = useState<string | null>(null);
  const [proposal, setProposal] = useState<Omit<Proposal, "sent_at">>({ job_title: "", salary_label: "", weekly_hours: 0, format: "", message: "" });
  const [proposalReview, setProposalReview] = useState(false);
  const [closureApplicationId, setClosureApplicationId] = useState<string | null>(null);
  const [hiringApplicationId, setHiringApplicationId] = useState<string | null>(null);
  const [admissionDate, setAdmissionDate] = useState("");
  const [hiringReview, setHiringReview] = useState(false);
  const [retentionTarget, setRetentionTarget] = useState<{ id: string; days: 30 | 90 } | null>(null);
  const [retentionOutcome, setRetentionOutcome] = useState<RetentionRecord["outcome"]>("retained");
  const [retentionDate, setRetentionDate] = useState("");
  const [onlyWaiting, setOnlyWaiting] = useState(false);
  const [onlyDrafts, setOnlyDrafts] = useState(false);
  const [eventText, setEventText] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState("");
  const [periodStart, setPeriodStart] = useState("");
  const [periodEnd, setPeriodEnd] = useState("");
  const ownJobs = jobs.filter((item) => item.user_id === user?.id);
  const ownJobIds = new Set(ownJobs.map((item) => item.id));
  const applications = allApplications.filter((item) => ownJobIds.has(item.job_id));
  const visibleApplications = applications.filter((item) => (!selectedJobId || item.job_id === selectedJobId) && (!selectedApplicationId || item.id === selectedApplicationId) && (!onlyWaiting || item.status === "received" || item.status === "screening") && (tab !== "contratacoes" || !!item.offer_at || !!item.hired_at));
  const sortedApplications = [...visibleApplications].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  const selectedJob = ownJobs.find((item) => item.id === selectedJobId);
  const profileApplication = applications.find((item) => item.id === profileApplicationId);
  const profileCandidate = candidates.find((item) => item.application_id === profileApplicationId);
  const profileVacancy = ownJobs.find((item) => item.id === profileApplication?.job_id);
  const profileShared = !!profileCandidate?.name && profileCandidate.name !== "Perfil não compartilhado";
  const interviewApplication = applications.find((item) => item.id === interviewApplicationId);
  const proposalApplication = applications.find((item) => item.id === proposalApplicationId);
  const closureApplication = applications.find((item) => item.id === closureApplicationId);
  const closureCandidate = candidates.find((item) => item.application_id === closureApplicationId);
  const closureVacancy = ownJobs.find((item) => item.id === closureApplication?.job_id);
  const hiringApplication = applications.find((item) => item.id === hiringApplicationId);
  const hiringCandidate = candidates.find((item) => item.application_id === hiringApplicationId);
  const hiringVacancy = ownJobs.find((item) => item.id === hiringApplication?.job_id);
  const retentionApplication = applications.find((item) => item.id === retentionTarget?.id);
  const retentionCandidate = candidates.find((item) => item.application_id === retentionTarget?.id);
  const retentionVacancy = ownJobs.find((item) => item.id === retentionApplication?.job_id);
  const retentionMilestone = retentionApplication && retentionTarget ? retentionMilestones(retentionApplication).find((item) => item.days === retentionTarget.days) : undefined;
  const waitingCount = applications.filter((item) => item.status === "received" || item.status === "screening").length;
  const upcomingInterviews = applications.filter((item) => {
    if (!item.interview || item.status !== "interview") return false;
    const localToday = new Intl.DateTimeFormat("en-CA", { timeZone: item.interview.timezone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    return item.interview.date >= localToday;
  }).sort((left, right) => `${left.interview!.date}T${left.interview!.time}`.localeCompare(`${right.interview!.date}T${right.interview!.time}`));
  const periodInvalid = !!periodStart && !!periodEnd && periodStart > periodEnd;
  const inPeriod = (value: string | null) => {
    if (!value || periodInvalid) return false;
    const timestamp = new Date(value).getTime();
    return Number.isFinite(timestamp) &&
      (!periodStart || timestamp >= new Date(`${periodStart}T00:00:00`).getTime()) &&
      (!periodEnd || timestamp <= new Date(`${periodEnd}T23:59:59.999`).getTime());
  };
  const reportJobs = ownJobs.filter((item) => !reportJobId || item.id === reportJobId);
  const reportApplications = applications.filter((item) => !reportJobId || item.job_id === reportJobId);
  const jobsInPeriod = reportJobs.filter((item) => inPeriod(item.created_at));
  const hiredCohort = reportApplications.filter((item) => inPeriod(item.hired_at));
  const retention30 = retentionMetrics(hiredCohort, 30);
  const retention90 = retentionMetrics(hiredCohort, 90);
  const reportMetrics = {
    jobs: jobsInPeriod.length,
    applications: reportApplications.filter((item) => inPeriod(item.created_at)).length,
    interviews: reportApplications.filter((item) => inPeriod(item.interview_at)).length,
    offers: reportApplications.filter((item) => inPeriod(item.offer_at)).length,
    hires: hiredCohort.length,
  };
  const openJobs = ownJobs.filter((item) => item.status === "open").length;
  const reportCards = [
    { label: "Vagas publicadas", value: reportMetrics.jobs },
    { label: "Candidaturas recebidas", value: reportMetrics.applications },
    { label: "Entrevistas registradas", value: reportMetrics.interviews },
    { label: "Propostas registradas", value: reportMetrics.offers },
    { label: "Contratações registradas", value: reportMetrics.hires },
    { label: "Resultados de 30 dias", value: retention30.retained + retention30.terminated },
    { label: "Resultados de 90 dias", value: retention90.retained + retention90.terminated },
  ];
  const reportUnavailable = loading || !!error || periodInvalid;
  const periodStageChart = [
    { label: "Candidaturas", value: reportMetrics.applications },
    { label: "Entrevistas", value: reportMetrics.interviews },
    { label: "Propostas", value: reportMetrics.offers },
    { label: "Contratações", value: reportMetrics.hires },
  ];
  const periodFormatChart = formatOptions.map((format) => ({ label: format, value: jobsInPeriod.filter((item) => item.format === format).length }));
  const periodLabel = `${periodStart ? new Date(`${periodStart}T00:00:00`).toLocaleDateString("pt-BR") : "início dos registros"} a ${periodEnd ? new Date(`${periodEnd}T00:00:00`).toLocaleDateString("pt-BR") : "data de emissão"}`;
  const exportReport = () => {
    if (reportUnavailable) return;
    const rows = [
      ["Relatório de indicadores sociais — Aliança Girassol", isDemo ? "Dados simulados" : "Registros declarados do piloto"],
      ["Empresa", user?.name || ""],
      ["Período", periodLabel],
      ["Vaga", reportJobs.find((item) => item.id === reportJobId)?.title || "Todas as vagas"],
      ["Emitido em", dateLabel(new Date().toISOString())],
      ...reportCards.map((card) => [card.label, String(card.value)]),
      ...formatOptions.map((format) => [`Vagas publicadas — ${format}`, String(jobsInPeriod.filter((item) => item.format === format).length)]),
      ...([30, 90] as const).flatMap((days) => {
        const counts = days === 30 ? retention30 : retention90;
        return [
          [`${days} dias — ainda não atingiu o prazo`, String(counts.notReached)],
          [`${days} dias — aguardando confirmação`, String(counts.awaiting)],
          [`${days} dias — permanência confirmada`, String(counts.retained)],
          [`${days} dias — desligamento registrado`, String(counts.terminated)],
          [`${days} dias — sem data de admissão`, String(counts.unavailable)],
        ];
      }),
      ["Fonte e limitações", "Registros da empresa; etapas declaradas, não auditadas. Não constitui certificação ESG. Marcos de 30/90 dias calculados da admissão; resultados acompanham as contratações do período."],
      ["Horas trabalhadas, renda, famílias impactadas e capacitações", "Não apurados"],
    ];
    const csv = rows.map((row) => row.map((value) => `"${(/^[\s]*[=+\-@\t\r]/.test(value) ? "'" : "") + value.replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "alianca-girassol-indicadores-sociais.csv";
    link.click();
    URL.revokeObjectURL(url);
  };
  const saveJob = async (event: FormEvent) => {
    event.preventDefault();
    setFailure("");
    if (!job.skills.length || !job.windows.length) {
      setFailure("Informe ao menos uma habilidade e uma janela de trabalho.");
      return;
    }
    if (!job.requirements?.trim() || !job.work_days?.trim() || !job.schedule_details?.trim()) {
      setFailure("Informe requisitos, dias de trabalho e horários detalhados.");
      return;
    }
    if (isDemo && (!job.fixed_presence?.trim() || !job.flexibility.trim() || !job.salary_max || job.salary_max < job.salary)) {
      setFailure("Informe a faixa de remuneração, os horários fixos ou presença exigida e as condições negociáveis.");
      return;
    }
    setBusy(true);
    try {
      if (editingJobId) await editJob(editingJobId, job);
      else await createJob(job);
      if (editingDraftId) deleteDemoDraft(editingDraftId);
      setEditingDraftId(null);
      setOnlyDrafts(false);
      setModal(false);
      setJob(initialJob);
      setEditingJobId(null);
      setTab("vagas");
      toast.success(
        editingJobId
          ? isDemo ? "Vaga simulada atualizada nesta sessão." : "Vaga atualizada."
          : isDemo
            ? "Vaga simulada criada. Ela já aparece na área da mãe desta sessão."
            : "Vaga publicada na base compartilhada do piloto.",
      );
    } catch (error) {
      setFailure(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };
  const advance = async (id: string, stage: Stage) => {
    setBusy(true);
    try {
      await updateApplication(id, stage);
      toast.success("Etapa registrada com data e hora.");
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };
  const openInterview = (id: string) => {
    const current = applications.find((item) => item.id === id);
    if (!current) return;
    setInterview(current.interview || initialInterview);
    setInterviewApplicationId(id);
    setFailure("");
    setProfileApplicationId(null);
  };
  const saveInterview = async (event: FormEvent) => {
    event.preventDefault();
    if (!interviewApplicationId) return;
    setFailure("");
    setBusy(true);
    try {
      const schedule = validateInterview(interview);
      await scheduleDemoInterview(interviewApplicationId, schedule);
      setInterviewApplicationId(null);
      toast.success(interviewApplication?.interview ? "Entrevista fictícia reagendada." : "Entrevista fictícia agendada.");
    } catch (error) {
      setFailure(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };
  const openProposal = (id: string) => {
    const current = applications.find((item) => item.id === id);
    const vacancy = ownJobs.find((item) => item.id === current?.job_id);
    if (!current || !vacancy || current.proposal) return;
    setProposal({ job_title: vacancy.title, salary_label: salaryLabel(vacancy.salary), weekly_hours: vacancy.weekly_hours, format: vacancy.format, message: `Olá! Gostaríamos de apresentar esta proposta para a vaga ${vacancy.title}, com jornada e modalidade descritas na oportunidade.` });
    setProposalApplicationId(id);
    setProposalReview(false);
    setFailure("");
    setProfileApplicationId(null);
  };
  const sendProposal = async () => {
    if (!proposalApplicationId) return;
    setFailure("");
    setBusy(true);
    try {
      await sendDemoProposal(proposalApplicationId, proposal);
      setProposalApplicationId(null);
      setProposalReview(false);
      toast.success("Proposta fictícia registrada nesta demonstração.");
    } catch (error) {
      setFailure(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };
  const openHiring = (id: string) => {
    setAdmissionDate(new Date().toISOString().slice(0, 10));
    setHiringApplicationId(id);
    setHiringReview(false);
    setFailure("");
    setProfileApplicationId(null);
  };
  const confirmHiring = async () => {
    if (!hiringApplicationId) return;
    setBusy(true);
    setFailure("");
    try {
      await confirmDemoHiring(hiringApplicationId, admissionDate);
      setHiringApplicationId(null);
      setHiringReview(false);
      toast.success("Contratação fictícia confirmada nesta demonstração.");
    } catch (error) {
      setFailure(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };
  const closeSelection = async () => {
    if (!closureApplicationId) return;
    setBusy(true);
    setFailure("");
    try {
      await closeDemoApplication(closureApplicationId);
      setClosureApplicationId(null);
      toast.success("Processo fictício encerrado pelo RH.");
    } catch (error) {
      setFailure(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };
  const openRetention = (id: string, days: 30 | 90, outcome: RetentionRecord["outcome"] = "retained") => {
    setRetentionTarget({ id, days });
    setRetentionOutcome(outcome);
    setRetentionDate(new Date().toISOString().slice(0, 10));
    setFailure("");
  };
  const saveRetention = async (event: FormEvent) => {
    event.preventDefault();
    if (!retentionTarget) return;
    setBusy(true);
    setFailure("");
    try {
      await recordDemoRetention(retentionTarget.id, retentionTarget.days, retentionOutcome, retentionDate);
      setRetentionTarget(null);
      toast.success("Acompanhamento fictício registrado.");
    } catch (error) {
      setFailure(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };
  const openNewJob = () => {
    setFailure("");
    setJob(initialJob);
    setEditingJobId(null);
    setEditingDraftId(null);
    setModal(true);
  };
  const selectTab = (id: string) => {
    if (id === "vagas") setOnlyDrafts(false);
    if (["candidatas", "selecao", "contratacoes"].includes(id)) {
      setSelectedApplicationId("");
      setOnlyWaiting(false);
    }
    setTab(id);
  };
  return (
    <AppShell title="Painel empresarial" role="empresa" sections={tabs} activeSection={tab} onSectionChange={selectTab}>
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="text-2xl font-bold">Bem-vinda, {user?.name}.</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
            Gerencie suas oportunidades e acompanhe cada candidatura com clareza.
          </p>
        </div>
        <button
          className="ag-button ag-button-primary w-full sm:w-auto"
          onClick={openNewJob}
        >
          <Plus size={18} />
          Publicar vaga
        </button>
      </div>
      {isDemo && <p className="ag-notice print:hidden"><strong>Demonstração com dados fictícios.</strong> As alterações ficam somente nesta aba e não modificam o piloto.</p>}
      <nav
        aria-label="Seções do painel empresarial"
        className="flex flex-wrap gap-2 print:hidden"
      >
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            aria-pressed={tab === id}
            onClick={() => selectTab(id)}
            className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${tab === id ? "border-[#FFB020] bg-[#FFB020]/15 text-[#FFD287]" : "border-white/20 text-slate-300"}`}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </nav>
      {tab === "overview" && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="glass-card rounded-2xl p-5">
              <div className="text-3xl font-bold text-[#FFD287]">{loading || error ? "—" : openJobs}</div>
              <div className="mt-3 text-sm text-slate-300">Vagas abertas</div>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <div className="text-3xl font-bold text-[#FFD287]">{loading || error ? "—" : applications.length}</div>
              <div className="mt-3 text-sm text-slate-300">Candidaturas recebidas</div>
            </div>
            <button type="button" onClick={() => { setSelectedJobId(""); setSelectedApplicationId(""); setOnlyWaiting(true); setTab("candidatas"); }} className="glass-card rounded-2xl p-5 text-left hover:border-[#FFB020]/50" aria-label={`Candidaturas aguardando análise: ${waitingCount}. Abrir lista filtrada`}>
              <span className="block text-3xl font-bold text-[#FFD287]">{loading || error ? "—" : waitingCount}</span>
              <span className="mt-3 block text-sm text-slate-300">Candidaturas aguardando análise</span>
              <span className="mt-2 block text-xs font-semibold text-[#FFD287]">Abrir lista filtrada →</span>
            </button>
          </div>
          {!loading && !error && !ownJobs.length && (
            <section className="glass-card rounded-2xl p-6 text-center">
              <h3 className="text-xl font-bold">Comece pela primeira oportunidade</h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-300">Cadastre atividades, requisitos, jornada e condições de flexibilidade para apresentar a vaga às candidatas.</p>
              <button type="button" onClick={openNewJob} className="ag-button ag-button-primary mt-5 w-full sm:w-auto"><Plus size={18} />Publicar minha primeira vaga</button>
            </section>
          )}
          <section className="glass-card rounded-2xl p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold"><CalendarDays size={19} />Próximas entrevistas</h3>
            {upcomingInterviews.length ? <ul className="mt-4 space-y-3">{upcomingInterviews.map((item) => <li key={item.id}><button type="button" className="text-left text-sm leading-6 text-[#FFD287] underline" onClick={() => { setSelectedJobId(item.job_id); setSelectedApplicationId(item.id); setOnlyWaiting(false); setTab("selecao"); }}>{ownJobs.find((jobItem) => jobItem.id === item.job_id)?.title} · {candidates.find((candidate) => candidate.application_id === item.id)?.name || "Perfil não compartilhado"} · {interviewDateLabel(item.interview!)} às {item.interview!.time}</button></li>)}</ul> : <p className="mt-3 text-sm text-slate-300">{isDemo ? "Nenhuma entrevista futura agendada nesta demonstração." : "Agendamentos detalhados ainda não estão disponíveis no piloto."}</p>}
          </section>
          <button onClick={() => void refresh()} className="text-sm text-[#FFD287] underline">Atualizar registros</button>
        </div>
      )}
      {tab === "vagas" && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-bold">{onlyDrafts ? "Rascunhos" : "Oportunidades"}</h3><button type="button" onClick={() => setOnlyDrafts(!onlyDrafts)} className="text-sm font-semibold text-[#FFD287] underline">{onlyDrafts ? "Ver todas as vagas" : "Ver rascunhos"}</button></div>
          {onlyDrafts && (!isDemo ? <p className="ag-notice">Rascunhos no piloto dependem de armazenamento seguro e permissões ainda não implementados.</p> : demoDrafts.length ? demoDrafts.map((draft) => <article key={draft.id} className="glass-card rounded-2xl p-5"><h4 className="font-bold">{draft.job.title || "Rascunho sem título"}</h4><p className="mt-2 text-sm text-slate-300">Rascunho fictício · Atualizado {dateLabel(draft.updated_at)}</p><button type="button" className="ag-button ag-button-secondary mt-4" onClick={() => { setJob(draft.job); setEditingJobId(null); setEditingDraftId(draft.id); setFailure(""); setModal(true); }}>Continuar edição</button></article>) : <p className="ag-notice">Nenhum rascunho nesta demonstração.</p>)}
          {!onlyDrafts && !loading && !error && !ownJobs.length && (
            <section className="glass-card rounded-2xl p-6 text-center">
              <h4 className="text-lg font-bold">Sua empresa ainda não publicou vagas</h4>
              <p className="mt-3 text-sm leading-7 text-slate-300">Cadastre condições claras de trabalho e flexibilidade para começar.</p>
              <button type="button" onClick={openNewJob} className="ag-button ag-button-primary mt-5 w-full sm:w-auto"><Plus size={18} />Publicar minha primeira vaga</button>
            </section>
          )}
          {!onlyDrafts && ownJobs.map((item) => {
            const applicationCount = applications.filter((application) => application.job_id === item.id).length;
            return (
              <article className="glass-card space-y-5 rounded-2xl p-5 sm:p-6" key={item.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-bold">{item.title}</h4>
                    <p className="mt-2 text-sm text-slate-300">{item.unit || item.city}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${item.status === "open" ? "bg-green-400/15 text-green-300" : "bg-white/10 text-slate-300"}`}>
                    {item.status === "open" ? "Aberta" : "Encerrada"}
                  </span>
                </div>
                <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl bg-white/5 p-3"><dt className="text-xs text-slate-400">Modalidade</dt><dd className="mt-1 text-sm font-semibold">{item.format}</dd></div>
                  <div className="rounded-xl bg-white/5 p-3"><dt className="text-xs text-slate-400">Jornada</dt><dd className="mt-1 text-sm font-semibold">{item.weekly_hours}h/semana</dd></div>
                  <div className="rounded-xl bg-white/5 p-3"><dt className="text-xs text-slate-400">Candidaturas</dt><dd className="mt-1 text-sm font-semibold"><button type="button" className="text-[#FFD287] underline" aria-label={`${applicationCount} candidaturas para ${item.title}`} onClick={() => { setSelectedJobId(item.id); setSelectedApplicationId(""); setOnlyWaiting(false); setTab("candidatas"); }}>{applicationCount}</button></dd></div>
                  <div className="rounded-xl bg-white/5 p-3"><dt className="text-xs text-slate-400">Remuneração</dt><dd className="mt-1 text-sm font-semibold">{salaryLabel(item.salary)}</dd></div>
                </dl>
                <p className="text-sm leading-7 text-slate-300">{item.description}</p>
                <dl className="space-y-2 text-sm leading-6 text-slate-300">
                  <div><dt className="inline font-semibold text-white">Dias: </dt><dd className="inline">{item.work_days || "Não informado"}</dd></div>
                  <div><dt className="inline font-semibold text-white">Horários: </dt><dd className="inline">{item.schedule_details || "Não informado"}</dd></div>
                  <div><dt className="inline font-semibold text-white">Flexibilidade: </dt><dd className="inline">{item.flexibility}</dd></div>
                  <div><dt className="inline font-semibold text-white">Contrato e janelas: </dt><dd className="inline">{item.contract} · {item.windows.join(", ")}</dd></div>
                </dl>
                <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
                  <button type="button" className="ag-button ag-button-primary w-full sm:w-auto" onClick={() => { setSelectedJobId(item.id); setSelectedApplicationId(""); setOnlyWaiting(false); setTab("candidatas"); }}>Ver candidaturas ({applicationCount})</button>
                  <button
                    type="button"
                    className="ag-button ag-button-secondary w-full sm:w-auto"
                    onClick={() => {
                      setJob({
                        title: item.title,
                        description: item.description,
                        area: item.area,
                        format: item.format,
                        city: item.city,
                        salary: item.salary,
                        weekly_hours: item.weekly_hours,
                        contract: item.contract,
                        skills: item.skills,
                        windows: item.windows,
                        flexibility: item.flexibility,
                        requirements: item.requirements || "",
                        work_days: item.work_days || "",
                        schedule_details: item.schedule_details || "",
                        ...(isDemo ? { fixed_presence: item.fixed_presence || "", salary_max: item.salary_max || item.salary, unit: item.unit || "" } : {}),
                        response_days: item.response_days,
                      });
                      setEditingJobId(item.id);
                      setEditingDraftId(null);
                      setFailure("");
                      setModal(true);
                    }}
                  >Editar vaga</button>
                  {item.status === "open" && (
                    <button
                      type="button"
                      className="ag-button ag-button-secondary w-full sm:w-auto"
                      onClick={() => {
                        if (window.confirm("Encerrar a vaga? As candidaturas existentes serão preservadas."))
                          void closeJob(item.id).catch((error) => toast.error(errorMessage(error)));
                      }}
                    >Encerrar vaga</button>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}
      {["candidatas", "selecao", "contratacoes"].includes(tab) && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#FFD287]">{tab === "candidatas" ? "Candidaturas" : tab === "selecao" ? "Seleção" : "Contratações"}</p>
              <h3 className="mt-2 text-xl font-bold">{selectedJob?.title || (onlyWaiting ? "Aguardando análise" : tab === "contratacoes" ? "Propostas e contratações" : "Todas as candidaturas")}</h3>
              <p className="mt-2 text-sm text-slate-300" aria-live="polite">Exibindo {sortedApplications.length} {sortedApplications.length === 1 ? "candidatura" : "candidaturas"}.</p>
            </div>
            {selectedJobId && <button type="button" className="ag-button ag-button-secondary w-full sm:w-auto" onClick={() => { setSelectedApplicationId(""); setOnlyWaiting(false); setTab("vagas"); }}>Voltar para Oportunidades</button>}
          </div>
          {(selectedJobId || onlyWaiting || selectedApplicationId) && <button type="button" className="text-sm text-[#FFD287] underline" onClick={() => { setSelectedJobId(""); setSelectedApplicationId(""); setOnlyWaiting(false); }}>Ver todas as candidaturas</button>}
          <p className="ag-notice">
            O perfil contém somente as informações profissionais autorizadas. Contato depende de autorização por candidatura; dados de cuidado e diagnóstico não são compartilhados.
          </p>
          {!loading && !error && !sortedApplications.length && (
            <section className="glass-card rounded-2xl p-6 text-center">
              <h4 className="text-lg font-bold">{selectedJobId ? "Esta vaga ainda não recebeu candidaturas" : onlyWaiting ? "Nenhuma candidatura aguardando análise" : "Nenhuma candidatura recebida até o momento"}</h4>
              {selectedJobId && <button type="button" className="ag-button ag-button-secondary mt-5 w-full sm:w-auto" onClick={() => { setSelectedJobId(""); setTab("vagas"); }}>Voltar para Oportunidades</button>}
            </section>
          )}
          <div className="space-y-4">
            {sortedApplications.map((application) => {
              const candidate = candidates.find((item) => item.application_id === application.id);
              const vacancy = ownJobs.find((item) => item.id === application.job_id);
              const stage = application.status;
              const next = isDemo && stage === "interview" ? "interview_done" : nextStage[stage];
              const milestones = retentionMilestones(application);
              return (
                <article key={application.id} className="glass-card rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-bold">{candidate?.name || "Perfil não compartilhado"}</h4>
                      {!selectedJobId && <p className="mt-2 text-sm text-slate-300">{vacancy?.title || "Vaga"}</p>}
                    </div>
                    <span className="rounded-full bg-[#FFB020]/15 px-3 py-1 text-xs font-bold text-[#FFD287]">{stages[stage]}</span>
                  </div>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div><dt className="text-xs text-slate-400">Data da inscrição</dt><dd className="mt-1 text-sm">{dateLabel(application.created_at)}</dd></div>
                    <div><dt className="text-xs text-slate-400">Etapa atual</dt><dd className="mt-1 text-sm">{stages[stage]} · atualizada em {dateLabel(application.updated_at)}</dd></div>
                  </dl>
                  <button type="button" className="ag-button ag-button-secondary mt-5 w-full sm:w-auto" onClick={() => setProfileApplicationId(application.id)}>Ver perfil</button>
                  {tab === "selecao" && <section aria-label="Detalhes da entrevista" className="mt-5 rounded-xl border border-[#FFB020]/30 bg-[#FFB020]/5 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h5 className="font-bold">Entrevista</h5>
                      {isDemo && isActiveSelection(stage) && <button type="button" className="ag-button ag-button-secondary !py-2 !text-xs" onClick={() => openInterview(application.id)}>{application.interview ? "Reagendar entrevista" : "Agendar entrevista"}</button>}
                    </div>
                    {application.interview ? (
                      <dl className="ag-summary mt-4">
                        <dt>Data</dt><dd>{interviewDateLabel(application.interview)}</dd>
                        <dt>Horário e fuso</dt><dd>{application.interview.time} · {interviewTimezones.find((item) => item.value === application.interview?.timezone)?.label}</dd>
                        <dt>Modalidade</dt><dd>{application.interview.modality}</dd>
                        <dt>{application.interview.modality === "Online" ? "Link" : "Endereço"}</dt><dd>{application.interview.location}</dd>
                      </dl>
                    ) : <p className="mt-3 text-sm text-slate-300">{stage === "interview" ? "Aguardando agendamento" : isDemo ? "Nenhuma entrevista agendada." : "Agendamento detalhado ainda não disponível no piloto."}</p>}
                  </section>}
                  {tab === "selecao" && <section aria-label="Detalhes da proposta" className="mt-5 rounded-xl border border-white/10 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h5 className="font-bold">Proposta</h5>
                      {isDemo && stage === "interview_done" && !application.proposal && <button type="button" className="ag-button ag-button-primary !py-2 !text-xs" onClick={() => openProposal(application.id)}>Enviar proposta</button>}
                    </div>
                    {application.proposal ? <div className="mt-3 text-sm leading-7 text-slate-300"><p>Enviada em {dateLabel(application.proposal.sent_at)}</p><p>{application.proposal.job_title} · {application.proposal.salary_label} · {application.proposal.weekly_hours}h/semana · {application.proposal.format}</p></div> : <p className="mt-3 text-sm text-slate-300">{stage === "offer" ? "Proposta registrada; conteúdo detalhado indisponível nesta sessão antiga." : "Nenhuma proposta enviada."}</p>}
                  </section>}
                  {tab === "contratacoes" && (application.hired_at || application.offer_at) && (
                    <section aria-label="Contratação e permanência" className="mt-5 rounded-xl border border-green-400/25 bg-green-400/5 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h5 className="font-bold">Contratação e permanência</h5>
                        {!application.hired_at && isDemo && stage === "offer" && application.proposal && <button type="button" className="ag-button ag-button-primary !py-2 !text-xs" onClick={() => openHiring(application.id)}>Confirmar contratação</button>}
                        {!application.hired_at && !isDemo && stage === "offer" && <button type="button" disabled={busy} className="ag-button ag-button-secondary !py-2 !text-xs" onClick={() => { if (window.confirm("Registrar a etapa de contratação? A data de admissão ainda não está disponível no piloto.")) void advance(application.id, "hired"); }}>Registrar etapa de contratação</button>}
                      </div>
                      {application.hired_at ? (
                        <div className="mt-4 space-y-4">
                          <dl className="ag-summary"><dt>Situação</dt><dd>{stages[stage]}</dd><dt>Confirmação pelo RH</dt><dd>{dateLabel(application.hired_at)}</dd><dt>Data de admissão</dt><dd>{application.admission_date ? calendarDateLabel(application.admission_date) : "Sem dados"}</dd></dl>
                          <RetentionTimeline application={application} />
                          {!isDemo && stage === "hired" && <button type="button" disabled={busy} className="ag-button ag-button-secondary !text-xs" onClick={() => void advance(application.id, "retained")}>Registrar etapa de permanência do piloto</button>}
                          <div className="flex flex-wrap gap-2">
                            {isDemo && milestones.filter((milestone) => milestone.status === "awaiting" || milestone.status === "not_reached").map((milestone) => <button key={milestone.days} type="button" className="ag-button ag-button-secondary !text-xs" onClick={() => openRetention(application.id, milestone.days, milestone.status === "not_reached" ? "terminated" : "retained")}>{milestone.status === "awaiting" ? `Registrar resultado de ${milestone.days} dias` : `Registrar desligamento antes de ${milestone.days} dias`}</button>)}
                          </div>
                        </div>
                      ) : <p className="mt-3 text-sm leading-6 text-slate-300">A proposta foi enviada. A contratação ainda não foi confirmada.</p>}
                    </section>
                  )}
                  {stage === "closed" && <p className="mt-5 rounded-xl bg-white/5 p-4 text-sm leading-6 text-slate-300"><strong className="text-white">Processo encerrado pelo RH</strong><br />Encerrado em {dateLabel(application.closed_at || application.updated_at)}. Entrevistas e propostas anteriores continuam no histórico.</p>}
                  {stage === "withdrawn" && <p className="mt-5 rounded-xl bg-white/5 p-4 text-sm leading-6 text-slate-300"><strong className="text-white">Candidatura retirada pela própria candidata</strong><br />Retirada registrada em {dateLabel(application.closed_at || application.updated_at)}.</p>}
                  {tab === "selecao" && <details className="mt-5 rounded-xl border border-white/10 p-4">
                    <summary className="cursor-pointer text-sm font-semibold text-[#FFD287]">Gerenciar candidatura e histórico</summary>
                    <div className="mt-4 space-y-4">
                      {isDemo && <div className="space-y-3">
                        <h5 className="text-sm font-bold">Histórico fictício</h5>
                        {demoEvents.filter((event) => event.application_id === application.id).length ? <ul className="space-y-2">{demoEvents.filter((event) => event.application_id === application.id).map((event) => <li key={event.id} className="text-xs leading-5 text-slate-300"><strong className="text-white">{eventLabels[event.kind]}:</strong> {event.detail}<br />{dateLabel(event.created_at)} · {event.actor}</li>)}</ul> : <p className="text-xs text-slate-300">Nenhum evento registrado.</p>}
                        <label className="ag-field"><span>Devolutiva ou ajuste fictício</span><textarea rows={2} maxLength={1000} value={eventText[application.id] || ""} onChange={(event) => setEventText({ ...eventText, [application.id]: event.target.value })} placeholder="Use somente informações fictícias" /></label>
                        <p className="text-xs text-slate-300">O registro é apenas simulado; nenhuma mensagem é enviada.</p>
                        <div className="flex flex-wrap gap-2">{([ ["feedback", "Registrar devolutiva"], ["agreement", "Registrar ajuste acordado"] ] as const).map(([kind, label]) => <button key={kind} type="button" className="ag-button ag-button-secondary !px-2 !text-xs" onClick={() => { try { addDemoEvent(application.id, kind, eventText[application.id] || ""); setEventText({ ...eventText, [application.id]: "" }); toast.success("Registro fictício salvo nesta sessão."); } catch (failure) { toast.error(errorMessage(failure)); } }}>{label}</button>)}</div>
                      </div>}
                      {!isDemo && <p className="text-xs text-slate-300">Histórico completo e devolutivas ainda não estão disponíveis no piloto.</p>}
                      {next && next !== "hired" && next !== "retained" && (!isDemo || next !== "offer") && <button disabled={busy || (isDemo && next === "interview_done" && !application.interview)} className="ag-button ag-button-secondary w-full sm:w-auto" onClick={() => void advance(application.id, next)}>{next === "interview" ? "Aprovar para entrevista" : `Registrar: ${stages[next]}`}</button>}
                      {isDemo && isActiveSelection(stage) && <button type="button" disabled={busy} className="ag-button ag-button-secondary w-full sm:w-auto" onClick={() => { setClosureApplicationId(application.id); setFailure(""); }}>Encerrar candidatura</button>}
                    </div>
                  </details>}
                </article>
              );
            })}
          </div>
        </section>
      )}
      {tab === "relatorios" && <div className="flex flex-wrap gap-3 print:hidden"><button type="button" aria-pressed={reportView === "esg"} className="ag-button ag-button-secondary" onClick={() => setReportView("esg")}>Relatório ESG</button><button type="button" aria-pressed={reportView === "piloto"} className="ag-button ag-button-secondary" onClick={() => setReportView("piloto")}>Relatório do piloto</button></div>}
      {tab === "relatorios" && reportView === "piloto" && <CompanyReport jobs={ownJobs} applications={applications} events={demoEvents} isDemo={isDemo} unavailable={loading || !!error} />}
      {tab === "relatorios" && reportView === "esg" && (
        <section className="ag-report space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div><h3 className="text-xl font-bold">Relatório ESG: inclusão produtiva</h3><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">Indicadores sociais baseados nos registros da sua empresa. Não é uma certificação ou auditoria ESG.</p></div>
            <div className="flex flex-wrap gap-3 print:hidden">
              <button disabled={reportUnavailable} className="ag-button ag-button-secondary" onClick={() => window.print()}>Imprimir / salvar PDF</button>
              <button disabled={reportUnavailable} className="ag-button ag-button-secondary" onClick={exportReport}>Baixar CSV</button>
            </div>
          </div>
          <div className="glass-card grid gap-4 rounded-2xl p-5 sm:grid-cols-2 print:hidden">
            <label className="ag-field sm:col-span-2"><span>Vaga</span><select value={reportJobId} onChange={(event) => setReportJobId(event.target.value)}><option value="">Todas as vagas</option>{ownJobs.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
            <label className="ag-field"><span>De</span><input type="date" value={periodStart} onChange={(event) => setPeriodStart(event.target.value)} /></label>
            <label className="ag-field"><span>Até</span><input type="date" value={periodEnd} onChange={(event) => setPeriodEnd(event.target.value)} /></label>
            <p className="text-xs leading-6 text-slate-300 sm:col-span-2">Deixe as datas vazias para incluir todos os registros. Cada indicador usa a data da respectiva etapa.</p>
          </div>
          {periodInvalid && <p role="alert" className="ag-notice">A data inicial deve ser anterior ou igual à data final.</p>}
          {reportUnavailable ? <p className="ag-notice">{periodInvalid ? "Corrija o período para visualizar e exportar o relatório." : "Aguarde o carregamento dos registros ou atualize a conexão para visualizar o relatório."}</p> : <>
            <p className="text-sm leading-6 text-slate-300">Empresa: {user?.name} · Vaga: {reportJobs.find((item) => item.id === reportJobId)?.title || "Todas as vagas"} · Período: {periodLabel} · Emitido em {dateLabel(new Date().toISOString())} · <strong>{isDemo ? "DADOS SIMULADOS" : "Registros declarados do piloto"}</strong></p>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {reportCards.map((card) => <div key={card.label} className="glass-card rounded-2xl p-5"><div className="text-3xl font-bold text-[#FFD287]">{card.value}</div><div className="mt-3 text-sm text-slate-300">{card.label}</div></div>)}
            </div>
            <div className="glass-card rounded-2xl p-6 print:hidden"><h4 className="text-lg font-bold">Registros que compõem os indicadores</h4><p className="mt-2 text-sm text-slate-300">Os nomes dependem do compartilhamento autorizado; o PDF e o CSV permanecem agregados.</p><div className="mt-4 space-y-3">{reportCards.map((card, index) => {
              const records = index === 0 ? jobsInPeriod.map((item) => `${item.title} · ${dateLabel(item.created_at)}`) : reportApplications.filter((item) => index === 1 ? inPeriod(item.created_at) : index === 2 ? inPeriod(item.interview_at) : index === 3 ? inPeriod(item.offer_at) : index === 4 ? inPeriod(item.hired_at) : inPeriod(item.hired_at) && ["retained", "terminated"].includes(retentionMilestones(item).find((milestone) => milestone.days === (index === 5 ? 30 : 90))?.status || "")).map((item) => `${ownJobs.find((jobItem) => jobItem.id === item.job_id)?.title || "Vaga"} · ${candidates.find((candidate) => candidate.application_id === item.id)?.name || "Perfil não compartilhado"} · ${dateLabel(index === 1 ? item.created_at : index === 2 ? item.interview_at! : index === 3 ? item.offer_at! : item.hired_at!)}`);
              return <details key={card.label} className="rounded-xl border border-white/10 p-4"><summary className="cursor-pointer text-sm font-semibold text-[#FFD287]">{card.label} ({card.value})</summary>{records.length ? <ul className="mt-3 space-y-2 text-sm text-slate-300">{records.map((record, recordIndex) => <li key={recordIndex}>{record}</li>)}</ul> : <p className="mt-3 text-sm text-slate-300">Nenhum registro neste filtro.</p>}</details>;
            })}</div></div>
            <div className="grid gap-4 lg:grid-cols-2">
              <IndicatorChart title="Atividade no período" description="Cada etapa é contada pela data do registro. Uma candidatura pode aparecer em mais de uma etapa e pode ter sido enviada antes do período." data={periodStageChart} />
              <IndicatorChart title="Vagas publicadas por formato" description="Vagas criadas no período, abertas ou encerradas na data de emissão." data={periodFormatChart} />
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              {([30, 90] as const).map((days) => {
                const counts = days === 30 ? retention30 : retention90;
                const items = [
                  { label: "Ainda não atingiu o prazo", value: counts.notReached },
                  { label: "Aguardando confirmação", value: counts.awaiting },
                  { label: "Permanência confirmada", value: counts.retained },
                  { label: "Desligamento registrado", value: counts.terminated },
                  { label: "Sem data de admissão", value: counts.unavailable },
                ];
                return <section key={days} className="glass-card rounded-2xl p-6">
                  <h4 className="text-lg font-bold">Acompanhamento de {days} dias</h4>
                  <p className="mt-3 text-sm leading-7 text-slate-300">Situação das {counts.total} contratações registradas no período, calculada na data de emissão. Resultados registrados depois do período continuam vinculados a essas contratações.</p>
                  <dl className="mt-5 grid grid-cols-2 gap-2">{items.map((item) => <div key={item.label} className="rounded-xl bg-white/5 p-3"><dt className="text-xs leading-5 text-slate-300">{item.label}</dt><dd className="mt-1 text-2xl font-bold text-[#FFD287]">{item.value}</dd></div>)}</dl>
                  {days === 90 && <p className="mt-4 text-xs leading-6 text-slate-300">Um desligamento registrado antes dos 90 dias encerra o acompanhamento e permanece refletido neste marco.</p>}
                </section>;
              })}
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h4 className="mb-5 text-lg font-bold">Metodologia e limites</h4>
              <dl className="ag-summary">
                <dt>Fonte e período</dt><dd>{isDemo ? "Dados fictícios armazenados temporariamente nesta sessão." : "Vagas e candidaturas registradas na base do piloto para a empresa."} Cada etapa é contada pela data em que foi registrada, inclusive em candidaturas que avançaram ou foram retiradas.</dd>
                <dt>Vagas e candidaturas</dt><dd>Vagas pela data de publicação; candidaturas pela data de envio. São contagens de registros, não de pessoas únicas.</dd>
                <dt>Entrevistas, propostas e contratações</dt><dd>Etapas registradas pela empresa no período. Os números não são vínculos ou resultados auditados externamente e podem envolver candidaturas enviadas antes do período.</dd>
                <dt>Permanência</dt><dd>Marcos calculados em 30 e 90 dias corridos a partir da data de admissão. Antes do vencimento: prazo não atingido; no vencimento: aguardando confirmação. Permanência e desligamento são resultados declarados pelo RH. Um desligamento anterior aos 90 dias encerra o acompanhamento.</dd>
                <dt>Horas, renda e famílias</dt><dd>Não apuradas: os dados disponíveis não comprovam horas trabalhadas, pagamentos, renda gerada ou famílias impactadas.</dd>
                <dt>Capacitação e ESG</dt><dd>Conclusões de capacitação não estão disponíveis neste relatório. A contribuição pretendida aos ODS 5, 8 e 10 não equivale a certificação ESG.</dd>
              </dl>
            </div>
            <p className="ag-notice">O PDF e o CSV não incluem nomes, contatos ou dados de cuidado das candidatas. Indicadores sem registros são exibidos como zero; informações não coletadas aparecem como não apuradas.</p>
            <p className="text-xs text-slate-300 print:hidden">Para gerar o PDF, selecione “Salvar como PDF” na janela de impressão. O CSV contém apenas indicadores agregados.</p>
          </>}
        </section>
      )}
      <Dialog open={!!profileApplication} onOpenChange={(open) => { if (!open) setProfileApplicationId(null); }}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl border-white/20 bg-[#0D1F3C] text-white sm:max-w-lg">
          <DialogTitle>{profileShared ? profileCandidate.name : "Perfil não compartilhado"}</DialogTitle>
          <DialogDescription className="text-slate-300">
            {profileVacancy?.title || "Candidatura"} · inscrita em {profileApplication ? dateLabel(profileApplication.created_at) : ""}
          </DialogDescription>
          {profileShared ? (
            <div className="space-y-5">
              {isDemo && <p className="ag-notice">Perfil fictício de demonstração.</p>}
              <dl className="ag-summary">
                <dt>Nome</dt><dd>{profileCandidate.name}</dd>
                <dt>Cidade</dt><dd>{profileCandidate.city || "Não compartilhada"}</dd>
                <dt>Habilidades</dt><dd>{profileCandidate.skills.length ? profileCandidate.skills.join(", ") : "Nenhuma habilidade compartilhada"}</dd>
              </dl>
              <div className="rounded-xl border border-white/10 p-4">
                <h4 className="text-sm font-bold">Contato para esta candidatura</h4>
                {profileCandidate.email ? (
                  isDemo ? <button type="button" className="mt-3 text-sm text-[#FFD287] underline" onClick={() => toast.info("Contato simulado: nenhum e-mail será enviado.")}>Simular contato autorizado</button> : <a className="mt-3 inline-block text-sm text-[#FFD287] underline" href={`mailto:${encodeURIComponent(profileCandidate.email)}?subject=${encodeURIComponent(`Candidatura: ${profileVacancy?.title || "Aliança Girassol"}`)}`}>Abrir e-mail autorizado</a>
                ) : <p className="mt-2 text-sm text-slate-300">E-mail não autorizado ou não disponível.</p>}
              </div>
            </div>
          ) : <p className="text-sm leading-7 text-slate-300">A candidata não autorizou o compartilhamento do perfil profissional para esta candidatura.</p>}
          <div className="rounded-xl border border-white/10 p-4 text-sm leading-6 text-slate-300"><p><strong className="text-white">Etapa atual:</strong> {profileApplication ? stages[profileApplication.status] : "Sem dados"}</p><p><strong className="text-white">Disponibilidade:</strong> {profileShared && profileCandidate.windows?.length ? profileCandidate.windows.join(", ") : "não disponível nos dados compartilhados desta candidatura."}</p><h4 className="mt-4 font-bold text-white">Histórico</h4>{isDemo ? (demoEvents.filter((event) => event.application_id === profileApplicationId).length ? <ul className="mt-2 space-y-2">{demoEvents.filter((event) => event.application_id === profileApplicationId).map((event) => <li key={event.id}>{eventLabels[event.kind]}: {event.detail}<br />{dateLabel(event.created_at)} · {event.actor}</li>)}</ul> : <p className="mt-2">Nenhum evento registrado.</p>) : <p className="mt-2">Histórico completo ainda não disponível no piloto.</p>}</div>
          <p className="text-xs leading-6 text-slate-400">Somente informações profissionais autorizadas são exibidas. Rotina de cuidado e informações sobre crianças não são compartilhadas.</p>
          <button type="button" className="ag-button ag-button-secondary w-full" onClick={() => setProfileApplicationId(null)}>Voltar às candidaturas</button>
          {profileApplication && <button type="button" className="ag-button ag-button-primary w-full" onClick={() => { setSelectedJobId(profileApplication.job_id); setSelectedApplicationId(profileApplication.id); setOnlyWaiting(false); setProfileApplicationId(null); setTab("selecao"); }}>Ir para Seleção</button>}
        </DialogContent>
      </Dialog>
      <Dialog open={!!closureApplication} onOpenChange={(open) => { if (!busy && !open) setClosureApplicationId(null); }}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl border-white/20 bg-[#0D1F3C] text-white sm:max-w-lg">
          <DialogTitle>Encerrar candidatura</DialogTitle>
          <DialogDescription className="text-slate-300">Confira a candidata e a vaga antes de encerrar este processo fictício.</DialogDescription>
          <dl className="ag-summary"><dt>Candidata</dt><dd>{closureCandidate?.name || "Perfil não compartilhado"}</dd><dt>Vaga</dt><dd>{closureVacancy?.title || "Vaga indisponível"}</dd><dt>Etapa atual</dt><dd>{closureApplication ? stages[closureApplication.status] : ""}</dd></dl>
          <p className="ag-notice">A candidata verá “Processo encerrado” e a data do encerramento. Esta ação é diferente da retirada feita pela própria candidata. Entrevistas, propostas e histórico serão preservados.</p>
          {failure && <p role="alert" className="ag-notice">{failure}</p>}
          <div className="flex flex-wrap gap-3"><button type="button" className="ag-button ag-button-secondary" disabled={busy} onClick={() => setClosureApplicationId(null)}>Voltar</button><button type="button" className="ag-button ag-button-primary" disabled={busy} onClick={() => void closeSelection()}>{busy ? "Encerrando…" : "Confirmar encerramento"}</button></div>
        </DialogContent>
      </Dialog>
      <Dialog open={!!hiringApplication} onOpenChange={(open) => { if (!busy && !open) { setHiringApplicationId(null); setHiringReview(false); } }}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl border-white/20 bg-[#0D1F3C] text-white sm:max-w-lg">
          <DialogTitle>{hiringReview ? "Revisar contratação" : "Confirmar contratação"}</DialogTitle>
          <DialogDescription className="text-slate-300">Registro fictício vinculado à proposta já enviada nesta demonstração.</DialogDescription>
          {hiringReview ? (
            <div className="space-y-5">
              <dl className="ag-summary"><dt>Candidata</dt><dd>{hiringCandidate?.name || "Perfil não compartilhado"}</dd><dt>Vaga</dt><dd>{hiringVacancy?.title || "Vaga indisponível"}</dd><dt>Data de admissão</dt><dd>{calendarDateLabel(admissionDate)}</dd><dt>Remuneração da proposta</dt><dd>{hiringApplication?.proposal?.salary_label || "Sem dados"}</dd><dt>Jornada e modalidade</dt><dd>{hiringApplication?.proposal ? `${hiringApplication.proposal.weekly_hours}h/semana · ${hiringApplication.proposal.format}` : "Sem dados"}</dd></dl>
              <p className="ag-notice">Após confirmar, a situação será “Contratada”. Os marcos de 30 e 90 dias serão calculados a partir da data de admissão.</p>
              {failure && <p role="alert" className="ag-notice">{failure}</p>}
              <div className="flex flex-wrap gap-3"><button type="button" className="ag-button ag-button-secondary" disabled={busy} onClick={() => setHiringReview(false)}>Voltar e editar</button><button type="button" className="ag-button ag-button-primary" disabled={busy} onClick={() => void confirmHiring()}>{busy ? "Confirmando…" : "Confirmar contratação"}</button></div>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={(event) => { event.preventDefault(); setFailure(""); setHiringReview(true); }}>
              <dl className="ag-summary"><dt>Candidata</dt><dd>{hiringCandidate?.name || "Perfil não compartilhado"}</dd><dt>Vaga</dt><dd>{hiringVacancy?.title || "Vaga indisponível"}</dd></dl>
              <Field label="Data de admissão" required type="date" value={admissionDate} onChange={(event) => setAdmissionDate(event.target.value)} />
              {failure && <p role="alert" className="ag-notice">{failure}</p>}
              <div className="flex flex-wrap gap-3"><button type="button" className="ag-button ag-button-secondary" onClick={() => setHiringApplicationId(null)}>Cancelar</button><button type="submit" className="ag-button ag-button-primary">Revisar contratação</button></div>
            </form>
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={!!retentionApplication && !!retentionTarget} onOpenChange={(open) => { if (!busy && !open) setRetentionTarget(null); }}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl border-white/20 bg-[#0D1F3C] text-white sm:max-w-lg">
          <DialogTitle>Registrar acompanhamento de {retentionTarget?.days} dias</DialogTitle>
          <DialogDescription className="text-slate-300">Resultado fictício da contratação. O histórico e os indicadores serão atualizados nesta sessão.</DialogDescription>
          <form className="space-y-5" onSubmit={saveRetention}>
            <dl className="ag-summary"><dt>Candidata</dt><dd>{retentionCandidate?.name || "Perfil não compartilhado"}</dd><dt>Vaga</dt><dd>{retentionVacancy?.title || "Vaga indisponível"}</dd><dt>{retentionMilestone?.status === "not_reached" ? "Marco previsto" : "Marco atingido"}</dt><dd>{retentionMilestone?.dueDate ? calendarDateLabel(retentionMilestone.dueDate) : "Sem dados"}</dd></dl>
            <SelectField label="Resultado" required options={retentionMilestone?.status === "not_reached" ? ["Desligamento"] : ["Permanência confirmada", "Desligamento"]} value={retentionOutcome === "retained" ? "Permanência confirmada" : "Desligamento"} onChange={(event) => setRetentionOutcome(event.target.value === "Desligamento" ? "terminated" : "retained")} />
            <Field label={retentionOutcome === "retained" ? "Data da confirmação de permanência" : "Data do desligamento"} required type="date" min={retentionApplication?.admission_date || undefined} max={new Date().toISOString().slice(0, 10)} value={retentionDate} onChange={(event) => setRetentionDate(event.target.value)} />
            <p className="text-xs leading-6 text-slate-300">{retentionOutcome === "retained" ? "Use uma data no marco correspondente ou posterior a ele." : "Um desligamento antes dos 90 dias encerra o acompanhamento e aparece também no marco de 90 dias."}</p>
            {failure && <p role="alert" className="ag-notice">{failure}</p>}
            <div className="flex flex-wrap gap-3"><button type="button" className="ag-button ag-button-secondary" disabled={busy} onClick={() => setRetentionTarget(null)}>Cancelar</button><button type="submit" className="ag-button ag-button-primary" disabled={busy}>{busy ? "Salvando…" : "Registrar resultado"}</button></div>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={!!proposalApplication} onOpenChange={(open) => { if (!busy && !open) { setProposalApplicationId(null); setProposalReview(false); } }}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl border-white/20 bg-[#0D1F3C] text-white sm:max-w-lg">
          <DialogTitle>{proposalReview ? "Revisar proposta" : "Escrever proposta"}</DialogTitle>
          <DialogDescription className="text-slate-300">Proposta fictícia da demonstração. Nenhuma mensagem será enviada para fora da plataforma.</DialogDescription>
          {failure && <p role="alert" className="ag-notice">{failure}</p>}
          {proposalReview ? (
            <div className="space-y-5">
              <dl className="ag-summary"><dt>Função oferecida</dt><dd>{proposal.job_title}</dd><dt>Remuneração</dt><dd>{proposal.salary_label}</dd><dt>Jornada</dt><dd>{proposal.weekly_hours}h/semana</dd><dt>Modalidade</dt><dd>{proposal.format}</dd></dl>
              <div className="rounded-xl bg-white/5 p-4"><h4 className="font-bold">Mensagem da empresa</h4><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-300">{proposal.message}</p></div>
              <p className="ag-notice">Ao confirmar, a proposta ficará disponível para a candidata nesta demonstração. A contratação exigirá uma confirmação posterior do RH.</p>
              <div className="flex flex-wrap gap-3"><button type="button" className="ag-button ag-button-secondary" disabled={busy} onClick={() => setProposalReview(false)}>Voltar e editar</button><button type="button" className="ag-button ag-button-primary" disabled={busy} onClick={() => void sendProposal()}>{busy ? "Registrando…" : "Confirmar envio"}</button></div>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={(event) => { event.preventDefault(); setFailure(""); if (proposal.message.trim().length < 20) { setFailure("Escreva uma mensagem com pelo menos 20 caracteres."); return; } setProposalReview(true); }}>
              <dl className="ag-summary"><dt>Função oferecida</dt><dd>{proposal.job_title}</dd><dt>Remuneração</dt><dd>{proposal.salary_label}</dd><dt>Jornada</dt><dd>{proposal.weekly_hours}h/semana</dd><dt>Modalidade</dt><dd>{proposal.format}</dd></dl>
              <p className="text-xs text-slate-300">Dados preenchidos automaticamente a partir da vaga.</p>
              <label className="ag-field"><span>Mensagem da empresa *</span><textarea required minLength={20} maxLength={2000} rows={6} value={proposal.message} onChange={(event) => setProposal({ ...proposal, message: event.target.value })} /></label>
              <div className="flex flex-wrap gap-3"><button type="button" className="ag-button ag-button-secondary" onClick={() => setProposalApplicationId(null)}>Cancelar</button><button type="submit" className="ag-button ag-button-primary">Revisar proposta</button></div>
            </form>
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={!!interviewApplication} onOpenChange={(open) => { if (!busy && !open) setInterviewApplicationId(null); }}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl border-white/20 bg-[#0D1F3C] text-white sm:max-w-lg">
          <DialogTitle>{interviewApplication?.interview ? "Reagendar entrevista" : "Agendar entrevista"}</DialogTitle>
          <DialogDescription className="text-slate-300">
            {profileVacancy?.title || ownJobs.find((item) => item.id === interviewApplication?.job_id)?.title} · dados fictícios desta demonstração.
          </DialogDescription>
          <form className="space-y-5" onSubmit={saveInterview}>
            {failure && <p role="alert" className="ag-notice">{failure}</p>}
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Data" required type="date" value={interview.date} onChange={(event) => setInterview({ ...interview, date: event.target.value })} />
              <Field label="Horário" required type="time" value={interview.time} onChange={(event) => setInterview({ ...interview, time: event.target.value })} />
            </div>
            <label className="ag-field"><span>Fuso horário *</span><select required value={interview.timezone} onChange={(event) => setInterview({ ...interview, timezone: event.target.value })}>{interviewTimezones.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
            <SelectField label="Modalidade" required options={["Online", "Presencial"]} value={interview.modality} onChange={(event) => setInterview({ ...interview, modality: event.target.value as InterviewSchedule["modality"], location: "" })} />
            {interview.modality === "Online" ? <Field label="Link da entrevista" required type="url" maxLength={500} value={interview.location} onChange={(event) => setInterview({ ...interview, location: event.target.value })} placeholder="https://meet.example.test/entrevista" /> : <label className="ag-field"><span>Endereço da entrevista *</span><textarea required minLength={8} maxLength={300} rows={3} value={interview.location} onChange={(event) => setInterview({ ...interview, location: event.target.value })} placeholder="Rua, número, bairro, cidade e UF" /></label>}
            {interviewApplication?.interview && <div className="rounded-xl bg-white/5 p-4 text-sm leading-6 text-slate-300"><strong className="text-white">Horário atual:</strong><br />{interviewSummary(interviewApplication.interview)}</div>}
            <p className="text-xs leading-6 text-slate-300">A demonstração salva somente nesta aba. Nenhum convite ou notificação é enviado.</p>
            <div className="flex flex-wrap gap-3">
              <button type="button" className="ag-button ag-button-secondary" disabled={busy} onClick={() => setInterviewApplicationId(null)}>Cancelar</button>
              <button type="submit" className="ag-button ag-button-primary" disabled={busy}>{busy ? "Salvando…" : interviewApplication?.interview ? "Salvar novo horário" : "Agendar entrevista"}</button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog
        open={modal}
        onOpenChange={(open) => {
          if (!busy) setModal(open);
        }}
      >
        <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl border-white/20 bg-[#0D1F3C] text-white sm:max-w-2xl">
          <DialogTitle>{editingJobId ? "Editar vaga" : "Nova vaga"}</DialogTitle>
          <DialogDescription className="text-slate-300">
            {isDemo ? "Na demonstração, rascunhos ficam nesta aba. Nenhuma vaga é publicada no piloto." : "A vaga será vinculada à sua empresa e ficará visível para candidatas após a publicação."} Campos com * são obrigatórios para publicar.
          </DialogDescription>
          <form onSubmit={saveJob} className="space-y-5">
            {failure && (
              <p role="alert" className="ag-notice">
                {failure}
              </p>
            )}
            <Field
              label="Título"
              required
              minLength={3}
              maxLength={120}
              value={job.title}
              onChange={(event) =>
                setJob({ ...job, title: event.target.value })
              }
            />
            <SelectField
              label="Área"
              required
              options={[
                "Administrativo",
                "Atendimento",
                "Dados",
                "Marketing",
                "Educação",
                "Comunicação",
                "Gestão",
                "Tecnologia",
                "Outros",
              ]}
              value={job.area}
              onChange={(event) => setJob({ ...job, area: event.target.value })}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectField
                label="Modalidade de trabalho"
                required
                options={formatOptions}
                value={job.format}
                onChange={(event) =>
                  setJob({ ...job, format: event.target.value })
                }
              />
              <SelectField
                label="Tipo de contrato"
                required
                options={contractOptions}
                value={job.contract}
                onChange={(event) =>
                  setJob({ ...job, contract: event.target.value })
                }
              />
            </div>
            {job.format !== "Remoto" ? (
              <SelectField
                label="Cidade"
                required
                options={cities.filter((city) => city !== "Outra cidade")}
                value={job.city}
                onChange={(event) =>
                  setJob({ ...job, city: event.target.value })
                }
              />
            ) : (
              <p className="text-sm text-slate-300">
                Localização: qualquer cidade. Trabalho remoto não significa, por
                si só, horário flexível.
              </p>
            )}
            <p className="text-xs leading-6 text-slate-300">
              Informe abaixo os dias, compromissos fixos e possibilidades de
              combinação, inclusive para vagas remotas.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Field
                  label={isDemo ? "Remuneração mensal (R$)" : "Remuneração mensal (R$; opcional)"}
                  required={isDemo}
                  type="number"
                  min={1}
                  max={100000}
                  value={job.salary || ""}
                  onChange={(event) =>
                    setJob({ ...job, salary: Number(event.target.value) })
                  }
                />
                {!isDemo && <p className="mt-2 text-xs text-slate-300">Deixe em branco para exibir “A combinar”.</p>}
              </div>
              <Field
                label="Horas por semana"
                required
                type="number"
                min={1}
                max={44}
                value={job.weekly_hours}
                onChange={(event) =>
                  setJob({ ...job, weekly_hours: Number(event.target.value) })
                }
              />
            </div>
            {isDemo && <div className="grid gap-4 sm:grid-cols-2"><Field label="Remuneração máxima mensal (R$)" required type="number" min={1} max={100000} value={job.salary_max || ""} onChange={(event) => setJob({ ...job, salary_max: Number(event.target.value) })} /><Field label="Unidade ou equipe (opcional)" maxLength={120} value={job.unit || ""} onChange={(event) => setJob({ ...job, unit: event.target.value })} /><label className="ag-field sm:col-span-2"><span>Horários fixos ou presença exigida *</span><textarea required maxLength={1000} rows={2} value={job.fixed_presence || ""} onChange={(event) => setJob({ ...job, fixed_presence: event.target.value })} placeholder="Ex.: reunião às terças; ou informe que não há exigência fixa" /></label></div>}
            <Tags
              label="Habilidades *"
              options={skillOptions}
              values={job.skills}
              onChange={(value) => setJob({ ...job, skills: value })}
            />
            <Tags
              label="Janelas de trabalho requeridas *"
              options={windowOptions}
              values={job.windows}
              onChange={(value) => setJob({ ...job, windows: value })}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Dias de trabalho"
                required
                minLength={2}
                maxLength={500}
                value={job.work_days || ""}
                onChange={(event) => setJob({ ...job, work_days: event.target.value })}
                placeholder="Ex.: segunda a sexta; ou dias por entrega"
              />
              <Field
                label="Horários e compromissos fixos"
                required
                minLength={2}
                maxLength={1000}
                value={job.schedule_details || ""}
                onChange={(event) => setJob({ ...job, schedule_details: event.target.value })}
                placeholder="Ex.: 9h às 13h; reunião às terças, 10h"
              />
            </div>
            <label className="ag-field">
              <span>Requisitos profissionais *</span>
              <textarea
                required
                minLength={3}
                maxLength={2000}
                rows={3}
                value={job.requirements || ""}
                onChange={(event) => setJob({ ...job, requirements: event.target.value })}
                placeholder="Informe formação, experiência ou conhecimentos necessários, sem critérios discriminatórios."
              />
            </label>
            <label className="ag-field">
              <span>Flexibilidade, pausas e imprevistos *</span>
              <textarea
                required
                minLength={10}
                maxLength={2000}
                rows={3}
                value={job.flexibility}
                onChange={(event) =>
                  setJob({ ...job, flexibility: event.target.value })
                }
                placeholder="Explique como funcionam pausas, reagendamentos e entregas."
              />
            </label>
            <Field
              label="Prazo de retorno (dias corridos)"
              required
              type="number"
              min={1}
              max={60}
              value={job.response_days}
              onChange={(event) =>
                setJob({ ...job, response_days: Number(event.target.value) })
              }
            />
            <label className="ag-field">
              <span>Atividades e descrição da vaga *</span>
              <textarea
                required
                minLength={20}
                maxLength={5000}
                rows={3}
                value={job.description}
                onChange={(event) =>
                  setJob({ ...job, description: event.target.value })
                }
              />
            </label>
            {isDemo && !editingJobId && <button type="button" className="ag-button ag-button-secondary w-full" onClick={() => { try { saveDemoDraft(job, editingDraftId || undefined); setModal(false); setTab("vagas"); setOnlyDrafts(true); toast.success("Rascunho fictício salvo nesta sessão."); } catch (failure) { setFailure(errorMessage(failure)); } }}>Salvar rascunho incompleto</button>}
            <button
              disabled={busy}
              type="submit"
              className="ag-button ag-button-primary w-full"
            >
              {busy
                ? "Salvando…"
                : editingJobId
                  ? "Salvar alterações"
                  : isDemo
                    ? "Criar vaga de demonstração"
                    : "Publicar vaga"}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
