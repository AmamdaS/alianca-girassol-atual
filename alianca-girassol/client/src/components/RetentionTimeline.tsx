import { calendarDateLabel, retentionMilestones, type Application } from "@/lib/pilot";

export default function RetentionTimeline({ application }: { application: Application }) {
  const milestones = retentionMilestones(application);
  return (
    <div className="grid gap-3 sm:grid-cols-2" aria-label="Marcos de 30 e 90 dias">
      {milestones.map((milestone) => (
        <div key={milestone.days} data-testid={`retention-${application.id}-${milestone.days}`} className="rounded-xl bg-white/5 p-4">
          <h5 className="text-sm font-bold">Acompanhamento de {milestone.days} dias</h5>
          {milestone.status === "not_reached" && milestone.dueDate && (
            <p className="mt-2 text-sm leading-6 text-slate-300">Vence em {calendarDateLabel(milestone.dueDate)}.</p>
          )}
          {milestone.status === "awaiting" && milestone.dueDate && (
            <p className="mt-2 text-sm leading-6 text-[#FFD287]"><strong>Aguardando confirmação</strong><br />Marco atingido em {calendarDateLabel(milestone.dueDate)}.</p>
          )}
          {milestone.status === "retained" && milestone.record && (
            <p className="mt-2 text-sm leading-6 text-green-300"><strong>Permanência confirmada</strong><br />Data correspondente: {calendarDateLabel(milestone.record.date)}.</p>
          )}
          {milestone.status === "terminated" && milestone.record && (
            <p className="mt-2 text-sm leading-6 text-[#FFD287]"><strong>Desligamento registrado</strong><br />Data correspondente: {calendarDateLabel(milestone.record.date)}.{milestone.carriedFrom ? ` Resultado registrado no acompanhamento de ${milestone.carriedFrom} dias e refletido neste marco.` : ""}{milestone.days === 90 && milestone.dueDate && milestone.record.date < milestone.dueDate ? " O acompanhamento foi encerrado antes dos 90 dias." : ""}</p>
          )}
          {milestone.status === "unavailable" && (
            <p className="mt-2 text-sm leading-6 text-slate-300">Sem dados: informe a data de admissão.</p>
          )}
        </div>
      ))}
    </div>
  );
}
