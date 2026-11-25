import { useState, type FormEvent } from "react";
import {
  BarChart3,
  Briefcase,
  LayoutDashboard,
  Plus,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import AppShell from "@/components/AppShell";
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
  dateLabel,
  formatOptions,
  money,
  nextStage,
  skillOptions,
  stages,
  windowOptions,
  type NewJob,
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
  response_days: 7,
};
const tabs = [
  { id: "overview", label: "Visão geral", Icon: LayoutDashboard },
  { id: "vagas", label: "Minhas vagas", Icon: Briefcase },
  { id: "candidatas", label: "Candidatas", Icon: Users },
  { id: "esg", label: "Relatório ESG", Icon: BarChart3 },
];
export default function DashboardEmpresa() {
  const { user, isDemo } = useAuth();
  const {
    jobs,
    applications: allApplications,
    candidates,
    loading,
    error,
    createJob,
    closeJob,
    updateApplication,
    refresh,
  } = usePilot();
  const [tab, setTab] = useState("overview");
  const [modal, setModal] = useState(false);
  const [job, setJob] = useState<NewJob>(initialJob);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState("");
  const [periodStart, setPeriodStart] = useState("");
  const [periodEnd, setPeriodEnd] = useState("");
  const ownJobs = jobs.filter((item) => item.user_id === user?.id);
  const ownJobIds = new Set(ownJobs.map((item) => item.id));
  const applications = allApplications.filter((item) => ownJobIds.has(item.job_id));
  const periodInvalid = !!periodStart && !!periodEnd && periodStart > periodEnd;
  const inPeriod = (value: string | null) => {
    if (!value || periodInvalid) return false;
    const timestamp = new Date(value).getTime();
    return Number.isFinite(timestamp) &&
      (!periodStart || timestamp >= new Date(`${periodStart}T00:00:00`).getTime()) &&
      (!periodEnd || timestamp <= new Date(`${periodEnd}T23:59:59.999`).getTime());
  };
  const jobsInPeriod = ownJobs.filter((item) => inPeriod(item.created_at));
  const hiredCohort = applications.filter((item) => inPeriod(item.hired_at));
  const eligible = hiredCohort.filter((item) => item.hired_at && Date.now() - Date.parse(item.hired_at) >= 30 * 86400000);
  const retained = eligible.filter((item) => item.retained_at);
  const reportMetrics = {
    jobs: jobsInPeriod.length,
    applications: applications.filter((item) => inPeriod(item.created_at)).length,
    interviews: applications.filter((item) => inPeriod(item.interview_at)).length,
    offers: applications.filter((item) => inPeriod(item.offer_at)).length,
    hires: hiredCohort.length,
    eligible: eligible.length,
    retained: retained.length,
  };
  const hires = applications.filter((item) => item.hired_at).length;
  const openJobs = ownJobs.filter((item) => item.status === "open").length;
  const cards = [
    { label: "Vagas abertas", value: openJobs },
    { label: "Candidaturas", value: applications.length },
    { label: "Entrevistas registradas", value: applications.filter((item) => item.interview_at).length },
    { label: "Contratações registradas", value: hires },
  ];
  const reportCards = [
    { label: "Vagas publicadas", value: reportMetrics.jobs },
    { label: "Candidaturas recebidas", value: reportMetrics.applications },
    { label: "Entrevistas registradas", value: reportMetrics.interviews },
    { label: "Propostas registradas", value: reportMetrics.offers },
    { label: "Contratações registradas", value: reportMetrics.hires },
    { label: "Permanências confirmadas", value: reportMetrics.retained },
  ];
  const reportUnavailable = loading || !!error || periodInvalid;
  const periodLabel = `${periodStart ? new Date(`${periodStart}T00:00:00`).toLocaleDateString("pt-BR") : "início dos registros"} a ${periodEnd ? new Date(`${periodEnd}T00:00:00`).toLocaleDateString("pt-BR") : "data de emissão"}`;
  const exportReport = () => {
    if (reportUnavailable) return;
    const rows = [
      ["Relatório de indicadores sociais — Aliança Girassol", isDemo ? "Dados simulados" : "Registros declarados do piloto"],
      ["Empresa", user?.name || ""],
      ["Período", periodLabel],
      ["Emitido em", dateLabel(new Date().toISOString())],
      ...reportCards.map((card) => [card.label, String(card.value)]),
      ...formatOptions.map((format) => [`Vagas publicadas — ${format}`, String(jobsInPeriod.filter((item) => item.format === format).length)]),
      ["Contratações elegíveis para verificação após 30 dias", String(reportMetrics.eligible)],
      ["Permanências sem confirmação", String(reportMetrics.eligible - reportMetrics.retained)],
      ["Fonte e limitações", "Registros da empresa; etapas declaradas, não auditadas. Não constitui certificação ESG. Permanência avaliada na data de emissão para contratações do período."],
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
    setBusy(true);
    try {
      await createJob(job);
      setModal(false);
      setJob(initialJob);
      setTab("vagas");
      toast.success(
        isDemo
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
  const metricsView = (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className="glass-card rounded-2xl p-5">
          <div className="text-3xl font-bold text-[#FFD287]">{loading || error ? "—" : card.value}</div>
          <div className="mt-3 text-sm text-slate-300">{card.label}</div>
        </div>
      ))}
    </div>
  );
  return (
    <AppShell title="Painel empresarial" role="empresa">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="text-2xl font-bold">Bem-vinda, {user?.name}.</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
            Indicadores de impacto social, diversidade e inclusão produtiva (ODS
            5, 8 e 10). Dados registrados, sem pontuação de diversidade
            artificial.
          </p>
        </div>
        <button
          className="ag-button ag-button-primary"
          onClick={() => {
            setFailure("");
            setModal(true);
          }}
        >
          <Plus size={18} />
          Nova vaga
        </button>
      </div>
      <nav
        aria-label="Seções do painel empresarial"
        className="flex flex-wrap gap-2 print:hidden"
      >
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${tab === id ? "border-[#FFB020] bg-[#FFB020]/15 text-[#FFD287]" : "border-white/20 text-slate-300"}`}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </nav>
      {tab === "overview" && (
        <div className="space-y-6">
          {metricsView}
          <div className="glass-card space-y-4 rounded-2xl p-6">
            <h3 className="text-lg font-bold">Resumo da empresa</h3>
            <p className="text-slate-300">
              {loading || error ? "Os registros estão indisponíveis no momento." : `${openJobs} ${openJobs === 1 ? "vaga aberta" : "vagas abertas"} · ${applications.length} ${applications.length === 1 ? "candidatura" : "candidaturas"} · ${hires} ${hires === 1 ? "contratação registrada" : "contratações registradas"}.`}
            </p>
            <p className="text-sm leading-7 text-slate-300">
              Metas propostas: 20–50 mães e 5–10 PMEs. São metas, não resultados
              alcançados.{" "}
              {isDemo &&
                "Todas as métricas acima refletem apenas ações simuladas nesta sessão."}
            </p>
            <button
              onClick={() => void refresh()}
              className="text-sm text-[#FFD287] underline"
            >
              Atualizar registros
            </button>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <section className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold">Etapas atuais das candidaturas</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">Quantidade em cada etapa agora, incluindo candidaturas retiradas.</p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {(Object.entries(stages) as [Stage, string][]).map(([stage, label]) => <div key={stage} className="rounded-xl bg-white/5 p-3"><p className="text-xl font-bold text-[#FFD287]">{loading || error ? "—" : applications.filter((item) => item.status === stage).length}</p><p className="mt-1 text-xs text-slate-300">{label}</p></div>)}
              </div>
              <button onClick={() => setTab("candidatas")} className="mt-5 text-sm font-semibold text-[#FFD287] underline">Ver candidaturas</button>
            </section>
            <section className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold">Oportunidades e impacto</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">Acompanhe suas vagas por formato e gere um relatório de indicadores sociais com período e metodologia.</p>
              <div className="mt-4 space-y-2 text-sm text-slate-300">{formatOptions.map((format) => <p key={format}>{format}: <strong className="text-white">{loading || error ? "—" : ownJobs.filter((item) => item.status === "open" && item.format === format).length}</strong> vagas abertas</p>)}</div>
              <button onClick={() => setTab("esg")} className="mt-5 text-sm font-semibold text-[#FFD287] underline">Abrir relatório ESG</button>
            </section>
          </div>
        </div>
      )}
      {tab === "vagas" && (
        <section className="space-y-4">
          <h3 className="text-xl font-bold">Minhas vagas ({ownJobs.length})</h3>
          {!ownJobs.length && (
            <p className="ag-notice">
              Sua empresa ainda não publicou vagas. Cadastre condições claras de
              flexibilidade para começar.
            </p>
          )}
          {ownJobs.map((item) => (
            <article
              className="glass-card space-y-4 rounded-2xl p-6"
              key={item.id}
            >
              <div className="flex flex-wrap justify-between gap-4">
                <h4 className="font-bold">{item.title}</h4>
                <span
                  className={
                    item.status === "open" ? "text-green-300" : "text-slate-300"
                  }
                >
                  {item.status === "open" ? "Aberta" : "Encerrada"}
                </span>
              </div>
              <p className="text-sm text-slate-300">
                {item.format} · {item.city} · {item.contract} ·{" "}
                {item.weekly_hours}h/semana · {money(item.salary)}/mês
              </p>
              <p className="text-sm leading-7 text-slate-300">
                {item.description}
              </p>
              <p className="text-xs text-slate-300">
                {
                  applications.filter(
                    (application) => application.job_id === item.id,
                  ).length
                }{" "}
                candidaturas · Janelas: {item.windows.join(", ")} · Resposta em
                até {item.response_days} dias.
              </p>
              <p className="text-sm text-slate-300">
                Flexibilidade: {item.flexibility}
              </p>
              {item.status === "open" && (
                <button
                  className="ag-button ag-button-secondary"
                  onClick={() => {
                    if (
                      window.confirm(
                        "Encerrar a vaga? As candidaturas existentes serão preservadas.",
                      )
                    )
                      void closeJob(item.id).catch((error) =>
                        toast.error(errorMessage(error)),
                      );
                  }}
                >
                  Encerrar vaga
                </button>
              )}
            </article>
          ))}
        </section>
      )}
      {tab === "candidatas" && (
        <section className="space-y-5">
          <h3 className="text-xl font-bold">Etapas da seleção</h3>
          <p className="ag-notice">
            Somente perfil profissional autorizado. A empresa nunca recebe
            diagnóstico, disponibilidade detalhada ou rotina de cuidado. Contato
            depende da autorização por candidatura.
          </p>
          {!applications.length && (
            <p className="text-sm text-slate-300">
              Nenhuma candidatura ainda. Na demonstração, troque para o perfil
              de mãe e simule uma candidatura.
            </p>
          )}
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {(Object.entries(stages) as [Stage, string][]).map(
              ([stage, label]) => (
                <section
                  key={stage}
                  className="rounded-2xl border border-white/15 bg-white/3 p-4"
                >
                  <h4 className="mb-4 text-sm font-bold text-[#FFD287]">
                    {label} (
                    {
                      applications.filter(
                        (application) => application.status === stage,
                      ).length
                    }
                    )
                  </h4>
                  <div className="space-y-4">
                    {applications
                      .filter((application) => application.status === stage)
                      .map((application) => {
                        const candidate = candidates.find(
                          (item) => item.application_id === application.id,
                        );
                        const vacancy = ownJobs.find(
                          (item) => item.id === application.job_id,
                        );
                        const next = nextStage[stage];
                        const retentionEligible =
                          !next ||
                          next !== "retained" ||
                          (!!application.hired_at &&
                            Date.now() - Date.parse(application.hired_at) >=
                              30 * 86400000);
                        return (
                          <article
                            key={application.id}
                            className="space-y-3 rounded-xl bg-[#15273F] p-4"
                          >
                            <h5 className="font-bold">
                              {candidate?.name || "Perfil não compartilhado"}
                            </h5>
                            <p className="text-xs text-slate-300">
                              {vacancy?.title || "Vaga"}
                            </p>
                            <p className="text-xs text-slate-300">
                              {candidate?.city}
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {candidate?.skills?.map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-md bg-white/10 px-2 py-1 text-xs"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                            <p className="text-xs leading-6 text-slate-300">
                              Recebida: {dateLabel(application.created_at)}
                              <br />
                              Etapa atual: {dateLabel(application.updated_at)}
                            </p>
                            {candidate?.email ? (
                              isDemo ? (
                                <button
                                  className="text-xs text-[#FFD287] underline"
                                  onClick={() =>
                                    toast.info(
                                      "Contato simulado: nenhum e-mail será enviado.",
                                    )
                                  }
                                >
                                  Simular contato autorizado
                                </button>
                              ) : (
                                <a
                                  className="text-xs text-[#FFD287] underline"
                                  href={`mailto:${encodeURIComponent(candidate.email)}?subject=${encodeURIComponent(`Candidatura: ${vacancy?.title || "Aliança Girassol"}`)}`}
                                >
                                  Abrir e-mail autorizado
                                </a>
                              )
                            ) : (
                              <p className="text-xs text-slate-300">
                                Contato não autorizado ou perfil indisponível.
                              </p>
                            )}
                            {next && (
                              <button
                                disabled={busy || !retentionEligible}
                                className="ag-button ag-button-secondary w-full !px-2 !text-xs"
                                onClick={() =>
                                  void advance(application.id, next)
                                }
                              >
                                Registrar: {stages[next]}
                              </button>
                            )}
                            {!retentionEligible && (
                              <p className="text-xs text-slate-300">
                                Retenção disponível após 30 dias da contratação.
                              </p>
                            )}
                          </article>
                        );
                      })}
                  </div>
                </section>
              ),
            )}
          </div>
        </section>
      )}
      {tab === "esg" && (
        <section className="ag-report space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div><h3 className="text-xl font-bold">Relatório ESG: inclusão produtiva</h3><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">Indicadores sociais baseados nos registros da sua empresa. Não é uma certificação ou auditoria ESG.</p></div>
            <div className="flex flex-wrap gap-3 print:hidden">
              <button disabled={reportUnavailable} className="ag-button ag-button-secondary" onClick={() => window.print()}>Imprimir / salvar PDF</button>
              <button disabled={reportUnavailable} className="ag-button ag-button-secondary" onClick={exportReport}>Baixar CSV</button>
            </div>
          </div>
          <div className="glass-card grid gap-4 rounded-2xl p-5 sm:grid-cols-2 print:hidden">
            <label className="ag-field"><span>De</span><input type="date" value={periodStart} onChange={(event) => setPeriodStart(event.target.value)} /></label>
            <label className="ag-field"><span>Até</span><input type="date" value={periodEnd} onChange={(event) => setPeriodEnd(event.target.value)} /></label>
            <p className="text-xs leading-6 text-slate-300 sm:col-span-2">Deixe as datas vazias para incluir todos os registros. Cada indicador usa a data da respectiva etapa.</p>
          </div>
          {periodInvalid && <p role="alert" className="ag-notice">A data inicial deve ser anterior ou igual à data final.</p>}
          {reportUnavailable ? <p className="ag-notice">{periodInvalid ? "Corrija o período para visualizar e exportar o relatório." : "Aguarde o carregamento dos registros ou atualize a conexão para visualizar o relatório."}</p> : <>
            <p className="text-sm leading-6 text-slate-300">Empresa: {user?.name} · Período: {periodLabel} · Emitido em {dateLabel(new Date().toISOString())} · <strong>{isDemo ? "DADOS SIMULADOS" : "Registros declarados do piloto"}</strong></p>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {reportCards.map((card) => <div key={card.label} className="glass-card rounded-2xl p-5"><div className="text-3xl font-bold text-[#FFD287]">{card.value}</div><div className="mt-3 text-sm text-slate-300">{card.label}</div></div>)}
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h4 className="text-lg font-bold">Vagas publicadas por formato</h4>
              <p className="mt-2 text-sm leading-6 text-slate-300">Vagas criadas no período, estejam abertas ou encerradas na data de emissão.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">{formatOptions.map((format) => <div key={format} className="rounded-xl bg-white/5 p-4"><p className="text-2xl font-bold text-[#FFD287]">{jobsInPeriod.filter((item) => item.format === format).length}</p><p className="mt-1 text-sm text-slate-300">{format}</p></div>)}</div>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h4 className="text-lg font-bold">Acompanhamento após 30 dias</h4>
              <p className="mt-3 text-sm leading-7 text-slate-300">Entre as contratações registradas no período, {reportMetrics.eligible} completaram pelo menos 30 dias até a emissão. Destas, {reportMetrics.retained} têm permanência confirmada e {reportMetrics.eligible - reportMetrics.retained} ainda não têm confirmação. A ausência de confirmação não significa desligamento.</p>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h4 className="mb-5 text-lg font-bold">Metodologia e limites</h4>
              <dl className="ag-summary">
                <dt>Fonte e período</dt><dd>{isDemo ? "Dados fictícios armazenados temporariamente nesta sessão." : "Vagas e candidaturas registradas na base do piloto para a empresa."} Cada etapa é contada pela data em que foi registrada, inclusive em candidaturas que avançaram ou foram retiradas.</dd>
                <dt>Vagas e candidaturas</dt><dd>Vagas pela data de publicação; candidaturas pela data de envio. São contagens de registros, não de pessoas únicas.</dd>
                <dt>Entrevistas, propostas e contratações</dt><dd>Etapas registradas pela empresa no período. Os números não são vínculos ou resultados auditados externamente e podem envolver candidaturas enviadas antes do período.</dd>
                <dt>Permanência</dt><dd>Contratações do período que completaram 30 dias até a emissão, com confirmação registrada pela empresa até o momento. O acompanhamento pode ocorrer depois do período selecionado.</dd>
                <dt>Horas, renda e famílias</dt><dd>Não apuradas: os dados disponíveis não comprovam horas trabalhadas, pagamentos, renda gerada ou famílias impactadas.</dd>
                <dt>Capacitação e ESG</dt><dd>Conclusões de capacitação não estão disponíveis neste relatório. A contribuição pretendida aos ODS 5, 8 e 10 não equivale a certificação ESG.</dd>
              </dl>
            </div>
            <p className="ag-notice">O relatório não inclui nomes, contatos ou dados de cuidado das candidatas. Indicadores sem registros são exibidos como zero; informações não coletadas aparecem como não apuradas.</p>
            <p className="text-xs text-slate-300 print:hidden">Para gerar o PDF, selecione “Salvar como PDF” na janela de impressão. O CSV contém apenas indicadores agregados.</p>
          </>}
        </section>
      )}
      <Dialog
        open={modal}
        onOpenChange={(open) => {
          if (!busy) setModal(open);
        }}
      >
        <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl border-white/20 bg-[#0D1F3C] text-white sm:max-w-2xl">
          <DialogTitle>Nova vaga</DialogTitle>
          <DialogDescription className="text-slate-300">
            Informe remuneração mensal equivalente e condições verificáveis.
            Campos com * são obrigatórios.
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
                label="Formato"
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
                Localização: qualquer cidade.
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Remuneração mensal (R$)"
                required
                type="number"
                min={1}
                max={100000}
                value={job.salary || ""}
                onChange={(event) =>
                  setJob({ ...job, salary: Number(event.target.value) })
                }
              />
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
              <span>Descrição da vaga *</span>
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
            <button
              disabled={busy}
              type="submit"
              className="ag-button ag-button-primary w-full"
            >
              {busy
                ? "Salvando…"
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
