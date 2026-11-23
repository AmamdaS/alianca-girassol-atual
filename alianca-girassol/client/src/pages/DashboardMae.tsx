import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Bot, Briefcase, Users } from "lucide-react";
import { toast } from "sonner";
import AppShell from "@/components/AppShell";
import { errorMessage } from "@/components/PilotForms";
import { useAuth } from "@/contexts/AuthContext";
import { usePilot } from "@/contexts/PilotContext";
import { dateLabel, girassolIndex, money, stages } from "@/lib/pilot";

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
  const { jobs, applications, saved, updateApplication, revokeContact } =
    usePilot();
  const openJobs = jobs.filter((job) => job.status === "open");
  const featured = profile
    ? [...openJobs]
        .sort(
          (first, second) =>
            girassolIndex(second, profile.data).score -
            girassolIndex(first, profile.data).score,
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
            {openJobs.length}{" "}
            {openJobs.length === 1
              ? "oportunidade disponível"
              : "oportunidades disponíveis"}{" "}
            {isDemo ? "nesta demonstração" : "no piloto"}. Explore as condições
            antes de dar seu próximo passo.
          </p>
        </div>
      </section>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            title: "Ver vagas",
            detail: `${openJobs.length} disponíveis`,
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
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Oportunidades para explorar</h2>
          <Link href="/vagas" className="text-sm text-[#FFD287] underline">
            Ver todas · {saved.length} salvas
          </Link>
        </div>
        {!featured.length && (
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
                {money(job.salary)}/mês
              </p>
              <p className="mt-3 text-xs text-[#FFD287]">
                Índice Girassol:{" "}
                {profile ? girassolIndex(job, profile.data).score : 0}% ·
                critérios disponíveis na vaga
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
          Minhas candidaturas ({applications.length})
        </h2>
        {!applications.length && (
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
                {application.retained_at && (
                  <li>
                    Retenção em 30 dias confirmada:{" "}
                    {dateLabel(application.retained_at)}
                  </li>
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
                {application.status !== "withdrawn" && (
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
