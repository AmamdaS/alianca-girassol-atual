import { useEffect, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import { Bookmark, Briefcase, CheckCircle2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import AppShell from "@/components/AppShell";
import {
  Consent,
  Field,
  SelectField,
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
  contractOptions,
  formatOptions,
  girassolIndex,
  salaryLabel,
  stages,
} from "@/lib/pilot";

export default function Vagas() {
  const { profile, isDemo } = useAuth();
  const { jobs, applications, saved, apply, toggleSaved, loading, error } =
    usePilot();
  const [, params] = useRoute("/vagas/:id");
  const [, navigate] = useLocation();
  const [filters, setFilters] = useState({
    query: "",
    format: "",
    area: "",
    contract: "",
    income: "",
    hours: "",
    workload: "",
    saved: false,
  });
  const [contact, setContact] = useState(false);
  useEffect(() => {
    setContact(false);
  }, [params?.id]);
  const [busy, setBusy] = useState(false);
  const selectedJob = jobs.find((job) => job.id === params?.id);
  const application = applications.find(
    (item) => item.job_id === selectedJob?.id,
  );
  const index =
    selectedJob && profile ? girassolIndex(selectedJob, profile.data) : null;
  const filtered = jobs.filter(
    (job) =>
      job.status === "open" &&
      (!filters.query ||
        `${job.title} ${job.company} ${job.skills.join(" ")}`
          .toLocaleLowerCase("pt-BR")
          .includes(filters.query.toLocaleLowerCase("pt-BR"))) &&
      (!filters.format || job.format === filters.format) &&
      (!filters.area || job.area === filters.area) &&
      (!filters.contract || job.contract === filters.contract) &&
      (!filters.income || job.salary >= Number(filters.income)) &&
      (!filters.hours || job.weekly_hours <= Number(filters.hours)) &&
      (!filters.workload ||
        (filters.workload === "Meio período"
          ? job.weekly_hours <= 30
          : job.weekly_hours > 30)) &&
      (!filters.saved || saved.includes(job.id)),
  );
  const sendApplication = async () => {
    if (!selectedJob || busy) return;
    setBusy(true);
    try {
      await apply(selectedJob.id, contact);
      toast.success(
        isDemo
          ? "Candidatura simulada registrada nesta sessão."
          : "Candidatura registrada. Acompanhe as etapas no seu painel.",
      );
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };
  return (
    <AppShell title="Vagas para sua jornada">
      <div>
        <p className="ag-eyebrow">OPORTUNIDADES COM FLEXIBILIDADE EXPLÍCITA</p>
        <h2 className="mt-3 text-2xl font-bold">Seu talento, no seu tempo.</h2>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          {isDemo
            ? "Explore oito exemplos de vagas e as oportunidades que você criar na demonstração."
            : "Vagas publicadas pelas empresas do piloto. Nenhuma vaga fictícia aparece nesta área."}{" "}
          O Índice Girassol é uma soma de critérios, não uma chance de
          contratação.
        </p>
      </div>
      <section
        aria-label="Filtros de vagas"
        className="glass-card grid gap-4 rounded-2xl p-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <Field
          label="Buscar título ou habilidade"
          value={filters.query}
          onChange={(event) =>
            setFilters({ ...filters, query: event.target.value })
          }
        />
        <SelectField
          label="Formato"
          options={formatOptions}
          value={filters.format}
          onChange={(event) =>
            setFilters({ ...filters, format: event.target.value })
          }
        />
        <SelectField
          label="Área"
          options={Array.from(new Set(jobs.map((job) => job.area)))}
          value={filters.area}
          onChange={(event) =>
            setFilters({ ...filters, area: event.target.value })
          }
        />
        <SelectField
          label="Contrato"
          options={contractOptions}
          value={filters.contract}
          onChange={(event) =>
            setFilters({ ...filters, contract: event.target.value })
          }
        />
        <Field
          label="Renda mensal mínima (R$)"
          type="number"
          min={0}
          value={filters.income}
          onChange={(event) =>
            setFilters({ ...filters, income: event.target.value })
          }
        />
        <Field
          label="Máximo de horas por semana"
          type="number"
          min={1}
          max={44}
          value={filters.hours}
          onChange={(event) =>
            setFilters({ ...filters, hours: event.target.value })
          }
        />
        <SelectField
          label="Carga horária"
          options={["Meio período", "Tempo integral"]}
          value={filters.workload}
          onChange={(event) =>
            setFilters({ ...filters, workload: event.target.value })
          }
        />
        <label className="flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={filters.saved}
            onChange={(event) =>
              setFilters({ ...filters, saved: event.target.checked })
            }
          />
          Somente salvas
        </label>
        <button
          className="justify-self-start text-sm text-[#FFD287] underline"
          onClick={() =>
            setFilters({
              query: "",
              format: "",
              area: "",
              contract: "",
              income: "",
              hours: "",
              workload: "",
              saved: false,
            })
          }
        >
          Limpar filtros
        </button>
      </section>
      {!loading && !error && (
        <p role="status" className="text-sm text-slate-300">
          {filtered.length}{" "}
          {filtered.length === 1 ? "vaga encontrada" : "vagas encontradas"}
        </p>
      )}
      {!filtered.length && !loading && !error && (
        <div className="ag-notice">
          Nenhuma vaga corresponde aos filtros. Você pode limpar os filtros ou
          voltar mais tarde.
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((job) => (
          <article
            key={job.id}
            className="glass-card flex flex-col gap-4 rounded-2xl p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold">{job.title}</h3>
                <p className="mt-2 text-xs text-slate-300">{job.company}</p>
              </div>
              <button
                aria-label={`${saved.includes(job.id) ? "Remover dos" : "Adicionar aos"} favoritos: ${job.title}`}
                aria-pressed={saved.includes(job.id)}
                className="p-2 text-[#FFD287]"
                onClick={() =>
                  void toggleSaved(job.id).catch((error) =>
                    toast.error(errorMessage(error)),
                  )
                }
              >
                <Bookmark
                  size={20}
                  fill={saved.includes(job.id) ? "currentColor" : "none"}
                />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-slate-200">
              {[
                job.format,
                job.city,
                job.contract,
                `${job.weekly_hours}h/semana`,
                salaryLabel(job.salary),
              ].map((text) => (
                <span key={text} className="rounded-lg bg-white/8 px-2 py-1.5">
                  {text}
                </span>
              ))}
            </div>
            <p className="text-sm leading-6 text-slate-300">
              {job.description}
            </p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#FFD287]">
                Índice Girassol:{" "}
                {profile
                  ? (() => {
                      const match = girassolIndex(job, profile.data);
                      return match.score === null
                        ? "dados insuficientes"
                        : `${match.score}% · ${match.available}% dos pesos comparados`;
                    })()
                  : "dados insuficientes"}
                {isDemo ? " · exemplo" : ""}
              </span>
              <Link
                href={`/vagas/${job.id}`}
                onClick={() => setContact(false)}
                className="ag-button ag-button-secondary"
              >
                Ver vaga
              </Link>
            </div>
            {applications.some((item) => item.job_id === job.id) && (
              <p className="flex items-center gap-2 text-xs text-green-300">
                <CheckCircle2 size={14} />
                Candidatura registrada
              </p>
            )}
          </article>
        ))}
      </div>
      {params?.id && !selectedJob && !loading && (
        <p role="alert" className="ag-notice">
          Vaga indisponível ou não encontrada.{" "}
          <Link href="/vagas" className="underline">
            Voltar às vagas
          </Link>
        </p>
      )}
      <Dialog
        open={!!selectedJob}
        onOpenChange={(open) => {
          if (!open) navigate("/vagas");
        }}
      >
        <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl border-white/20 bg-[#0D1F3C] text-white sm:max-w-2xl">
          {selectedJob && (
            <>
              <DialogTitle className="pr-8 text-xl">
                {selectedJob.title}
              </DialogTitle>
              <DialogDescription className="text-slate-300">
                {selectedJob.company}
                {isDemo ? " · Vaga ilustrativa" : ""}
              </DialogDescription>
              <dl className="ag-summary">
                <dt>Formato e local</dt>
                <dd>
                  {selectedJob.format} · {selectedJob.city}
                </dd>
                <dt>Contrato e remuneração</dt>
                <dd>
                  {selectedJob.contract} · {salaryLabel(selectedJob.salary)}
                </dd>
                <dt>Jornada e janelas</dt>
                <dd>
                  {selectedJob.weekly_hours}h/semana ·{" "}
                  {selectedJob.windows.join(", ")}
                </dd>
                <dt>Dias de trabalho</dt>
                <dd>{selectedJob.work_days || "Não informado"}</dd>
                <dt>Horários e compromissos fixos</dt>
                <dd>{selectedJob.schedule_details || "Não informado"}</dd>
                <dt>Requisitos profissionais</dt>
                <dd>{selectedJob.requirements || "Não informado"}</dd>
                <dt>Flexibilidade e imprevistos</dt>
                <dd>{selectedJob.flexibility}</dd>
                <dt>Prazo informado pela empresa</dt>
                <dd>
                  Até {selectedJob.response_days} dias corridos após a
                  candidatura
                </dd>
              </dl>
              <p className="text-xs leading-6 text-slate-300">
                Modalidade indica onde o trabalho acontece; flexibilidade de
                horário depende dos compromissos e condições informados acima.
              </p>
              <p className="text-sm leading-7 text-slate-200">
                {selectedJob.description}
              </p>
              <p className="text-sm text-slate-300">
                Habilidades: {selectedJob.skills.join(", ")}
              </p>
              <details className="rounded-xl border border-[#FFB020]/30 p-4">
                <summary className="cursor-pointer text-sm font-bold text-[#FFD287]">
                  Índice Girassol:{" "}
                  {index?.score == null
                    ? "dados insuficientes"
                    : `${index.score}%`}{" "}
                  — entenda os fatores
                </summary>
                <ul className="mt-4 space-y-2 text-sm text-slate-200">
                  {index?.factors.map((factor) => (
                    <li key={factor.label} className="space-y-1">
                      <div className="flex justify-between gap-4">
                        <span>{factor.label}</span>
                        <span>
                          {factor.points === null
                            ? "Não calculado"
                            : `${Number(factor.points.toFixed(1))}/${factor.max}`}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300">{factor.detail}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-6 text-slate-300">
                  Pesos iniciais: competências 35%, disponibilidade 30%,
                  modalidade 20%, experiência 10% e localização 5%. O resultado
                  usa somente critérios informados e aplicáveis (
                  {index?.available ?? 0}% dos pesos); experiência ainda não é
                  calculada. Não usa diagnóstico, intensidade de cuidado ou IA
                  generativa. A pontuação não representa chance de contratação
                  nem impede candidaturas; uma pessoa deve avaliar cada caso.
                  Renda e tipo de contrato podem ser consultados nos detalhes e
                  filtros. {isDemo && "Calculada com um perfil fictício."}
                </p>
              </details>
              {application ? (
                <div className="ag-notice">
                  <strong>
                    Candidatura registrada · {stages[application.status]}
                  </strong>
                  <p className="mt-2">
                    Acompanhe o histórico e revogue contato no seu painel. O
                    prazo é uma declaração da empresa, não uma garantia da
                    plataforma.
                  </p>
                  <Link
                    href="/dashboard/mae"
                    className="mt-3 inline-block underline"
                  >
                    Ver minhas candidaturas
                  </Link>
                </div>
              ) : selectedJob.status === "closed" ? (
                <p className="ag-notice">Esta vaga foi encerrada.</p>
              ) : (
                <>
                  <Consent checked={contact} onChange={setContact}>
                    Autorizo esta empresa a acessar meu e-mail para contato
                    sobre esta candidatura. Opcional; posso revogar no painel.
                  </Consent>
                  {!profile?.data.consent_profile && (
                    <p role="alert" className="ag-notice">
                      Ative o compartilhamento profissional em{" "}
                      <Link href="/meus-dados" className="underline">
                        Meus dados
                      </Link>{" "}
                      para se candidatar.
                    </p>
                  )}
                  <button
                    disabled={busy || !profile?.data.consent_profile}
                    className="ag-button ag-button-primary"
                    onClick={() => void sendApplication()}
                  >
                    <Briefcase size={18} />
                    {busy
                      ? "Registrando…"
                      : isDemo
                        ? "Simular candidatura"
                        : "Enviar candidatura"}
                  </button>
                </>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
