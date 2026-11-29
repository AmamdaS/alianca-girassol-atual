import { Link } from "wouter";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Header from "@/components/Header";

const motherSteps = [
  {
    title: "Crie sua conta e confirme o e-mail",
    text: "Conte suas habilidades, preferências de trabalho e disponibilidade. Não pedimos dados de crianças.",
  },
  {
    title: "Escolha o que compartilhar",
    text: "Rotina de cuidado, perfil profissional e futura comunidade têm consentimentos separados. A empresa nunca vê a rotina.",
  },
  {
    title: "Explore oportunidades",
    text: "Filtre vagas e veja os fatores do Índice Girassol. Ele é explicável e não representa chance de contratação.",
  },
  {
    title: "Candidate-se no seu tempo",
    text: "Confira condições de flexibilidade e prazo de retorno. Autorize contato por e-mail somente se desejar.",
  },
  {
    title: "Acompanhe sua jornada",
    text: "Veja as etapas e datas da seleção. Explore o catálogo de Capacitação e a proposta da Rede de Elos.",
  },
];
const companySteps = [
  {
    title: "Cadastre sua empresa",
    text: "Informe cultura, setor e compromissos sociais. O banco de talentos está em formação.",
  },
  {
    title: "Publique condições reais",
    text: "Toda vaga informa contrato, remuneração, horas, janelas, flexibilidade e prazo de resposta.",
  },
  {
    title: "Receba candidaturas autorizadas",
    text: "Consulte apenas nome, cidade e habilidades de quem autorizou. Não há exposição de diagnóstico ou rotina de cuidado.",
  },
  {
    title: "Registre as etapas",
    text: "Triagem, entrevista, proposta e contratação têm datas. Contato depende da escolha de cada candidata.",
  },
  {
    title: "Acompanhe indicadores verificáveis",
    text: "O relatório usa os registros da empresa. Retenção exige pelo menos 30 dias; sem base, não há percentual.",
  },
];
export default function ComoFunciona() {
  return (
    <div className="min-h-screen bg-[#0A1628] text-white">
      <Header />
      <main id="conteudo-principal">
        <section className="relative flex min-h-[550px] items-center overflow-hidden pt-20">
          <img
            src="/imagens/como-funciona.webp"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/95 to-[#0A1628]/60" />
          <div className="ag-container relative z-10 py-20">
            <p className="ag-eyebrow">COMO FUNCIONA</p>
            <h1 className="ag-heading my-6 max-w-3xl">
              Uma proposta feita para
              <br />
              <span className="text-[#FFB020]">a sua realidade.</span>
            </h1>
            <p className="max-w-xl leading-8 text-slate-200">
              Habilidades, autonomia e condições de trabalho claras. Conheça os
              fluxos do Aliança Girassol e o que já funciona nesta versão.
            </p>
          </div>
        </section>
        <section className="ag-container py-16">
          <p className="ag-notice">
            O ambiente de demonstração usa dados fictícios. As contas do piloto
            têm autenticação e registros persistentes, mas testes devem usar
            apenas dados fictícios até a validação operacional e jurídica da
            equipe.
          </p>
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            {[
              {
                title: "Para mães cuidadoras",
                steps: motherSteps,
                path: "/cadastro/mae",
                Icon: Heart,
              },
              {
                title: "Para empresas",
                steps: companySteps,
                path: "/cadastro/empresa",
                Icon: ShieldCheck,
              },
            ].map(({ title, steps, path, Icon }) => (
              <section key={title}>
                <div className="mb-7 flex items-center gap-3">
                  <Icon className="text-[#FFB020]" />
                  <h2 className="text-2xl font-bold">{title}</h2>
                </div>
                <ol className="space-y-4">
                  {steps.map((step, index) => (
                    <li
                      key={step.title}
                      className="glass-card flex gap-4 rounded-2xl p-5"
                    >
                      <span className="text-lg font-bold text-[#FFD287]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-bold">{step.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-slate-300">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                <Link href={path} className="ag-button ag-button-primary mt-6">
                  Conhecer o cadastro <ArrowRight size={18} />
                </Link>
              </section>
            ))}
          </div>
        </section>
        <section className="border-y border-white/10 bg-white/3 py-16">
          <div className="ag-container grid gap-10 lg:grid-cols-2">
            <div>
              <Sparkles className="mb-4 text-[#FFB020]" />
              <h2 className="text-3xl font-bold">
                Índice Girassol.
                <br />
                Compatibilidade explicável.
              </h2>
              <p className="mt-5 leading-8 text-slate-300">
                A comparação usa competências, disponibilidade, modalidade e
                localização quando aplicável. A experiência ainda não entra no
                cálculo porque não é informada de forma estruturada na vaga. O
                resultado indica o percentual dos pesos comparados, sem usar
                diagnósticos ou bloquear candidaturas. Renda e contrato
                continuam disponíveis nos filtros.
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                É uma regra transparente, não uma IA treinada nem uma
                probabilidade de contratação. O MentorGirassol, por sua vez, é
                um guia virtual de respostas locais; não há provedor de IA
                externo nesta versão.
              </p>
            </div>
            <div className="space-y-5">
              {[
                "Veja os pontos de cada fator na página da vaga",
                "Revise seu perfil e seus consentimentos em Meus dados",
                "Acompanhe cada etapa registrada pela empresa",
                "Use o relatório sem confundir metas com impacto alcançado",
              ].map((text) => (
                <p
                  key={text}
                  className="flex gap-3 rounded-2xl border border-white/15 p-5 text-sm leading-7 text-slate-200"
                >
                  <CheckCircle2
                    className="mt-1 shrink-0 text-[#FFB020]"
                    size={20}
                  />
                  {text}
                </p>
              ))}
            </div>
          </div>
        </section>
        <section className="ag-container py-16 text-center">
          <h2 className="text-2xl font-bold">
            O que ainda está em preparação?
          </h2>
          <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-300">
            Aulas e certificados, comunidade moderada, mentoria, parcerias
            confirmadas, selo, integrações e planos pagos. São propostas
            preservadas no protótipo, não serviços já entregues.
          </p>
          <Link
            href="/comece-gratis"
            className="ag-button ag-button-primary mt-7"
          >
            Explorar o protótipo <ArrowRight size={18} />
          </Link>
          <p className="mt-6 text-sm">
            <Link href="/privacidade" className="text-[#FFD287] underline">
              Privacidade e termo do piloto
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
