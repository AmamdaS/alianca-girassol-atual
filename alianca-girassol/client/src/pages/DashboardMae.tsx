import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Bot, Briefcase, Users } from "lucide-react";
import { toast } from "sonner";
import AppShell from "@/components/AppShell";
import RetentionTimeline from "@/components/RetentionTimeline";
import { errorMessage } from "@/components/PilotForms";
import { useAuth } from "@/contexts/AuthContext";
import { usePilot } from "@/contexts/PilotContext";
import { calendarDateLabel, dateLabel, girassolIndex, interviewDateLabel, interviewTimezones, isActiveSelection, salaryLabel, stages } from "@/lib/pilot";

function SunflowerCelebration() {
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 3600);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden print:hidden"
    >
      {Array.from({ length: 18 }, (_, index) => (
        <motion.span
          key={index}
          className="absolute select-none"
          style={{
            left: `${12 + ((index * 37) % 76)}%`,
            top: `${48 + ((index * 17) % 37)}%`,
            fontSize: `${16 + ((index * 7) % 20)}px`,
          }}
          initial={{ opacity: 0, scale: 0, y: 0 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [0, 1, 1, 0], y: -200 }}
          transition={{ duration: 2.5, delay: index * 0.06, ease: "easeOut" }}
        >
          🌻
        </motion.span>
      ))}
    </div>
  );
}

export default function DashboardMae() {
  const { user, profile, isDemo } = useAuth();
  const {
    jobs,
    applications,
    saved,
    updateApplication,
    revokeContact,
    loading,
    error,
  } = usePilot();
  const openJobs = jobs.filter((job) => job.status === "open");
  const featured = profile
    ? [...openJobs]
        .sort(
          (first, second) =>
            (girassolIndex(second, profile.data).score ?? -1) -
            (girassolIndex(first, profile.data).score ?? -1),
        )
        .slice(0, 3)
    : [];
  return (
    <AppShell title="Sua jornada profissional">
      <SunflowerCelebration />
      <section className="relative overflow-hidden rounded-3xl">
        <img
          src="/imagens/boas-vindas.webp"
          alt=""
          className="h-64 w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/95 to-[#0A1628]/35" />
        <div className="absolute inset-0 flex flex-col justify-center p-6 sm:p-8">
          <p className="mb-3 text-sm font-semibold text-[#FFD287]">
            Cuidado também é respeitar seu tempo.
          </p>
          <h2 className="text-2xl font-bold sm:text-3xl">
            Olá, {user?.name.split(" ")[0]}.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-200">
            {loading || error ? (
              "Confira as oportunidades disponíveis."
            ) : (
              <>
                {openJobs.length}{" "}
                {openJobs.length === 1
                  ? "oportunidade disponível"
                  : "oportunidades disponíveis"}{" "}
                {isDemo ? "nesta demonstração" : "no piloto"}. Explore as
                condições antes de dar seu próximo passo.
              </>
            )}
          </p>
        </div>
      </section>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            title: "Ver vagas",
            detail:
              loading || error
                ? "Consulte as vagas"
                : `${openJobs.length} disponíveis`,
            href: "/vagas",
            Icon: Briefcase,
          },
          {
            title: "Capacitação",
            detail: "8 cursos no catálogo",
            href: "/capacitacao",
            Icon: BookOpen,
          },
          {
            title: "Rede de Elos",
            detail: "Comunidade em preparação",
            href: "/rede-elos",
            Icon: Users,
          },
          {
            title: "MentorGirassol",
            detail: "Guia virtual local",
            href: "/assistente-ia",
            Icon: Bot,
          },
        ].map(({ title, detail, href, Icon }) => (
          <Link
            key={href}
            href={href}
            className="glass-card space-y-3 rounded-2xl p-5 transition-colors hover:border-[#FFB020]/50"
          >
            <Icon size={24} className="text-[#FFB020]" />
            <h3 className="text-sm font-bold">{title}</h3>
            <p className="text-xs leading-6 text-slate-300">{detail}</p>
          </Link>
        ))}
      </div>
      {isDemo && (
        <div className="ag-notice flex flex-wrap items-center justify-between gap-3">
          <span>
            Edite somente dados fictícios para experimentar a compatibilidade.
          </span>
          <Link href="/cadastro/mae" className="ag-button ag-button-secondary">
            Editar perfil de demonstração
          </Link>
        </div>
      )}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Oportunidades para explorar</h2>
          <Link href="/vagas" className="text-sm text-[#FFD287] underline">
            Ver todas · {saved.length} salvas
          </Link>
        </div>
        {!featured.length && !loading && !error && (
          <p className="ag-notice">
            Ainda não há vagas abertas. Seu perfil está pronto para as próximas
            oportunidades.
          </p>
        )}
        {featured.map((job) => (
          <article
            key={job.id}
            className="glass-card flex flex-wrap items-center justify-between gap-5 rounded-2xl p-6"
          >
            <div>
              <h3 className="font-bold">{job.title}</h3>
              <p className="mt-2 text-sm text-slate-300">
                {job.company} · {job.format} · {job.contract} ·{" "}
                {salaryLabel(job.salary)}
              </p>
              <p className="mt-3 text-xs text-[#FFD287]">
                Índice Girassol:{" "}
                {profile
                  ? (() => {
                      const match = girassolIndex(job, profile.data);
                      return match.score === null
                        ? "dados insuficientes"
                        : `${match.score}% · ${match.available}% dos pesos comparados`;
                    })()
                  : "dados insuficientes"}
                {isDemo ? " · perfil fictício" : ""}
              </p>
            </div>
            <Link
              href={`/vagas/${job.id}`}
              className="ag-button ag-button-secondary"
            >
              Ver vaga
            </Link>
          </article>
        ))}
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-bold">
          Minhas candidaturas{!loading && !error && ` (${applications.length})`}
        </h2>
        {!applications.length && !loading && !error && (
          <p className="ag-notice">
            Nenhuma candidatura registrada. Ao se candidatar, acompanhe aqui as
            etapas e datas.
          </p>
        )}
        {applications.map((application) => {
          const job = jobs.find((item) => item.id === application.job_id);
          return (
            <article
              key={application.id}
              className="glass-card space-y-4 rounded-2xl p-6"
            >
              <div className="flex flex-wrap justify-between gap-3">
                <h3 className="font-bold">
                  {job?.title || "Vaga indisponível"}
                </h3>
                <span className="text-sm text-[#FFD287]">
                  {stages[application.status]}
                </span>
              </div>
              <p className="text-sm text-slate-300">{job?.company || "Empresa indisponível"}</p>
              {(application.status === "interview" || application.interview) && (
                <section aria-label="Detalhes da entrevista" className="rounded-xl border border-[#FFB020]/30 bg-[#FFB020]/5 p-4">
                  <h4 className="font-bold">Entrevista</h4>
                  {application.interview ? (
                    <dl className="ag-summary mt-4">
                      <dt>Empresa e vaga</dt><dd>{job?.company || "Empresa indisponível"} · {job?.title || "Vaga indisponível"}</dd>
                      <dt>Data</dt><dd>{interviewDateLabel(application.interview)}</dd>
                      <dt>Horário e fuso</dt><dd>{application.interview.time} · {interviewTimezones.find((item) => item.value === application.interview?.timezone)?.label}</dd>
                      <dt>Modalidade</dt><dd>{application.interview.modality}</dd>
                      <dt>{application.interview.modality === "Online" ? "Link" : "Endereço"}</dt><dd className="break-words">{application.interview.modality === "Online" ? <a className="text-[#FFD287] underline" href={application.interview.location} target="_blank" rel="noreferrer">{application.interview.location}</a> : application.interview.location}</dd>
                    </dl>
                  ) : <p className="mt-3 text-sm text-slate-300">Aguardando agendamento</p>}
                </section>
              )}
              {application.proposal && (
                <section aria-label="Detalhes da proposta" className="rounded-xl border border-[#FFB020]/30 bg-[#FFB020]/5 p-4">
                  <h4 className="font-bold">Proposta recebida</h4>
                  <dl className="ag-summary mt-4"><dt>Empresa e vaga</dt><dd>{job?.company || "Empresa indisponível"} · {application.proposal.job_title}</dd><dt>Função oferecida</dt><dd>{application.proposal.job_title}</dd><dt>Remuneração</dt><dd>{application.proposal.salary_label}</dd><dt>Jornada</dt><dd>{application.proposal.weekly_hours}h/semana</dd><dt>Modalidade</dt><dd>{application.proposal.format}</dd><dt>Data de envio</dt><dd>{dateLabel(application.proposal.sent_at)}</dd></dl>
                  <div className="mt-4 rounded-xl bg-white/5 p-4"><h5 className="text-sm font-bold">Mensagem da empresa</h5><p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-300">{application.proposal.message}</p></div>
                  <p className="mt-3 text-xs leading-6 text-slate-300">{application.hired_at ? "A proposta foi enviada antes da confirmação da contratação. Consulte a situação atual abaixo." : "Esta proposta não representa uma contratação confirmada."}</p>
                </section>
              )}
              {application.hired_at && (
                <section aria-label="Contratação e permanência" className="space-y-4 rounded-xl border border-green-400/25 bg-green-400/5 p-4">
                  <h4 className="font-bold">Contratação confirmada</h4>
                  <dl className="ag-summary"><dt>Situação</dt><dd>{stages[application.status]}</dd><dt>Confirmação pelo RH</dt><dd>{dateLabel(application.hired_at)}</dd><dt>Data de admissão</dt><dd>{application.admission_date ? calendarDateLabel(application.admission_date) : "Sem dados"}</dd></dl>
                  <RetentionTimeline application={application} />
                </section>
              )}
              {application.status === "closed" && (
                <p role="status" className="rounded-xl border border-white/15 bg-white/5 p-4 text-sm leading-6 text-slate-200"><strong>Processo encerrado pelo RH</strong><br />Encerrado em {dateLabel(application.closed_at || application.updated_at)}. O histórico de entrevista e proposta foi preservado.</p>
              )}
              {application.status === "withdrawn" && (
                <p role="status" className="rounded-xl border border-white/15 bg-white/5 p-4 text-sm leading-6 text-slate-200"><strong>Candidatura retirada por você</strong><br />Retirada registrada em {dateLabel(application.closed_at || application.updated_at)}.</p>
              )}
              <ol className="space-y-2 text-sm text-slate-300">
                <li>Candidatura: {dateLabel(application.created_at)}</li>
                {application.interview_at && (
                  <li>
                    Entrevista registrada: {dateLabel(application.interview_at)}
                  </li>
                )}
                {application.offer_at && (
                  <li>
                    Proposta registrada: {dateLabel(application.offer_at)}
                  </li>
                )}
                {application.hired_at && (
                  <li>
                    Contratação registrada: {dateLabel(application.hired_at)}
                  </li>
                )}
                {application.retention_30 ? (
                  <li>30 dias: {application.retention_30.outcome === "retained" ? "permanência confirmada" : "desligamento registrado"} em {calendarDateLabel(application.retention_30.date)}</li>
                ) : application.retained_at && (
                  <li>Retenção em 30 dias confirmada: {dateLabel(application.retained_at)}</li>
                )}
                {application.retention_90 && (
                  <li>90 dias: {application.retention_90.outcome === "retained" ? "permanência confirmada" : "desligamento registrado"} em {calendarDateLabel(application.retention_90.date)}</li>
                )}
                {application.closed_at && (
                  <li>{application.status === "withdrawn" ? "Retirada pela candidata" : "Processo encerrado pelo RH"}: {dateLabel(application.closed_at)}</li>
                )}
              </ol>
              <p className="text-xs text-slate-300">
                Contato:{" "}
                {application.consent_contact ? "autorizado" : "não autorizado"}{" "}
                · atualizado em {dateLabel(application.contact_updated_at)}.{" "}
                {job &&
                  `Retorno informado: até ${job.response_days} dias corridos após a candidatura.`}
              </p>
              <div className="flex flex-wrap gap-3">
                {application.consent_contact && (
                  <button
                    className="ag-button ag-button-secondary"
                    onClick={() =>
                      void revokeContact(application.id)
                        .then(() =>
                          toast.success("Autorização de contato revogada."),
                        )
                        .catch((error) => toast.error(errorMessage(error)))
                    }
                  >
                    Revogar contato
                  </button>
                )}
                {isActiveSelection(application.status) && (
                  <button
                    className="ag-button ag-button-secondary"
                    onClick={() => {
                      if (
                        window.confirm(
                          "Retirar esta candidatura? Ela continuará no histórico, mas não avançará nas etapas.",
                        )
                      )
                        void updateApplication(
                          application.id,
                          "withdrawn",
                        ).catch((error) => toast.error(errorMessage(error)));
                    }}
                  >
                    Retirar candidatura
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </AppShell>
  );
}
