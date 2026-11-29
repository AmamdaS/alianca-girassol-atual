import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import AppShell from "@/components/AppShell";
import { useAuth } from "@/contexts/AuthContext";
import { usePilot } from "@/contexts/PilotContext";
import { supabase } from "@/lib/platform";
import { dateLabel } from "@/lib/pilot";

type OperationRecord = {
  job_id: string;
  company: string;
  job_title: string;
  job_created_at: string;
  application_count: number;
  last_application_at: string | null;
};

export default function Administracao() {
  const { user, account, isDemo } = useAuth();
  const { jobs, applications } = usePilot();
  const accountId = account?.id || "";
  const requestSequence = useRef(0);
  const [records, setRecords] = useState<OperationRecord[]>([]);
  const [query, setQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [loading, setLoading] = useState(!isDemo);
  const [failure, setFailure] = useState("");
  const [restricted, setRestricted] = useState(false);

  const demoRecords = useMemo<OperationRecord[]>(() => jobs.map((job) => {
    const jobApplications = applications.filter((application) => application.job_id === job.id);
    const dates = jobApplications.map((application) => application.created_at).sort();
    return {
      job_id: job.id,
      company: job.company,
      job_title: job.title,
      job_created_at: job.created_at,
      application_count: jobApplications.length,
      last_application_at: dates.at(-1) || null,
    };
  }), [jobs, applications]);

  const loadRecords = useCallback(async () => {
    if (isDemo || !accountId) return;
    const sequence = ++requestSequence.current;
    setLoading(true);
    setFailure("");
    setRestricted(false);
    const { data, error } = await supabase.rpc("ag_admin_operation_jobs", { search: appliedQuery.trim() || null });
    if (sequence !== requestSequence.current) return;
    setLoading(false);
    if (error) {
      setRecords([]);
      setRestricted(error.code === "42501");
      setFailure(error.code === "42501" ? "Acesso restrito à equipe autorizada da Aliança Girassol." : "Não foi possível consultar a operação agora. Tente novamente.");
      return;
    }
    setRecords((data || []) as OperationRecord[]);
  }, [accountId, appliedQuery, isDemo]);

  useEffect(() => {
    requestSequence.current += 1;
    setRecords([]);
    setFailure("");
    setRestricted(false);
    setLoading(!isDemo);
    void loadRecords();
  }, [loadRecords, isDemo]);

  function searchRecords(event: FormEvent) {
    event.preventDefault();
    setAppliedQuery(query.trim().slice(0, 120));
  }

  const term = appliedQuery.toLocaleLowerCase("pt-BR");
  const visibleRecords = isDemo
    ? demoRecords.filter((record) => !term || `${record.company} ${record.job_title}`.toLocaleLowerCase("pt-BR").includes(term))
    : records;
  const applicationTotal = visibleRecords.reduce((total, record) => total + Number(record.application_count), 0);

  return (
    <AppShell role="either" title="Administração Aliança Girassol">
      <div className="flex flex-col gap-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E39A1F]">Gestão da operação</p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">Empresa, vaga e candidaturas</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">Consulta somente leitura para acompanhar conexões entre oportunidades e inscrições, sem nomes, contatos ou dados pessoais das candidatas.</p>
        </div>
        {isDemo ? (
          <p className="ag-notice" role="status"><strong>Demonstração com dados fictícios.</strong> Esta visão reúne apenas os registros disponíveis nesta sessão e não comprova o acesso da equipe gestora no piloto.</p>
        ) : (
          <p className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-300">O acesso é verificado no Supabase pela associação da conta autenticada à equipe autorizada. Ocultar esta página no navegador não é usado como autorização.</p>
        )}
        <form className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:flex-row" onSubmit={searchRecords} role="search">
          <label className="flex-1">
            <span className="mb-2 block text-sm font-semibold text-white">Localizar empresa ou vaga</span>
            <input className="w-full rounded-xl border border-white/15 bg-[#081426] px-4 py-3 text-white outline-none focus:border-[#E39A1F]" maxLength={120} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Digite parte do nome" />
          </label>
          <div className="flex items-end gap-2">
            <button type="submit" className="ag-button ag-button-primary flex-1 sm:flex-none" disabled={loading && !isDemo}>Consultar</button>
            {appliedQuery && <button type="button" className="ag-button ag-button-secondary" onClick={() => { setQuery(""); setAppliedQuery(""); }}>Limpar</button>}
          </div>
        </form>
        {loading && !isDemo ? (
          <p className="rounded-2xl border border-white/10 bg-white/5 p-6 text-slate-300" role="status">Verificando autorização e consultando registros…</p>
        ) : failure ? (
          <div className="rounded-2xl border border-[#E39A1F]/30 bg-[#E39A1F]/10 p-6" role="alert">
            <h3 className="font-heading text-xl font-bold text-white">{restricted ? "Acesso não autorizado" : "Consulta indisponível"}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-200">{failure}</p>
            {restricted && <p className="mt-3 text-sm leading-7 text-slate-300">Nenhum dado operacional foi carregado. A conta precisa ser associada à equipe gestora por uma administração privilegiada do banco.</p>}
          </div>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2" aria-label="Resumo da consulta">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5"><span className="text-sm text-slate-300">Vagas encontradas</span><strong className="mt-2 block text-3xl text-white">{visibleRecords.length}</strong></div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5"><span className="text-sm text-slate-300">Candidaturas nas vagas encontradas</span><strong className="mt-2 block text-3xl text-white">{applicationTotal}</strong></div>
            </div>
            {visibleRecords.length ? (
              <div className="grid gap-4">
                {visibleRecords.map((record) => (
                  <article key={record.job_id} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div><p className="text-xs font-bold uppercase tracking-wider text-[#FFD287]">{record.company}</p><h3 className="mt-1 font-heading text-xl font-bold text-white">{record.job_title}</h3></div>
                      <p className="rounded-xl bg-[#E39A1F]/10 px-4 py-3 text-sm text-slate-200"><strong className="text-white">{record.application_count}</strong> {record.application_count === 1 ? "candidatura" : "candidaturas"}</p>
                    </div>
                    <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                      <div><dt className="text-slate-400">Vaga registrada em</dt><dd className="mt-1 text-slate-200">{dateLabel(record.job_created_at)}</dd></div>
                      <div><dt className="text-slate-400">Última candidatura</dt><dd className="mt-1 text-slate-200">{record.last_application_at ? dateLabel(record.last_application_at) : "Sem candidaturas"}</dd></div>
                    </dl>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/20 p-8 text-center"><h3 className="font-heading text-xl font-bold text-white">Nenhum registro encontrado</h3><p className="mt-2 text-sm text-slate-300">Ajuste a pesquisa ou limpe o filtro para consultar outras vagas.</p></div>
            )}
          </>
        )}
        <p className="text-xs leading-6 text-slate-400">Origem: {isDemo ? `sessão fictícia de ${user?.type === "empresa" ? "empresa" : "candidata"}.` : "função administrativa somente leitura no Supabase."} A listagem é limitada a 200 vagas por consulta.</p>
      </div>
    </AppShell>
  );
}
