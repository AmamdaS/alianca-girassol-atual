import { useState } from "react";
import { companyReport, reportCsv } from "@/lib/companyReport";
import { dateLabel, formatOptions, type Application, type DemoEvent, type Job } from "@/lib/pilot";

export default function CompanyReport({ jobs, applications, events, isDemo, unavailable }: { jobs: Job[]; applications: Application[]; events: DemoEvent[]; isDemo: boolean; unavailable: boolean }) {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [jobId, setJobId] = useState("");
  const [unit, setUnit] = useState("");
  const [format, setFormat] = useState("");
  const invalid = !!start && !!end && start > end;
  const report = companyReport(jobs, applications, events, { start, end, jobId, unit, format }, isDemo);
  const units = Array.from(new Set(jobs.map((job) => job.unit || job.city).filter(Boolean))).sort();
  const number = (value: number | null) => value === null ? "Sem dados" : String(value);
  const median = report.medianHours === null ? "Sem dados" : `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(report.medianHours)} horas`;
  const cards = [
    ["Candidaturas recebidas", String(report.applications)],
    ["Com devolutiva", number(report.withFeedback)],
    ["Sem devolutiva", number(report.withoutFeedback)],
    ["Tempo mediano até primeiro retorno", median],
    ["Entrevistas realizadas", number(report.interviews)],
    ["Contratações confirmadas", String(report.hires)],
  ];
  const exportCsv = () => {
    const rows = [
      ["Relatório do piloto — Aliança Girassol", isDemo ? "Demonstração fictícia" : "Registros do piloto"],
      ["Período de recebimento", `${start || "início dos registros"} a ${end || "data de emissão"}`],
      ["Filtros", `Vaga: ${jobId ? "selecionada" : "todas"}; unidade: ${unit ? "selecionada" : "todas"}; modalidade: ${format || "todas"}`],
      ...cards,
      ["Vagas com flexibilidade informada", String(report.selectedJobs.filter((job) => !!job.flexibility.trim()).length)],
      ["Ajustes acordados registrados", report.agreements === null ? "Sem dados" : String(report.agreements.length)],
    ];
    const url = URL.createObjectURL(new Blob(["\uFEFF", reportCsv(rows)], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "alianca-relatorio-piloto.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><h3 className="text-xl font-bold">Relatório do piloto</h3><p className="mt-2 text-sm leading-6 text-slate-300">{isDemo ? "DEMONSTRAÇÃO · Dados fictícios desta sessão." : "Registros da sua conta no piloto. Algumas informações ainda não são coletadas."}</p></div><button type="button" disabled={invalid || unavailable} onClick={exportCsv} className="ag-button ag-button-secondary">Exportar CSV</button></div>
      <div className="glass-card grid gap-4 rounded-2xl p-5 sm:grid-cols-2 lg:grid-cols-3">
        <label className="ag-field"><span>De</span><input type="date" value={start} onChange={(event) => setStart(event.target.value)} /></label>
        <label className="ag-field"><span>Até</span><input type="date" value={end} onChange={(event) => setEnd(event.target.value)} /></label>
        <label className="ag-field"><span>Vaga</span><select value={jobId} onChange={(event) => setJobId(event.target.value)}><option value="">Todas as vagas</option>{jobs.map((job) => <option key={job.id} value={job.id}>{job.title}</option>)}</select></label>
        <label className="ag-field"><span>Unidade ou localidade</span><select value={unit} onChange={(event) => setUnit(event.target.value)}><option value="">Todas as unidades</option>{units.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
        <label className="ag-field"><span>Modalidade</span><select value={format} onChange={(event) => setFormat(event.target.value)}><option value="">Todas as modalidades</option>{formatOptions.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
      </div>
      {invalid ? <p role="alert" className="ag-notice">A data inicial deve ser anterior ou igual à data final.</p> : unavailable ? <p className="ag-notice">Os registros estão indisponíveis. Atualize a conexão.</p> : <>
        <p className="text-sm leading-6 text-slate-300">Período: {start || "início dos registros"} a {end || "data de emissão"}. A seleção usa a data de recebimento da candidatura; os retornos e etapas são acompanhados até a emissão. Primeiro retorno significa a primeira devolutiva registrada, não uma mudança interna de etapa.</p>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">{cards.map(([label, value]) => <div key={label} className="glass-card rounded-2xl p-5"><p className="text-xl font-bold text-[#FFD287] sm:text-2xl">{value}</p><h4 className="mt-3 text-sm text-slate-300">{label}</h4></div>)}</div>
        <div className="grid gap-4 lg:grid-cols-2"><section className="glass-card rounded-2xl p-6"><h4 className="font-bold">Condições de flexibilidade oferecidas</h4>{report.selectedJobs.length ? <ul className="mt-4 space-y-4 text-sm leading-6 text-slate-300">{report.selectedJobs.map((job) => <li key={job.id}><strong className="text-white">{job.title}</strong><br />{job.fixed_presence ? `${job.fixed_presence}. ` : ""}{job.flexibility || "Sem dados"}</li>)}</ul> : <p className="mt-4 text-sm text-slate-300">Sem dados</p>}</section><section className="glass-card rounded-2xl p-6"><h4 className="font-bold">Ajustes de jornada ou horário acordados</h4>{report.agreements?.length ? <ul className="mt-4 space-y-3 text-sm text-slate-300">{report.agreements.map((event) => <li key={event.id}>{event.detail} <span className="text-xs">· {dateLabel(event.created_at)}</span></li>)}</ul> : <p className="mt-4 text-sm text-slate-300">Sem dados</p>}</section></div>
        <p className="ag-notice">O CSV contém apenas indicadores agregados e não inclui nomes, e-mails ou descrições livres. Entrevistas realizadas e devolutivas dependem de registros específicos; uma entrevista agendada não é uma entrevista realizada. Este relatório não é certificação ESG.</p>
      </>}
    </section>
  );
}
