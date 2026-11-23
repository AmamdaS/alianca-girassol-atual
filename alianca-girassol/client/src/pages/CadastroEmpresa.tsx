import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import {
  Consent,
  Field,
  SelectField,
  errorMessage,
} from "@/components/PilotForms";
import { emptyProfile, type ProfileData } from "@/lib/pilot";
import { toast } from "sonner";

export default function CadastroEmpresa() {
  const { account, profile, loading, isDemo, openLogin, saveProfile } =
    useAuth();
  const [name, setName] = useState("");
  const [form, setForm] = useState<ProfileData>(emptyProfile);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState("");
  const [, navigate] = useLocation();
  useEffect(() => {
    if (profile && !isDemo) {
      setName(profile.name);
      setForm({ ...emptyProfile, ...profile.data });
    }
  }, [profile, isDemo]);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setFailure("");
    try {
      await saveProfile(name, "empresa", form);
      toast.success("Perfil empresarial salvo.");
      navigate("/dashboard/empresa");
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
          href="/login/empresa"
          className="mb-8 inline-block text-sm text-slate-300"
        >
          Voltar ao acesso empresarial
        </Link>
        <div className="mb-8 flex items-center gap-3">
          <img src="/imagens/girassol.png" width={40} height={40} alt="" />
          <h1 className="text-2xl font-bold">Cadastro da empresa</h1>
        </div>
        <p className="ag-notice mb-6">
          Banco de talentos em formação. A participação está em validação; não
          há contratação, selo ou resultado garantido. Testes devem usar somente
          dados fictícios.
        </p>
        {!account || isDemo ? (
          <section className="glass-card space-y-5 rounded-3xl p-8">
            <h2 className="text-xl font-bold">Comece pela sua conta</h2>
            <p className="text-slate-300">
              Use e-mail profissional e senha ou Google na janela de acesso. A
              confirmação de e-mail é necessária antes do cadastro empresarial.
            </p>
            <button
              className="ag-button ag-button-primary"
              onClick={() => openLogin("empresa")}
            >
              Criar conta ou entrar
            </button>
          </section>
        ) : (
          <form
            onSubmit={submit}
            className="glass-card space-y-6 rounded-3xl p-5 sm:p-8"
          >
            <p className="text-sm text-green-300">
              Conta autenticada: {account.email}
            </p>
            {failure && (
              <p role="alert" className="ag-notice">
                {failure}
              </p>
            )}
            <Field
              label="Nome da empresa"
              required
              minLength={2}
              maxLength={120}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectField
                label="Setor de atuação"
                required
                value={form.sector || ""}
                options={[
                  "Tecnologia",
                  "Saúde",
                  "Educação",
                  "Serviços",
                  "Varejo",
                  "Outros",
                ]}
                onChange={(event) =>
                  setForm({ ...form, sector: event.target.value })
                }
              />
              <SelectField
                label="Porte da empresa"
                required
                value={form.company_size || ""}
                options={[
                  "Micro (até 9 pessoas)",
                  "Pequena (10–49)",
                  "Média (50–249)",
                  "Grande (250+)",
                ]}
                onChange={(event) =>
                  setForm({ ...form, company_size: event.target.value })
                }
              />
            </div>
            <Field
              label="Site institucional (opcional)"
              type="url"
              placeholder="https://empresa.com.br"
              value={form.website || ""}
              onChange={(event) =>
                setForm({ ...form, website: event.target.value })
              }
            />
            <label className="ag-field">
              <span>Cultura de diversidade e inclusão *</span>
              <textarea
                required
                minLength={10}
                maxLength={2000}
                rows={3}
                value={form.culture || ""}
                onChange={(event) =>
                  setForm({ ...form, culture: event.target.value })
                }
              />
            </label>
            <label className="ag-field">
              <span>Compromissos sociais e de flexibilidade *</span>
              <textarea
                required
                minLength={10}
                maxLength={2000}
                rows={3}
                value={form.commitments || ""}
                onChange={(event) =>
                  setForm({ ...form, commitments: event.target.value })
                }
              />
            </label>
            <Field
              label="Tipos de vagas que pretende publicar"
              required
              maxLength={250}
              value={form.planned_jobs || ""}
              onChange={(event) =>
                setForm({ ...form, planned_jobs: event.target.value })
              }
            />
            <Consent
              required
              checked={form.pilot_terms}
              onChange={(value) => setForm({ ...form, pilot_terms: value })}
            >
              Represento esta empresa, li a política de privacidade e aceito
              participar do piloto. Comprometo-me a não solicitar dados de
              crianças, respeitar os consentimentos e informar condições reais
              de flexibilidade. Nenhuma cobrança será feita nesta versão.
            </Consent>
            <Link
              href="/privacidade"
              target="_blank"
              className="block text-sm text-[#FFD287] underline"
            >
              Política de privacidade e termo do piloto
            </Link>
            <button
              disabled={busy || loading || profile?.user_type === "mae"}
              className="ag-button ag-button-primary"
              type="submit"
            >
              {busy ? "Salvando…" : "Salvar perfil empresarial"}
            </button>
            {profile?.user_type === "mae" && (
              <p role="alert">
                Sua conta é de mãe. Use outra conta para o perfil empresarial.
              </p>
            )}
          </form>
        )}
      </div>
    </main>
  );
}
