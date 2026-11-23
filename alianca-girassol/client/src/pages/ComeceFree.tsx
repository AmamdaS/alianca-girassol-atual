import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Heart, Building2 } from "lucide-react";
import Header from "@/components/Header";

const plans = [
  {
    name: "Starter",
    price: "Gratuito no piloto",
    description: "Primeiros passos para testar a proposta.",
    recommended: false,
    features: [
      "Publicação de vagas com flexibilidade",
      "Perfis profissionais autorizados por candidatura",
      "Indicadores calculados a partir de registros",
    ],
    future: ["Limites de vagas e acessos a validar com PMEs"],
  },
  {
    name: "Pro",
    price: "R$ 197/mês · proposta",
    description: "Hipótese de plano para empresas em crescimento.",
    recommended: true,
    features: [
      "Recursos do piloto Starter",
      "Relatório de impacto para impressão em PDF",
    ],
    future: [
      "Integração LinkedIn",
      "Suporte prioritário",
      "Selo Girassol com critérios e verificação a definir",
    ],
  },
  {
    name: "Enterprise",
    price: "R$ 497/mês · proposta",
    description: "Hipótese para programas de maior escala.",
    recommended: false,
    features: [
      "Recursos do piloto Starter",
      "Indicadores de inclusão produtiva",
    ],
    future: [
      "API dedicada",
      "Acordo de nível de serviço (SLA)",
      "Gestor de conta",
      "Relatórios personalizados",
    ],
  },
];
export default function ComeceFree() {
  const [type, setType] = useState<"mae" | "empresa">("mae");
  return (
    <div className="min-h-screen bg-[#0A1628] text-white">
      <Header />
      <main
        id="conteudo-principal"
        className="ag-container space-y-10 pb-20 pt-32"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="ag-eyebrow">UM COMEÇO POSSÍVEL</p>
          <h1 className="ag-heading my-5">Sua jornada começa aqui.</h1>
          <p className="leading-7 text-slate-300">
            Protótipo em validação, com demonstração separada das contas do
            piloto. Sem cobrança ou renovação automática nesta versão.
          </p>
        </div>
        <div className="flex justify-center gap-3">
          {(["mae", "empresa"] as const).map((value) => (
            <button
              key={value}
              aria-pressed={type === value}
              onClick={() => setType(value)}
              className={`ag-button ${type === value ? "ag-button-primary" : "ag-button-secondary"}`}
            >
              {value === "mae" ? <Heart size={18} /> : <Building2 size={18} />}
              {value === "mae" ? "Sou mãe" : "Sou empresa"}
            </button>
          ))}
        </div>
        {type === "mae" ? (
          <section className="mx-auto grid max-w-5xl gap-8 rounded-3xl border border-white/15 bg-white/3 p-6 md:grid-cols-2 md:p-10">
            <div>
              <h2 className="text-2xl font-bold">Para mães, sem cobrança.</h2>
              <p className="mt-4 leading-7 text-slate-300">
                Um espaço para construir sua jornada profissional e explorar
                oportunidades que respeitem sua disponibilidade.
              </p>
              <Link
                href="/cadastro/mae"
                className="ag-button ag-button-primary mt-7"
              >
                Conhecer o cadastro <ArrowRight size={18} />
              </Link>
              <Link
                href="/login/mae"
                className="mt-5 block text-sm text-[#FFD287] underline"
              >
                Prefiro explorar a demonstração
              </Link>
            </div>
            <div className="space-y-5">
              {[
                "Vagas com formato, contrato e flexibilidade explícitos",
                "Índice Girassol com critérios explicáveis",
                "Acompanhamento das candidaturas",
                "Consentimentos e Meus dados",
                "Catálogo com oito propostas de cursos",
                "Rede de Elos ilustrativa e MentorGirassol local",
              ].map((feature) => (
                <p
                  key={feature}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-200"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-1 shrink-0 text-[#FFB020]"
                  />
                  {feature}
                </p>
              ))}
            </div>
          </section>
        ) : (
          <section className="space-y-6">
            <div className="ag-notice">
              Preços e benefícios são hipóteses a validar com PMEs, não uma
              oferta comercial ativa. Taxa por contratação: percentual/valor
              ainda a definir e não cobrado no piloto. Não existe teste
              promocional com prazo, cobrança ao término ou renovação
              automática.
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {plans.map((plan) => (
                <article
                  key={plan.name}
                  className={`glass-card flex flex-col space-y-5 rounded-2xl p-6 ${plan.recommended ? "!border-[#FFB020]/60" : ""}`}
                >
                  <div className="flex flex-wrap justify-between gap-2">
                    <h2 className="text-xl font-bold">{plan.name}</h2>
                    {plan.recommended && (
                      <span className="text-xs font-semibold text-[#FFD287]">
                        Recomendado para validação
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-6 text-slate-300">
                    {plan.description}
                  </p>
                  <p className="text-xl font-bold text-[#FFD287]">
                    {plan.price}
                  </p>
                  <ul className="space-y-3 text-sm leading-6 text-slate-200">
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <div className="border-t border-white/15 pt-4">
                    <h3 className="mb-3 text-sm font-bold">
                      Em breve · não disponível
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-300">
                      {plan.future.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/cadastro/empresa"
                    className="ag-button ag-button-secondary !mt-auto"
                  >
                    Participar da validação
                  </Link>
                </article>
              ))}
            </div>
            <p className="text-center text-sm text-slate-300">
              Banco de talentos em formação. Nenhum selo ou relatório representa
              certificação ESG.
            </p>
          </section>
        )}
        <footer className="border-t border-white/15 pt-6 text-center text-sm text-slate-300">
          <Link href="/privacidade" className="underline">
            Privacidade e termo de participação no piloto
          </Link>
        </footer>
      </main>
    </div>
  );
}
