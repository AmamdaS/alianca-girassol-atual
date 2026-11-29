import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import {
  Consent,
  Field,
  SelectField,
  Tags,
  errorMessage,
} from "@/components/PilotForms";
import {
  cities,
  contractOptions,
  emptyProfile,
  formatOptions,
  skillOptions,
  windowOptions,
  type ProfileData,
} from "@/lib/pilot";

const steps = [
  "Sua conta",
  "Perfil profissional",
  "Rotina e escolhas",
  "Confirmação",
];
export default function CadastroMae() {
  const { account, profile, user, loading, isDemo, openLogin, saveProfile } =
    useAuth();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [form, setForm] = useState<ProfileData>(emptyProfile);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState("");
  const [, navigate] = useLocation();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (profile && profile.user_type === "mae") {
      setName(profile.name);
      setForm({ ...emptyProfile, ...profile.data });
    }
  }, [profile, isDemo]);
  useEffect(() => {
    heading.current?.focus();
  }, [step]);
  const update = <Key extends keyof ProfileData>(
    key: Key,
    value: ProfileData[Key],
  ) => setForm((previous) => ({ ...previous, [key]: value }));
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setFailure("");
    if (
      step === 1 &&
      (!form.skills.length ||
        !form.windows.length ||
        !form.formats.length ||
        !form.contracts.length)
    ) {
      setFailure(
        "Selecione ao menos uma habilidade, janela, formato e tipo de contrato.",
      );
      return;
    }
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    setBusy(true);
    try {
      await saveProfile(name, "mae", form);
      toast.success(
        isDemo
          ? "Perfil fictício salvo somente nesta aba."
          : "Perfil salvo com suas escolhas de privacidade.",
      );
      navigate("/dashboard/mae");
    } catch (error) {
      setFailure(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };
  return (
    <main className="min-h-screen bg-[#0A1628] px-4 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <Link
          href={user && !isDemo ? "/meus-dados" : "/login/mae"}
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-300"
        >
          <ArrowLeft size={16} />
          Voltar
        </Link>
        <div className="mb-8 flex items-center gap-3">
          <img src="/imagens/girassol.png" width={40} height={40} alt="" />
          <div>
            <p className="font-bold">Aliança Girassol</p>
            <p className="text-sm text-slate-300">Cadastro de mãe cuidadora</p>
          </div>
        </div>
        <p className="ag-notice mb-6">
          {isDemo
            ? "Demonstração: use exclusivamente informações fictícias. O perfil fica nesta aba e não cria conta nem altera o banco."
            : "Piloto em validação, com foco inicial em mães cuidadoras de crianças com TEA. Não solicitamos nome, idade, documento ou diagnóstico de crianças. Durante testes, use somente dados fictícios."}
        </p>
        <ol
          aria-label="Etapas do cadastro"
          className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {steps.map((label, index) => (
            <li
              key={label}
              aria-current={index === step ? "step" : undefined}
              className={`border-t-4 pt-3 text-xs ${index <= step ? "border-[#FFB020] text-[#FFD287]" : "border-white/20 text-slate-300"}`}
            >
              {index + 1}. {label}
            </li>
          ))}
        </ol>
        <form
          onSubmit={submit}
          className="glass-card space-y-6 rounded-3xl p-5 sm:p-8"
        >
          <h1 ref={heading} tabIndex={-1} className="text-2xl font-bold">
            {steps[step]}
          </h1>
          {failure && (
            <p role="alert" className="ag-notice">
              {failure}
            </p>
          )}
          {step === 0 && (
            <>
              {!account && !isDemo ? (
                <div className="space-y-4">
                  <p className="leading-7 text-slate-300">
                    Primeiro crie sua conta ou entre. Confirme o e-mail na
                    janela de acesso; depois complete seu perfil. A demonstração
                    não cria uma conta nem guarda informações pessoais.
                  </p>
                  <button
                    type="button"
                    className="ag-button ag-button-primary"
                    onClick={() => openLogin("mae")}
                  >
                    Criar conta ou entrar
                  </button>
                </div>
              ) : (
                <>
                  <p className="flex items-center gap-2 text-sm text-green-300">
                    <CheckCircle2 size={18} />
                    {isDemo
                      ? "Perfil fictício de demonstração"
                      : `Conta autenticada: ${account?.email}`}
                  </p>
                  <Field
                    label="Nome completo"
                    required
                    minLength={2}
                    maxLength={120}
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                  <SelectField
                    label="Cidade do piloto"
                    required
                    value={form.city}
                    options={cities}
                    onChange={(event) => update("city", event.target.value)}
                  />
                  <SelectField
                    label="Como chegou até nós? (opcional)"
                    value={form.source}
                    options={[
                      "Indicação",
                      "Entidade de apoio",
                      "Redes sociais",
                      "Evento",
                      "Busca na internet",
                      "Outro",
                    ]}
                    onChange={(event) => update("source", event.target.value)}
                  />
                </>
              )}
            </>
          )}
          {step === 1 && (
            <>
              <Field
                label="Profissão ou área de interesse"
                required
                maxLength={100}
                value={form.profession}
                onChange={(event) => update("profession", event.target.value)}
              />
              <SelectField
                label="Experiência"
                required
                value={form.experience}
                options={[
                  "Primeira oportunidade",
                  "Menos de 1 ano",
                  "1 a 3 anos",
                  "3 a 5 anos",
                  "Mais de 5 anos",
                ]}
                onChange={(event) => update("experience", event.target.value)}
              />
              <Tags
                label="Habilidades *"
                options={skillOptions}
                values={form.skills}
                onChange={(value) => update("skills", value)}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Horas disponíveis por semana"
                  type="number"
                  min={1}
                  max={44}
                  required
                  value={form.weekly_hours}
                  onChange={(event) =>
                    update("weekly_hours", Number(event.target.value))
                  }
                />
                <Field
                  label="Renda mensal mínima (R$)"
                  type="number"
                  min={0}
                  max={100000}
                  required
                  value={form.minimum_income}
                  onChange={(event) =>
                    update("minimum_income", Number(event.target.value))
                  }
                />
              </div>
              <Tags
                label="Janelas disponíveis para trabalho *"
                options={windowOptions}
                values={form.windows}
                onChange={(value) => update("windows", value)}
              />
              <Tags
                label="Formatos de trabalho *"
                options={formatOptions}
                values={form.formats}
                onChange={(value) => update("formats", value)}
              />
              <Tags
                label="Tipos de contrato *"
                options={contractOptions}
                values={form.contracts}
                onChange={(value) => update("contracts", value)}
              />
              <p className="text-sm text-slate-300">
                Disponibilidade e preferências ajudam a calcular o Índice
                Girassol para você. A empresa não recebe suas janelas nem sua
                rotina de cuidado.
              </p>
            </>
          )}
          {step === 2 && (
            <>
              <p className="text-sm leading-6 text-slate-300">
                {isDemo
                  ? "Demonstração: escolha se o perfil profissional fictício aparece à empresa simulada. Nenhuma autorização real é registrada."
                  : "As três escolhas abaixo são independentes e começam desmarcadas. Você pode mudá-las em Meus dados. O Índice Girassol atual usa preferências profissionais, não diagnósticos nem a intensidade do cuidado."}
              </p>
              {!isDemo && (
                <Consent
                  checked={form.consent_care}
                  onChange={(value) => update("consent_care", value)}
                >
                  Autorizo guardar minha rotina de cuidado para estudar
                  compatibilidade e flexibilidade no piloto. Opcional; não é
                  compartilhada com empresas e não altera a pontuação atual.
                </Consent>
              )}
              {!isDemo && form.consent_care && (
                <div className="space-y-5 rounded-2xl border border-[#FFB020]/25 p-5">
                  <SelectField
                    label="Intensidade de apoio na rotina"
                    options={[
                      "Apoio em alguns períodos",
                      "Apoio frequente",
                      "Apoio contínuo",
                      "Prefiro não informar",
                    ]}
                    value={form.care_intensity || ""}
                    onChange={(event) =>
                      update("care_intensity", event.target.value)
                    }
                  />
                  <Tags
                    label="Blocos fixos reservados ao cuidado (opcional)"
                    options={windowOptions.filter(
                      (value) => value !== "Assíncrono",
                    )}
                    values={form.care_blocks || []}
                    onChange={(value) => update("care_blocks", value)}
                  />
                  <SelectField
                    label="Frequência de imprevistos (opcional)"
                    options={[
                      "Raramente",
                      "Algumas vezes no mês",
                      "Semanalmente",
                      "Imprevisível",
                      "Prefiro não informar",
                    ]}
                    value={form.unpredictability || ""}
                    onChange={(event) =>
                      update("unpredictability", event.target.value)
                    }
                  />
                </div>
              )}
              <Consent
                checked={form.consent_profile}
                onChange={(value) => update("consent_profile", value)}
              >
                Autorizo exibir nome, cidade e habilidades às empresas para as
                quais eu me candidatar. Opcional para navegar; necessário para
                enviar uma candidatura. Meu e-mail só será liberado com
                autorização de contato por vaga.
              </Consent>
              {!isDemo && (
                <Consent
                  checked={form.consent_community}
                  onChange={(value) => update("consent_community", value)}
                >
                  Quero participar da Rede de Elos quando a comunidade moderada
                  for ativada. Somente primeiro nome, região ampla e habilidades
                  poderão compor meu perfil. Nesta versão nenhum perfil real é
                  publicado na rede.
                </Consent>
              )}
              {!isDemo && (
                <Consent
                  required
                  checked={form.pilot_terms}
                  onChange={(value) => update("pilot_terms", value)}
                >
                  Li a política de privacidade e aceito participar
                  voluntariamente do piloto. Não há promessa de emprego, renda,
                  certificação ou cobrança. Posso retirar os consentimentos e
                  solicitar exclusão. Tenho 18 anos ou mais.
                </Consent>
              )}
              <Link
                href="/privacidade"
                target="_blank"
                className="text-sm text-[#FFD287] underline"
              >
                Ler política de privacidade e termo do piloto
              </Link>
            </>
          )}
          {step === 3 && (
            <>
              <p className="text-slate-300">
                Revise suas escolhas antes de salvar. Nenhum dado de criança foi
                solicitado.
              </p>
              <dl className="ag-summary">
                <dt>Nome</dt>
                <dd>{name}</dd>
                <dt>E-mail</dt>
                <dd>{isDemo ? "demonstracao@example.test" : account?.email}</dd>
                <dt>Cidade</dt>
                <dd>{form.city}</dd>
                <dt>Habilidades</dt>
                <dd>{form.skills.join(", ")}</dd>
                <dt>Disponibilidade</dt>
                <dd>
                  {form.weekly_hours}h/semana · {form.windows.join(", ")}
                </dd>
                <dt>Formatos / contratos</dt>
                <dd>
                  {form.formats.join(", ")} · {form.contracts.join(", ")}
                </dd>
                <dt>Rotina de cuidado</dt>
                <dd>
                  {form.consent_care ? "Autorizada, privada" : "Não autorizada"}
                </dd>
                <dt>Perfil para empresas</dt>
                <dd>
                  {form.consent_profile
                    ? "Autorizado por candidatura"
                    : "Não autorizado"}
                </dd>
                <dt>Rede de Elos</dt>
                <dd>
                  {form.consent_community
                    ? "Interesse autorizado; ativação pendente"
                    : "Não autorizado"}
                </dd>
              </dl>
            </>
          )}
          <div className="flex flex-wrap justify-between gap-3">
            {step > 0 && (
              <button
                type="button"
                className="ag-button ag-button-secondary"
                disabled={busy}
                onClick={() => setStep(step - 1)}
              >
                Voltar
              </button>
            )}
            <button
              type="submit"
              className="ag-button ag-button-primary"
              disabled={
                busy ||
                loading ||
                (!account && !isDemo) ||
                profile?.user_type === "empresa"
              }
            >
              {busy
                ? "Salvando…"
                : step === 3
                  ? "Salvar meu perfil"
                  : "Próximo"}
              <ArrowRight size={16} />
            </button>
          </div>
          {profile?.user_type === "empresa" && (
            <p role="alert">
              Sua conta é empresarial. Use outra conta para um perfil de mãe.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
