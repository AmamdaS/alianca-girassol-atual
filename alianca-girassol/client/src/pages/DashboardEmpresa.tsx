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
  impactMetrics,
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
  { id: "esg", label: "Impacto social", Icon: BarChart3 },
];
export default function DashboardEmpresa() {
  const { user, isDemo } = useAuth();
  const {
    jobs,
    applications,
    candidates,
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
  const ownJobs = jobs.filter((item) => item.user_id === user?.id);
  const metrics = impactMetrics(applications);
  const cards = [
    { label: "Candidaturas", value: metrics.applications },
    { label: "Entrevistas registradas", value: metrics.interviews },
    { label: "Contratações registradas", value: metrics.hires },
    {
      label: "Retenção em 30 dias",
      value: metrics.retention === null ? "Sem base" : `${metrics.retention}%`,
    },
  ];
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
          <div className="text-3xl font-bold text-[#FFD287]">{card.value}</div>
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
            <h3 className="text-lg font-bold">Resumo do piloto</h3>
            <p className="text-slate-300">
              {ownJobs.filter((item) => item.status === "open").length}{" "}
              {ownJobs.filter((item) => item.status === "open").length === 1
                ? "vaga aberta"
                : "vagas abertas"}{" "}
              · {applications.length}{" "}
              {applications.length === 1 ? "candidatura" : "candidaturas"} ·{" "}
              {metrics.hires} {metrics.hires === 1 ? "contratada" : "contratadas"}.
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
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-xl font-bold">Relatório de impacto social</h3>
            <button
              className="ag-button ag-button-secondary print:hidden"
              onClick={() => window.print()}
            >
              Exportar relatório (PDF)
            </button>
          </div>
          <p className="text-sm text-slate-300">
            Empresa: {user?.name} · Emitido em{" "}
            {dateLabel(new Date().toISOString())} ·{" "}
            {isDemo ? "DADOS SIMULADOS" : "Registros do piloto"}
          </p>
          {metricsView}
          <dl className="ag-summary">
            <dt>Candidaturas</dt>
            <dd>
              Total de candidaturas únicas recebidas, incluindo retiradas no
              histórico.
            </dd>
            <dt>Entrevistas</dt>
            <dd>
              Candidaturas com registro da etapa de entrevista, inclusive as que
              avançaram.
            </dd>
            <dt>Contratações</dt>
            <dd>
              Candidaturas com contratação registrada pela empresa. Não
              representam vínculos auditados externamente.
            </dd>
            <dt>Retenção em 30 dias</dt>
            <dd>
              {metrics.retained} registros confirmados entre {metrics.eligible}{" "}
              contratações com pelo menos 30 dias. Sem base elegível, não há
              percentual. Confirmação declarada pela empresa.
            </dd>
            <dt>Horas e renda geradas</dt>
            <dd>
              Não apuradas. Não há registros de horas trabalhadas ou pagamentos;
              salários de vagas não são tratados como renda gerada.
            </dd>
            <dt>Período e fonte</dt>
            <dd>
              Todos os registros disponíveis desta empresa até a emissão.{" "}
              {isDemo
                ? "Armazenamento local temporário da demonstração."
                : "Base compartilhada de vagas e candidaturas do piloto."}
            </dd>
          </dl>
          <p className="ag-notice">
            Metas de validação: 20–50 mães e 5–10 PMEs. Indicadores não
            constituem certificação ESG. Sem dados suficientes, exibe-se zero ou
            “Sem base”.
          </p>
          <p className="text-xs text-slate-300 print:hidden">
            Na janela de impressão, escolha “Salvar como PDF”. O relatório não
            inclui nomes ou contatos das candidatas.
          </p>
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
