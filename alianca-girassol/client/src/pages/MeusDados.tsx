import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import AppShell from "@/components/AppShell";
import { Consent, errorMessage } from "@/components/PilotForms";
import { useAuth } from "@/contexts/AuthContext";
import { usePilot } from "@/contexts/PilotContext";
import { supabase } from "@/lib/platform";
import { dateLabel, type ProfileData } from "@/lib/pilot";
import { toast } from "sonner";

interface RequestRecord {
  id: string;
  kind: string;
  status: string;
  created_at: string;
}
export default function MeusDados() {
  const { profile, account, isDemo, saveProfile } = useAuth();
  const { applications } = usePilot();
  const [requests, setRequests] = useState<RequestRecord[]>([]);
  const [events, setEvents] = useState<
    { id: string; created_at: string; consents: Record<string, unknown> }[]
  >([]);
  const [busy, setBusy] = useState(false);
  const [kind, setKind] = useState("access");
  const [detail, setDetail] = useState("");
  const [failure, setFailure] = useState("");
  const requestVersion = useRef(0);
  const accountId = account?.id;
  const loadRecords = useCallback(async () => {
    const version = ++requestVersion.current;
    if (isDemo || !accountId) return;
    const [requestResult, eventResult] = await Promise.all([
      supabase
        .from("ag_requests")
        .select("id,kind,status,created_at")
        .order("created_at", { ascending: false }),
      supabase
        .from("ag_consent_events")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);
    if (version !== requestVersion.current) return;
    if (requestResult.error || eventResult.error) {
      setFailure("Não foi possível carregar o histórico de privacidade.");
      return;
    }
    setFailure("");
    setRequests(requestResult.data);
    setEvents(eventResult.data);
  }, [accountId, isDemo]);
  useEffect(() => {
    setRequests([]);
    setEvents([]);
    setFailure("");
    void loadRecords();
    return () => { requestVersion.current++; };
  }, [loadRecords]);
  const changeConsent = async (
    key: "consent_care" | "consent_profile" | "consent_community",
    checked: boolean,
  ) => {
    if (!profile || isDemo) {
      toast.info(
        "Consentimentos da demonstração são fictícios. Use uma conta para gerenciar os seus.",
      );
      return;
    }
    setBusy(true);
    try {
      await saveProfile(profile.name, profile.user_type, {
        ...profile.data,
        [key]: checked,
      });
      await loadRecords();
      toast.success(
        "Consentimento atualizado. A revogação passa a valer nas próximas consultas.",
      );
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };
  const exportData = () => {
    const data = {
      exported_at: new Date().toISOString(),
      environment: isDemo ? "demonstracao" : "piloto",
      profile,
      account,
      applications: profile?.user_type === "mae"
        ? applications.filter((application) => application.user_id === profile.user_id)
        : [],
      consent_events: events,
      requests,
    };
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "meus-dados-alianca-girassol.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <AppShell title="Meus dados e privacidade" role="either">
      <div className="glass-card space-y-5 rounded-2xl p-6">
        <h2 className="text-xl font-bold">Seu espaço de privacidade</h2>
        <p className="text-sm leading-7 text-slate-300">
          {profile?.user_type === "mae"
            ? "Revise seu perfil e as escolhas de compartilhamento. O contato por e-mail é autorizado separadamente em cada candidatura."
            : "Revise o perfil da empresa e solicite atendimento sobre os dados da conta. Dados profissionais de candidatas não fazem parte do seu arquivo de exportação."} Revogar uma autorização não apaga cópias que terceiros já tenham recebido.
        </p>
        {isDemo && <p className="ag-notice">Demonstração: use apenas dados fictícios. A edição do perfil e a autorização profissional simulada ficam nesta aba; nenhum consentimento real é registrado e solicitações não são enviadas à equipe.</p>}
        <p className="text-sm leading-7 text-slate-300">O arquivo JSON contém dados disponíveis nesta tela: conta e perfil, suas candidaturas de mãe quando houver, histórico de consentimentos e metadados das solicitações. Não inclui vagas da empresa, textos das solicitações, dados de terceiros ou registros de outros serviços; não é uma exportação completa de todas as bases.</p>
        <p>
          {profile?.name} · {isDemo ? "Perfil fictício" : account?.email}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/cadastro/${profile?.user_type || "mae"}`}
            className="ag-button ag-button-secondary"
          >
            Revisar meu perfil
          </Link>
          <button className="ag-button ag-button-primary" onClick={exportData}>
            Baixar meus dados (JSON)
          </button>
        </div>
      </div>
      {profile?.user_type === "mae" && (
        <fieldset disabled={busy} className="space-y-3">
          <legend className="mb-3 text-lg font-bold">
            Consentimentos independentes
          </legend>
          {(
            [
              [
                "consent_care",
                "Guardar rotina de cuidado privada. Revogar apaga os campos de rotina do perfil ativo.",
              ],
              [
                "consent_profile",
                "Exibir meu perfil profissional às empresas para as quais me candidatei. Revogar oculta nome, habilidades, cidade e contato nas próximas consultas.",
              ],
              [
                "consent_community",
                "Participar da futura comunidade moderada. Nenhum perfil real está publicado na Rede de Elos nesta versão.",
              ],
            ] as [
              keyof Pick<
                ProfileData,
                "consent_care" | "consent_profile" | "consent_community"
              >,
              string,
            ][]
          ).map(([key, label]) => (
            <Consent
              key={key}
              checked={profile.data[key]}
              onChange={(value) => void changeConsent(key, value)}
            >
              {label}
            </Consent>
          ))}
        </fieldset>
      )}
      <section className="glass-card space-y-4 rounded-2xl p-6">
        <h2 className="text-lg font-bold">
          Solicitar acesso, correção ou exclusão
        </h2>
        <p className="text-sm leading-7 text-slate-300">
          A solicitação fica registrada para análise da equipe. Ela não executa
          exclusão automática da conta nem de cópias em backups. O canal
          operacional e os prazos precisam ser confirmados pela equipe antes de
          receber participantes reais.
        </p>
        <form
          className="space-y-4"
          onSubmit={async (event) => {
            event.preventDefault();
            if (isDemo) {
              toast.info("Simulação: nenhuma solicitação foi enviada.");
              return;
            }
            setBusy(true);
            setFailure("");
            try {
              const { data: verified } = await supabase.auth.getUser();
              if (!verified.user) throw new Error("Entre na sua conta.");
              const { error } = await supabase
                .from("ag_requests")
                .insert({
                  user_id: verified.user.id,
                  kind,
                  detail: detail.trim(),
                });
              if (error)
                throw new Error("Não foi possível registrar a solicitação.");
              setDetail("");
              await loadRecords();
              toast.success(
                "Solicitação registrada, aguardando análise humana.",
              );
            } catch (error) {
              setFailure(errorMessage(error));
            } finally {
              setBusy(false);
            }
          }}
        >
          <label className="ag-field">
            <span>Tipo de solicitação</span>
            <select
              value={kind}
              onChange={(event) => setKind(event.target.value)}
            >
              <option value="access">Acesso aos dados</option>
              <option value="correction">Correção de dados</option>
              <option value="deletion">Exclusão da conta e dos dados</option>
            </select>
          </label>
          <label className="ag-field">
            <span>Descrição, sem dados de crianças *</span>
            <textarea
              required
              minLength={3}
              maxLength={2000}
              rows={3}
              value={detail}
              onChange={(event) => setDetail(event.target.value)}
            />
          </label>
          <button
            disabled={busy}
            className="ag-button ag-button-secondary"
            type="submit"
          >
            {busy ? "Registrando…" : "Registrar solicitação"}
          </button>
        </form>
        {failure && (
          <p role="alert" className="ag-notice">
            {failure}
          </p>
        )}
        {requests.map((request) => (
          <p key={request.id} className="text-sm text-slate-300">
            {dateLabel(request.created_at)} ·{" "}
            {
              {
                access: "Acesso",
                correction: "Correção",
                deletion: "Exclusão",
                report: "Denúncia",
              }[request.kind]
            }{" "}
            ·{" "}
            {request.status === "pending" ? "Aguardando análise" : "Resolvida"}{" "}
            · Protocolo {request.id.slice(0, 8)}
          </p>
        ))}
      </section>
      <section>
        <h2 className="mb-4 text-lg font-bold">Histórico dos consentimentos</h2>
        {!events.length && (
          <p className="text-sm text-slate-300">
            {isDemo
              ? "Sem registros reais na demonstração."
              : "Nenhuma alteração carregada."}
          </p>
        )}
        {events.map((event) => (
          <p key={event.id} className="mb-3 text-sm text-slate-300">
            {dateLabel(event.created_at)} · Rotina:{" "}
            {event.consents.care ? "sim" : "não"} · Perfil:{" "}
            {event.consents.profile ? "sim" : "não"} · Comunidade:{" "}
            {event.consents.community ? "sim" : "não"}
          </p>
        ))}
      </section>
    </AppShell>
  );
}
