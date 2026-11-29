import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChartNoAxesCombined,
  CircleDollarSign,
  FileText,
  Lightbulb,
  Network,
  Presentation,
  Sprout,
} from "lucide-react";

const navigation = [
  { id: "gestao", label: "Gestão e resultados", icon: ChartNoAxesCombined },
  { id: "rede", label: "Rede de conexões", icon: Network },
  { id: "sumario", label: "Sumário executivo", icon: FileText },
  { id: "canvas", label: "Lean Canvas", icon: Lightbulb },
  { id: "prototipo", label: "Protótipo MVP", icon: Sprout },
  { id: "viabilidade", label: "Viabilidade financeira", icon: CircleDollarSign },
  { id: "apresentacao", label: "Pitch final", icon: Presentation },
  { id: "fontes", label: "Fontes e evidências", icon: BookOpen },
];

function getProjectView() {
  const hash = window.location.hash.slice(1);
  if (["visao", "piloto", "impacto"].includes(hash)) return "gestao";
  return navigation.some((item) => item.id === hash) ? hash : "gestao";
}

const canvas = [
  { title: "Problema", text: "Jornadas rígidas e responsabilidades de cuidado podem dificultar o acesso e a permanência no trabalho.", detail: "Cada rotina é diferente: horários, deslocamentos e pausas precisam ser considerados com escuta e respeito.", layout: "lg:col-start-1 lg:row-span-2" },
  { title: "Solução", text: "Vagas com condições claras, Índice Girassol explicável e acompanhamento de candidaturas.", detail: "Capacitação e apoio são propostas a desenvolver e validar com as participantes e empresas.", layout: "lg:col-start-2 lg:row-start-1" },
  { title: "Proposta única de valor", text: "Conectar talentos a oportunidades que respeitem a realidade do cuidado.", detail: "A proposta combina habilidades, disponibilidade e condições de trabalho, preservando a escolha e a privacidade da participante.", layout: "lg:col-start-3 lg:row-span-2 lg:row-start-1" },
  { title: "Vantagem diferencial", text: "Compatibilidade explicável e flexibilidade consideradas desde a descrição da vaga.", detail: "É uma hipótese de diferencial a testar, não uma vantagem já comprovada.", layout: "lg:col-start-4 lg:row-start-1" },
  { title: "Segmentos de clientes", text: "Mães cuidadoras, no recorte inicial de crianças com TEA, e empresas abertas a oportunidades flexíveis.", detail: "O território inicial proposto é Belo Horizonte e região. Associações e instituições podem apoiar a mobilização, mediante confirmação.", layout: "lg:col-start-5 lg:row-span-2 lg:row-start-1" },
  { title: "Métricas-chave", text: "Participação no teste, candidaturas, entrevistas, contratações e permanência por período.", detail: "Os indicadores devem ser calculados a partir de registros verificados, com período e base definidos.", layout: "lg:col-start-2 lg:row-start-2" },
  { title: "Canais", text: "Plataforma e possível mobilização por associações, instituições de ensino e redes empresariais.", detail: "Canais e parcerias ainda precisam ser prospectados e confirmados.", layout: "lg:col-start-4 lg:row-start-2" },
  { title: "Estrutura de custos", text: "Tecnologia, infraestrutura, segurança, atendimento e acompanhamento.", detail: "Os valores e responsáveis precisam ser levantados antes da execução.", layout: "lg:col-span-2 lg:row-start-3" },
  { title: "Fontes de receita", text: "Planos empresariais e possíveis apoios, sujeitos a validação. O acesso das mães é proposto como gratuito.", detail: "Preços, condições e modelo de cobrança ainda não estão definidos.", layout: "lg:col-span-3 lg:row-start-3" },
];

const businessModel = [
  { title: "Segmentos de clientes", text: "Mães cuidadoras como usuárias e empresas interessadas em oferecer oportunidades com flexibilidade. O público inicial proposto inclui mães cuidadoras de crianças com TEA em Belo Horizonte e região." },
  { title: "Proposta de valor", text: "Ajudar mães e empresas a encontrar oportunidades compatíveis com habilidades e condições de trabalho, com transparência e cuidado com a privacidade." },
  { title: "Canais", text: "Plataforma digital e possível mobilização por associações, instituições e redes empresariais. Canais e parcerias ainda precisam de validação." },
  { title: "Relacionamento com clientes", text: "Jornadas digitais para mães e empresas, escuta e acompanhamento humano propostos para o piloto." },
  { title: "Fontes de receita", text: "Possíveis planos empresariais e apoios institucionais. Preços, contratos e cobrança ainda não foram definidos; o acesso das mães é proposto como gratuito." },
  { title: "Recursos principais", text: "Equipe, plataforma, infraestrutura segura, conteúdo de capacitação e processos de atendimento e proteção de dados." },
  { title: "Atividades principais", text: "Desenvolver e testar a plataforma, mobilizar participantes, verificar oportunidades e acompanhar os resultados registrados." },
  { title: "Parcerias principais", text: "Associações, instituições de ensino e empresas são categorias potenciais de parceria, sujeitas a confirmação e acordos." },
  { title: "Estrutura de custos", text: "Tecnologia, infraestrutura, segurança, atendimento, capacitação e operação. Os valores ainda precisam ser levantados." },
];

const milestones = [
  {
    step: "01",
    title: "Escutar e preparar",
    text: "Conversar com mães e empresas, registrar aprendizados, definir responsáveis e revisar os procedimentos de privacidade.",
  },
  {
    step: "02",
    title: "Testar com cuidado",
    text: "Realizar testes de usabilidade com dados fictícios, verificar acessibilidade e confirmar as regras de acesso entre contas.",
  },
  {
    step: "03",
    title: "Iniciar o piloto",
    text: "Após validação técnica, jurídica e operacional, convidar participantes e verificar as condições de cada oportunidade.",
  },
  {
    step: "04",
    title: "Medir e melhorar",
    text: "Acompanhar o funil, recolher feedback autorizado e revisar a proposta antes de pensar em ampliação.",
  },
];

const pitch = [
  { title: "Abertura", text: "Trabalho, cuidado e renda precisam caber na mesma vida.", speech: "Imagine uma mãe que ama seu filho e também quer continuar aprendendo, trabalhando e gerando renda. Ela não deixou de ser competente: muitas vezes, a rotina de cuidado não cabe em uma jornada rígida.", image: "/imagens/mae-e-filho.webp", alt: "Mãe com criança" },
  { title: "O problema", text: "Jornadas rígidas podem afastar mães cuidadoras de oportunidades profissionais.", speech: "Para mães cuidadoras de crianças com TEA, a rotina pode incluir terapias, deslocamentos e necessidades de apoio que variam de família para família. Conciliar essas demandas com um emprego rígido pode dificultar a permanência no trabalho e o acesso à renda.", image: "/imagens/nossa-historia.webp", alt: "Imagem da história da Aliança Girassol" },
  { title: "A solução", text: "Uma ponte entre mães cuidadoras e empresas abertas a oportunidades flexíveis.", speech: "A Aliança Girassol propõe uma plataforma de empregabilidade gratuita para mães. A mãe apresenta suas habilidades e disponibilidade, e a empresa informa as condições da vaga. O objetivo é apoiar escolhas que respeitem a realidade do cuidado.", image: "/imagens/como-funciona.webp", alt: "Imagem ilustrativa da jornada da Aliança Girassol" },
  { title: "A inovação", text: "Compatibilidade explicável, apoio profissional e uma rede de conexões.", speech: "O Índice Girassol busca considerar habilidades, disponibilidade e condições de trabalho. No protótipo, ele usa regras explicáveis, não inteligência artificial. O documento também propõe evoluir o MentorGirassol com IA generativa e desenvolver capacitações e uma Rede de Elos, recursos que ainda precisam ser implementados ou validados.", image: "/imagens/capacitacao.webp", alt: "Imagem ilustrativa de capacitação" },
  { title: "Valor para empresas", text: "Talentos, flexibilidade e indicadores para acompanhar a inclusão.", speech: "Para empresas, a proposta é ampliar o acesso a talentos e facilitar o acompanhamento de candidaturas e oportunidades flexíveis. Assinaturas, serviços empresariais e indicadores ESG são hipóteses de sustentabilidade e impacto, a validar com registros reais e critérios claros.", image: "/imagens/empresas-conectadas.webp", alt: "Imagem ilustrativa de conexões com empresas" },
  { title: "MVP e piloto", text: "Testar a experiência, ouvir participantes e medir o que acontecer.", speech: "Já existe um protótipo navegável para explorar as jornadas de mães e empresas. O plano propõe um teste técnico com 20 mães e 5 empresas e, depois, um piloto digital de 90 dias com metas de 50 mães, 10 empresas e 30 vagas flexíveis. São metas, não resultados alcançados, e dependem de preparação e validação.", image: "/imagens/como-funciona.webp", alt: "Imagem ilustrativa da jornada da Aliança Girassol" },
  { title: "Fechamento", text: "Redesenhar a ponte entre cuidado, renda e dignidade.", speech: "Queremos construir uma ponte entre cuidado, renda e dignidade, com escuta, privacidade e oportunidades reais. Quando uma mãe cuidadora encontra espaço para florescer, novas possibilidades podem florescer com ela.", image: "/imagens/mae-e-filho.webp", alt: "Mãe com criança" },
];

function SectionHeading({
  number,
  eyebrow,
  title,
  text,
}: {
  number: string;
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mb-9 max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#98701d]">
        {number} / {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.04em] text-[#122238] sm:text-4xl">
        {title}
      </h2>
      {text && (
        <p className="mt-4 text-base leading-7 text-[#526071]">{text}</p>
      )}
    </div>
  );
}

function downloadText(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function ProjectDashboard() {
  const [panel, setPanel] = useState("visao");
  const panels = [
    { id: "visao", label: "Visão geral" },
    { id: "funil", label: "Funil e permanência" },
    { id: "relatorios", label: "Relatórios" },
    { id: "relatos", label: "Relatos" },
  ];
  const report = "ALIANÇA GIRASSOL — RESUMO DA PROPOSTA\n\nSituação: protótipo em validação.\nTerritório inicial proposto: Belo Horizonte e região.\nPúblico inicial: mães cuidadoras de crianças com TEA.\nMetas propostas para o piloto: 20 a 50 mães e 5 a 10 pequenas e médias empresas.\nAs metas não são participantes nem resultados alcançados.\n\nIndicadores a acompanhar: candidaturas, entrevistas, contratações e permanência por coorte.\nNão há resultados consolidados neste relatório.\n";

  return (
    <div className="rounded-2xl border border-[#e4ddca] bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><p className="text-xs font-bold tracking-[0.16em] text-[#98701d]">GESTÃO E RESULTADOS</p><h3 className="mt-3 text-xl font-bold">Acompanhar o caminho da Aliança</h3><p className="mt-2 max-w-2xl text-sm leading-6 text-[#526071]">Uma visão da proposta e dos indicadores a acompanhar. Esta área pública não exibe dados pessoais nem resultados não verificados.</p></div>
        <button type="button" onClick={() => downloadText("alianca-girassol-resumo.txt", report)} className="rounded-xl bg-[#FFB020] px-4 py-3 text-sm font-bold text-[#122238]">Baixar resumo da proposta ↓</button>
      </div>
      <div aria-label="Áreas de acompanhamento" className="mt-6 flex flex-wrap gap-2 border-b border-[#e4ddca] pb-4">
        {panels.map((item) => <button key={item.id} type="button" aria-pressed={panel === item.id} onClick={() => setPanel(item.id)} className={`rounded-full px-4 py-2 text-sm font-semibold ${panel === item.id ? "bg-[#122238] text-white" : "bg-[#f6f3e9] text-[#526071] hover:bg-[#eee7d4]"}`}>{item.label}</button>)}
      </div>
      {panel === "visao" && <div className="mt-6 grid gap-3 sm:grid-cols-3">{[{ title: "Público inicial", text: "Mães cuidadoras de crianças com TEA." }, { title: "Território proposto", text: "Belo Horizonte e região." }, { title: "Situação", text: "Protótipo em validação; piloto em preparação." }].map((item) => <div key={item.title} className="rounded-xl bg-[#f8f6ef] p-5"><h4 className="font-bold">{item.title}</h4><p className="mt-2 text-sm leading-6 text-[#526071]">{item.text}</p></div>)}</div>}
      {panel === "funil" && <div className="mt-6"><h4 className="font-bold">Um funil para acompanhar, não inventar</h4><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{["Candidaturas", "Entrevistas", "Contratações", "Permanência 30/60/90 dias"].map((label) => <div key={label} className="rounded-xl bg-[#f8f6ef] p-4"><p className="text-sm font-bold">{label}</p><p className="mt-2 text-xs leading-5 text-[#526071]">Sem dados consolidados nesta área</p></div>)}</div><p className="mt-4 text-xs leading-6 text-[#526071]">Indicadores dependem de registros verificados, período e base de cálculo. O painel público não consulta dados individuais do banco.</p></div>}
      {panel === "relatorios" && <div className="mt-6"><h4 className="font-bold">Resumo da proposta</h4><p className="mt-2 text-sm leading-6 text-[#526071]">Baixe um resumo das metas e dos indicadores previstos. Ele não substitui um relatório de resultados do piloto.</p><button type="button" onClick={() => downloadText("alianca-girassol-resumo.txt", report)} className="mt-4 text-sm font-bold text-[#8b5e11] underline">Baixar resumo em texto ↓</button></div>}
      {panel === "relatos" && <div className="mt-6"><h4 className="font-bold">Relatos com autorização</h4><p className="mt-2 text-sm leading-6 text-[#526071]">Nenhum depoimento é apresentado nesta área. Histórias reais só devem ser divulgadas com autorização e verificação.</p></div>}
    </div>
  );
}

function FinanceSimulator() {
  const [fixed, setFixed] = useState("");
  const [price, setPrice] = useState("");
  const [variable, setVariable] = useState("");
  const [initialCompanies, setInitialCompanies] = useState("");
  const [newCompanies, setNewCompanies] = useState("");
  const filled = fixed !== "" && price !== "" && variable !== "";
  const projectionReady = filled && initialCompanies !== "" && newCompanies !== "" &&
    [fixed, price, variable, initialCompanies, newCompanies].every((value) => Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= 1000000000) &&
    Number.isInteger(Number(initialCompanies)) && Number.isInteger(Number(newCompanies));
  const currency = (value: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
  const contribution = Number(price) - Number(variable);
  const equilibrium =
    filled &&
    Number(fixed) >= 0 &&
    Number(price) >= 0 &&
    Number(variable) >= 0 &&
    contribution > 0
      ? Math.ceil(Number(fixed) / contribution)
      : null;
  const fields = [
    { label: "Custos fixos mensais (R$)", value: fixed, set: setFixed },
    { label: "Receita mensal por empresa (R$)", value: price, set: setPrice },
    {
      label: "Custo variável por empresa (R$)",
      value: variable,
      set: setVariable,
    },
  ];
  return (
    <div className="rounded-2xl border border-[#dcd5c4] bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-[#98701d]">
            FERRAMENTA DE EXPLORAÇÃO
          </p>
          <h3 className="mt-2 text-xl font-bold text-[#122238]">
            Simule um cenário mensal
          </h3>
        </div>
        <CircleDollarSign className="text-[#b88119]" />
      </div>
      <p className="mt-3 text-sm leading-6 text-[#526071]">
        Preencha suas próprias hipóteses. Os valores não são salvos e não
        representam receita realizada ou orçamento aprovado.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {fields.map((field) => (
          <label
            key={field.label}
            className="space-y-2 text-sm font-semibold text-[#283a4e]"
          >
            <span>{field.label}</span>
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={field.value}
              onChange={(event) => field.set(event.target.value)}
              placeholder="Ex.: 0,00"
              className="w-full rounded-xl border border-[#c8c8bb] bg-[#faf9f3] px-4 py-3 text-[#122238] placeholder:text-[#75808b]"
            />
          </label>
        ))}
      </div>
      <div
        className="mt-5 rounded-xl bg-[#f6f0df] p-4 text-sm leading-6 text-[#27384a]"
        aria-live="polite"
      >
        {!filled ? (
          "Preencha os três campos para estimar o ponto de equilíbrio."
        ) : equilibrium === null ? (
          "A receita por empresa precisa superar o custo variável, e os valores não podem ser negativos."
        ) : (
          <>
            Estimativa:{" "}
            <strong>
              {equilibrium} {equilibrium === 1 ? "empresa" : "empresas"}
            </strong>{" "}
            para cobrir os custos fixos informados.
          </>
        )}
      </div>
      <p className="mt-3 text-xs leading-5 text-[#526071]">
        Cálculo: custos fixos ÷ (receita por empresa − custo variável),
        arredondado para cima. Inclua impostos, inadimplência e demais despesas
        nas hipóteses antes de usar o resultado.
      </p>
      <div className="mt-8 border-t border-[#e4ddca] pt-6">
        <h4 className="text-lg font-bold">Projeção de 12 meses</h4>
        <p className="mt-2 text-sm leading-6 text-[#526071]">Simulação com os valores acima e crescimento constante de empresas, sem cancelamentos. Não é receita realizada nem previsão garantida.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {[
            { label: "Empresas no primeiro mês", value: initialCompanies, set: setInitialCompanies },
            { label: "Novas empresas por mês", value: newCompanies, set: setNewCompanies },
          ].map((field) => (
            <label key={field.label} className="space-y-2 text-sm font-semibold text-[#283a4e]">
              <span>{field.label}</span>
              <input type="number" min="0" max="1000000000" step="1" inputMode="numeric" value={field.value} onChange={(event) => field.set(event.target.value)} className="w-full rounded-xl border border-[#c8c8bb] bg-[#faf9f3] px-4 py-3 text-[#122238]" />
            </label>
          ))}
        </div>
        {projectionReady ? (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <caption className="sr-only">Projeção financeira mensal estimada</caption>
              <thead><tr className="border-b border-[#e4ddca]"><th scope="col" className="p-2">Mês</th><th scope="col" className="p-2">Empresas</th><th scope="col" className="p-2">Receita estimada</th><th scope="col" className="p-2">Saldo estimado</th></tr></thead>
              <tbody>{Array.from({ length: 12 }, (_, index) => {
                const companies = Number(initialCompanies) + index * Number(newCompanies);
                const revenue = companies * Number(price);
                const balance = revenue - Number(fixed) - companies * Number(variable);
                return <tr key={index} className="border-b border-[#eee9dd]"><th scope="row" className="p-2 font-medium">{index + 1}</th><td className="p-2">{companies}</td><td className="p-2">{currency(revenue)}</td><td className="p-2">{currency(balance)}</td></tr>;
              })}</tbody>
            </table>
          </div>
        ) : <p className="mt-4 text-sm text-[#526071]">Preencha todos os campos com valores válidos; use números inteiros para empresas.</p>}
        <p className="mt-4 text-xs leading-5 text-[#526071]">Saldo = receita estimada − custos fixos − custos variáveis. Impostos, cancelamentos e inadimplência devem ser considerados separadamente. Valores ficam apenas nesta tela.</p>
      </div>
    </div>
  );
}

function FloatingSunflowers() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-25 motion-reduce:hidden print:hidden">
      {[8, 30, 52, 74, 92].map((position, index) => (
        <img
          key={position}
          src="/imagens/girassol.png"
          alt=""
          className="project-sunflower absolute bottom-[-3rem] select-none"
          style={{ left: `${position}%`, width: `${22 + (index % 3) * 5}px`, animationDuration: `${16 + index * 2}s`, animationDelay: `${-index * 3}s` }}
        />
      ))}
    </div>
  );
}

export default function Projeto() {
  const [activeView, setActiveView] = useState(getProjectView);
  const [pitchSlide, setPitchSlide] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const pitchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => setTimerSeconds((seconds) => seconds + 1), 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  useEffect(() => {
    const syncView = () => setActiveView(getProjectView());
    window.addEventListener("hashchange", syncView);
    window.addEventListener("popstate", syncView);
    return () => {
      window.removeEventListener("hashchange", syncView);
      window.removeEventListener("popstate", syncView);
    };
  }, []);

  const currentLabel = navigation.find((item) => item.id === activeView)?.label;
  const goToView = (id: string) => {
    window.history.pushState(null, "", `#${id}`);
    setActiveView(id);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <div className="min-h-screen bg-[#f7f5ed] text-[#122238] lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="relative isolate min-w-0 overflow-hidden bg-[#0A1628] px-5 py-5 text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto lg:px-6 lg:py-8">
        <FloatingSunflowers />
        <Link href="/" className="inline-flex items-center gap-3" aria-label="Aliança Girassol, voltar ao site">
          <img src="/imagens/girassol.png" alt="" className="size-11" />
          <span className="text-lg font-extrabold tracking-tight">Aliança <span className="text-[#FFB020]">Girassol</span></span>
        </Link>
        <p className="mt-3 text-[10px] font-bold tracking-[0.15em] text-slate-400">TRABALHO, CUIDADO E POSSIBILIDADES</p>
        <p className="mb-3 mt-8 hidden text-[10px] font-bold tracking-[0.18em] text-slate-400 lg:block">ESPAÇO DO PROJETO</p>
        <label className="mt-5 block text-xs font-semibold text-slate-300 lg:hidden" htmlFor="project-view">Ir para uma área do projeto</label>
        <select id="project-view" value={activeView} onChange={(event) => goToView(event.target.value)} className="mt-2 w-full rounded-xl border border-white/20 bg-[#13243b] px-4 py-3 text-sm font-semibold text-white lg:hidden">
          {navigation.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
        <nav aria-label="Navegação do projeto" className="-mx-1 mt-5 flex gap-2 overflow-x-auto pb-2 lg:mx-0 lg:mt-0 lg:shrink-0 lg:flex-col lg:overflow-visible lg:pb-0">
          {navigation.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeView === id ? "page" : undefined}
              onClick={(event) => {
                event.preventDefault();
                goToView(id);
              }}
              className={`flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${activeView === id ? "bg-[#FFB020] text-[#102036]" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon size={17} className="shrink-0" />
              {label}
            </a>
          ))}
        </nav>
        <div className="mt-auto hidden pt-8 lg:block lg:shrink-0">
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#FFD287]">NOSSO PROPÓSITO</p>
            <p className="mt-3 text-sm leading-6 text-slate-200">Mais oportunidades.<br />Mais acolhimento.<br /><strong className="text-[#FFD287]">Mais autonomia.</strong></p>
          </div>
          <Link href="/" className="mt-5 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white">← Voltar ao site</Link>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-[#e4ddca] bg-[#fbfaf5] px-6 py-4 sm:px-10">
          <p className="text-sm text-[#66727e]">Aliança Girassol <span className="mx-2 text-[#b3b6b1]">/</span> <strong className="text-[#122238]">{currentLabel}</strong></p>
          <span className="rounded-full bg-[#f4e9cf] px-3 py-1 text-xs font-bold text-[#80580e]">Em prototipação</span>
        </header>
        <main id="conteudo-principal" className="mx-auto min-w-0 max-w-6xl space-y-14 px-6 py-10 sm:px-10 lg:py-14">
          <h1 className="sr-only">{currentLabel} — Aliança Girassol</h1>
          <div className="rounded-xl border border-[#e9d5a5] bg-[#fff8e6] px-5 py-4 text-sm leading-6 text-[#604a20]">
            <strong>Espaço público do projeto.</strong> Conteúdos e metas são propostas em validação. Não insira dados pessoais ou documentos privados aqui.
          </div>
          <section id="visao" hidden={activeView !== "gestao"}>
            <SectionHeading
              number="01"
              eyebrow="Uma visão em construção"
              title="Talento e cuidado podem caminhar juntos."
              text="A Aliança Girassol propõe aproximar mães cuidadoras e empresas em torno de oportunidades profissionais que respeitem a realidade de cada pessoa."
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { value: "BH e região", label: "Território inicial proposto" },
                { value: "20–50", label: "Meta de mães no piloto" },
                { value: "5–10", label: "Meta de pequenas e médias empresas" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#e4ddca] bg-white p-6"
                >
                  <p className="text-2xl font-extrabold text-[#a36b0c]">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#526071]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-6 text-[#526071]">
              Números são metas propostas, não participantes ou resultados
              alcançados.
            </p>
            <div className="mt-8"><ProjectDashboard /></div>
          </section>
          <section id="sumario" hidden={activeView !== "sumario"}>
            <SectionHeading
              number="02"
              eyebrow="Sumário executivo"
              title="Empregabilidade para mães cuidadoras."
              text="Uma proposta de negócio de impacto social que busca conciliar trabalho, cuidado e renda, com acesso gratuito para mães e serviços empresariais a validar."
            />
            <div className="grid gap-5 md:grid-cols-2">
              {[
                {
                  title: "Público e desafio",
                  text: "O público prioritário são mães cuidadoras de crianças com TEA, especialmente aquelas com demandas intensas de cuidado. Jornadas rígidas e deslocamentos podem dificultar a retomada ou permanência no trabalho; cada família tem uma realidade própria.",
                },
                {
                  title: "A proposta",
                  text: "Conectar habilidades e disponibilidade a vagas com condições claras e flexíveis. Capacitações curtas, orientação profissional e uma rede territorial de apoio complementam a visão de futuro da Aliança.",
                },
                {
                  title: "Inovação e estágio atual",
                  text: "O protótipo apresenta um Índice Girassol com regras explicáveis. IA generativa no MentorGirassol, capacitações completas e comunidade moderada são propostas de evolução, não serviços já implantados.",
                },
                {
                  title: "Sustentabilidade",
                  text: "O modelo proposto mantém o acesso gratuito para mães e considera empresas, especialmente PMEs, como possíveis clientes de assinaturas e serviços. Preços, cobrança e disposição a pagar ainda precisam ser validados.",
                },
                {
                  title: "Potencial de impacto",
                  text: "A proposta busca ampliar acesso à renda, oportunidades flexíveis e apoio para mães cuidadoras, enquanto oferece às empresas uma nova forma de alcançar talentos. Impactos e indicadores ESG dependem de evidências reais.",
                },
                {
                  title: "Pré-teste e piloto propostos",
                  text: "O documento prevê um teste técnico com 20 mães e 5 PMEs e, posteriormente, um piloto digital de 90 dias com metas de 50 mães, 10 PMEs e 30 vagas flexíveis. As etapas dependem de preparação, recursos e validação; não são resultados alcançados.",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#e4ddca] bg-white p-6"
                >
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#526071]">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-[#e4ddca] bg-[#fff8e6] p-6 sm:p-7">
              <h3 className="text-lg font-bold">Plano proposto para o capital semente</h3>
              <p className="mt-2 text-sm leading-6 text-[#526071]">Distribuição apresentada no documento, sujeita à aprovação e ao orçamento disponível; não representa recursos recebidos ou gastos realizados.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { value: "35%", label: "IA e produto" },
                  { value: "20%", label: "LGPD e segurança" },
                  { value: "25%", label: "Mobilização territorial" },
                  { value: "20%", label: "Atração de empresas" },
                ].map((item) => <div key={item.label} className="rounded-xl bg-white p-4"><p className="text-xl font-extrabold text-[#a36b0c]">{item.value}</p><p className="mt-1 text-sm font-semibold text-[#526071]">{item.label}</p></div>)}
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-[#526071]">A proposta nasceu da iniciativa de estudantes de Administração Pública e Engenharia de Software, incluindo uma mãe atípica. Antes do uso com participantes reais, serão necessários testes, cuidados de privacidade e preparação operacional.</p>
          </section>
          <section id="canvas" hidden={activeView !== "canvas"}>
            <SectionHeading
              number="03"
              eyebrow="Lean Canvas"
              title="A estratégia em uma página."
              text="Um quadro de trabalho para discussão, não um modelo de negócio já validado."
            />
            <button type="button" onClick={() => window.print()} className="mb-6 rounded-xl border border-[#cfc7b5] bg-white px-4 py-3 text-sm font-bold text-[#122238] print:hidden">Imprimir Canvas / salvar PDF ↗</button>
            <div className="mb-5 flex flex-wrap items-center gap-4 rounded-2xl border border-[#e4ddca] bg-white p-5">
              <img src="/imagens/girassol.png" alt="" className="size-14" />
              <div><h3 className="font-extrabold">Aliança Girassol</h3><p className="mt-1 text-sm text-[#526071]">Trabalho, cuidado e possibilidades.</p><p className="mt-1 text-xs text-[#80580e]">Lean Canvas · Belo Horizonte e região · modelo proposto</p></div>
            </div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h3 className="text-lg font-bold">Lean Canvas</h3><p className="text-xs text-[#526071]">Selecione um bloco para saber mais.</p></div>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-[#e4ddca] bg-[#e4ddca] sm:grid-cols-2 lg:grid-cols-5">
              {canvas.map((item, index) => (
                <details key={item.title} className={`min-w-0 bg-white p-5 ${index === 2 ? "bg-[#fff5d9]" : ""} ${item.layout}`}>
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center justify-between text-xs font-bold text-[#a36b0c]"><span>{String(index + 1).padStart(2, "0")}</span><span aria-hidden="true">↗</span></span>
                    <h4 className="mt-4 font-bold leading-snug">{item.title}</h4>
                    <p className="mt-3 text-sm leading-6 text-[#526071]">{item.text}</p>
                    <span className="mt-4 block text-xs font-bold text-[#8b5e11]">Explorar bloco</span>
                  </summary>
                  <p className="mt-4 border-t border-[#e4ddca] pt-4 text-sm leading-6 text-[#405166]">{item.detail}</p>
                </details>
              ))}
            </div>
            <h3 className="mb-3 mt-10 text-xl font-bold">Business Model Canvas</h3>
            <p className="mb-5 text-sm leading-6 text-[#526071]">Nove blocos para discutir o modelo de negócio. São hipóteses em construção, não parcerias, receitas ou resultados confirmados.</p>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {businessModel.map((item, index) => (
                <article key={item.title} className="rounded-xl border border-[#e4ddca] bg-white p-5">
                  <span className="text-xs font-bold text-[#b17a19]">{String(index + 1).padStart(2, "0")}</span>
                  <h4 className="mt-3 font-bold">{item.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-[#526071]">{item.text}</p>
                </article>
              ))}
            </div>
          </section>
          <section id="prototipo" hidden={activeView !== "prototipo"}>
            <SectionHeading
              number="04"
              eyebrow="Protótipo navegável"
              title="Da ideia à experiência."
              text="Dois lados de uma mesma conexão, com dados de demonstração e caminhos separados para o piloto."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#122238] p-6 text-white">
                <p className="text-xs font-bold tracking-widest text-[#FFD287]">
                  PARA MÃES
                </p>
                <h3 className="mt-4 text-xl font-bold">
                  Escolher no seu tempo.
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Explorar vagas, critérios de compatibilidade, candidaturas, o
                  catálogo de Capacitação, Rede de Elos e MentorGirassol.
                </p>
                <Link
                  href="/login/mae"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#FFD287]"
                >
                  Conhecer a experiência <ArrowRight size={16} />
                </Link>
              </div>
              <div className="rounded-2xl bg-[#22364c] p-6 text-white">
                <p className="text-xs font-bold tracking-widest text-[#FFD287]">
                  PARA EMPRESAS
                </p>
                <h3 className="mt-4 text-xl font-bold">
                  Abrir espaço para talentos.
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Explorar a publicação de vagas, o acompanhamento das etapas e
                  os indicadores derivados dos registros disponíveis.
                </p>
                <Link
                  href="/login/empresa"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#FFD287]"
                >
                  Conhecer a experiência <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#526071]">
              Aulas, certificados, comunidade moderada, mentorias, integrações e
              serviços pagos ainda são propostas. O Índice Girassol usa regras
              explicáveis e não prevê contratação.
            </p>
          </section>
          <section id="piloto" hidden={activeView !== "gestao"}>
            <SectionHeading
              number="05"
              eyebrow="Plano de ação"
              title="Passos antes de ampliar."
              text="A sequência é proposta e depende de recursos, responsáveis e validação. O cronograma deve ser pactuado pela equipe."
            />
            <div className="space-y-0">
              {milestones.map((item) => (
                <div
                  key={item.step}
                  className="grid gap-3 border-t border-[#dbd6c8] py-6 sm:grid-cols-[60px_1fr]"
                >
                  <span className="text-sm font-bold text-[#aa771b]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#526071]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section id="impacto" hidden={activeView !== "gestao"}>
            <SectionHeading
              number="06"
              eyebrow="Indicadores"
              title="Medir o caminho, não inventar resultados."
              text="Indicadores propostos para o piloto, a registrar com período, fonte e definição. Não são resultados já alcançados."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                {
                  title: "Acesso e participação",
                  text: "Mães e empresas participantes; perfis concluídos e teste realizado.",
                },
                {
                  title: "Caminho da oportunidade",
                  text: "Vagas verificadas, candidaturas, entrevistas e contratações confirmadas.",
                },
                {
                  title: "Permanência",
                  text: "Acompanhar 30, 60 e 90 dias por coorte, informando a base de cada medida.",
                },
                {
                  title: "Experiência",
                  text: "Avaliar satisfação, barreiras e desistências, mediante participação e autorização.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#e4ddca] bg-white p-5"
                >
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#526071]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-7 text-[#526071]">
              Contribuições pretendidas aos ODS 5, 8 e 10 não são certificação
              ESG nem substituem indicadores oficiais.
            </p>
          </section>
          <section id="viabilidade" hidden={activeView !== "viabilidade"}>
            <SectionHeading
              number="07"
              eyebrow="Sustentabilidade"
              title="Uma proposta que precisa se sustentar."
              text="O acesso é gratuito para mães. Planos empresariais e possíveis apoios são hipóteses a validar; não há cobrança ativa no protótipo."
            />
            <FinanceSimulator />
            <Link
              href="/comece-gratis"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#8b5e11] underline"
            >
              Conhecer os planos propostos <ArrowUpRight size={16} />
            </Link>
          </section>
          <section id="rede" hidden={activeView !== "rede"}>
            <SectionHeading
              number="08"
              eyebrow="Rede e governança"
              title="Cada conexão precisa de responsabilidade."
            />
            <div className="grid gap-4 md:grid-cols-2">
              {[
                {
                  title: "Mães e empresas",
                  text: "Participam da escuta e do teste; a candidata decide o que compartilhar e se deseja avançar.",
                },
                {
                  title: "Equipe do projeto",
                  text: "Precisa definir responsáveis por decisões, segurança, atendimento, avaliação e prestação de contas.",
                },
                {
                  title: "Associações e instituições de ensino",
                  text: "Podem contribuir com mobilização e conhecimento. Contatos e cartas solicitadas não são parcerias confirmadas.",
                },
                {
                  title: "Privacidade",
                  text: "O piloto não solicita nome, idade ou diagnóstico de crianças. Acesso e uso de dados dependem de proteção e revisão jurídica.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#e4ddca] bg-white p-5"
                >
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#526071]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <Link
              href="/privacidade"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#8b5e11] underline"
            >
              Ler a política de privacidade <ArrowUpRight size={16} />
            </Link>
          </section>
          <section id="apresentacao" hidden={activeView !== "apresentacao"}>
            <SectionHeading
              number="09"
              eyebrow="Roteiro de apresentação"
              title="Conte a história em sete movimentos."
              text="Roteiro adaptado do documento para uma apresentação de até 3 minutos. Ajuste o ritmo e confirme as regras da seleção."
            />
            <div className="mb-5 flex flex-wrap gap-3 print:hidden">
              <button type="button" onClick={() => { if (pitchRef.current?.requestFullscreen) void pitchRef.current.requestFullscreen().catch(() => {}); }} className="rounded-xl bg-[#FFB020] px-4 py-3 text-sm font-bold text-[#122238]">Apresentar em tela cheia ↗</button>
              <button type="button" onClick={() => downloadText("alianca-girassol-roteiro.txt", `ROTEIRO — ALIANÇA GIRASSOL\n\n${pitch.map((item, index) => `${index + 1}. ${item.title}\n${item.speech}`).join("\n\n")}`)} className="rounded-xl border border-[#cfc7b5] bg-white px-4 py-3 text-sm font-bold text-[#122238]">Baixar roteiro ↓</button>
            </div>
            <div ref={pitchRef} className="mb-8 overflow-y-auto rounded-2xl bg-[#122238] p-6 text-white sm:p-10">
              <p className="text-xs font-bold tracking-[0.16em] text-[#FFD287]">ROTEIRO DE APRESENTAÇÃO / {String(pitchSlide + 1).padStart(2, "0")}</p>
              <div className="mt-6 grid items-center gap-6 md:grid-cols-2">
                <div aria-live="polite"><h3 className="text-2xl font-extrabold leading-tight text-[#FFD287] sm:text-3xl">{pitch[pitchSlide].title}</h3><p className="mt-4 text-lg leading-8 text-slate-100">{pitch[pitchSlide].text}</p></div>
                <img src={pitch[pitchSlide].image} alt={pitch[pitchSlide].alt} className="aspect-[3/2] w-full rounded-xl object-cover" />
              </div>
              <p className="mt-3 text-xs text-slate-300">Imagens ilustrativas da identidade visual da Aliança.</p>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <button type="button" onClick={() => setPitchSlide((slide) => Math.max(0, slide - 1))} disabled={pitchSlide === 0} className="rounded-lg border border-white/25 px-4 py-2 text-sm font-semibold disabled:opacity-40">← Anterior</button>
                <span className="text-sm text-slate-300">{pitchSlide + 1} / {pitch.length}</span>
                <button type="button" onClick={() => setPitchSlide((slide) => Math.min(pitch.length - 1, slide + 1))} disabled={pitchSlide === pitch.length - 1} className="rounded-lg bg-[#FFB020] px-4 py-2 text-sm font-bold text-[#122238] disabled:opacity-40">Próximo →</button>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/15 pt-5 text-sm">
                <span>Cronômetro: {String(Math.floor(timerSeconds / 60)).padStart(2, "0")}:{String(timerSeconds % 60).padStart(2, "0")}</span>
                <button type="button" onClick={() => setTimerRunning((running) => !running)} className="rounded-lg border border-white/25 px-3 py-2 font-semibold">{timerRunning ? "Pausar" : "Iniciar"}</button>
                <button type="button" onClick={() => { setTimerRunning(false); setTimerSeconds(0); }} className="rounded-lg border border-white/25 px-3 py-2 font-semibold">Zerar</button>
                <button type="button" onClick={() => { if (document.fullscreenElement) void document.exitFullscreen().catch(() => {}); }} className="rounded-lg border border-white/25 px-3 py-2 font-semibold">Sair da tela cheia</button>
              </div>
            </div>
            <h3 className="mb-4 text-xl font-bold">Roteiro de fala</h3>
            <ol className="space-y-3">
              {pitch.map((item, index) => (
                <li
                  key={item.title}
                  className="flex gap-4 rounded-xl border border-[#e4ddca] bg-white p-5 text-sm leading-7 text-[#405166]"
                >
                  <span className="font-bold text-[#a36b0c]">0{index + 1}</span>
                  <div><strong className="text-[#122238]">{item.title}</strong><p>{item.speech}</p></div>
                </li>
              ))}
            </ol>
          </section>
          <section id="fontes" hidden={activeView !== "fontes"}>
            <SectionHeading
              number="10"
              eyebrow="Fontes e evidências"
              title="Cada informação tem um contexto."
              text="As metas de 20 a 50 mães e 5 a 10 empresas vêm da proposta da Aliança e não são resultados alcançados. As referências públicas abaixo ajudam a contextualizar o desafio, mas não medem o público nem o impacto do projeto."
            />
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-xl border border-[#e4ddca] bg-white p-6">
                <h3 className="font-bold">Crianças com diagnóstico de TEA no Brasil</h3>
                <p className="mt-3 text-sm leading-7 text-[#526071]">No Censo 2022, 2,6% das crianças brasileiras de 5 a 9 anos tinham diagnóstico de autismo por profissional de saúde declarado por informante. São resultados preliminares da amostra, divulgados em 2025.</p>
                <p className="mt-3 text-xs leading-6 text-[#526071]">O dado é nacional e não informa a quantidade de mães cuidadoras, de crianças em Belo Horizonte ou de participantes da Aliança.</p>
                <a href="https://sidra.ibge.gov.br/tabela/10145" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-bold text-[#8b5e11] underline">Consultar tabela oficial do IBGE ↗</a>
                <p className="mt-2 text-xs leading-6 text-[#526071]">Na tabela, selecione o percentual de pessoas com diagnóstico de autismo e o grupo de 5 a 9 anos.</p>
              </article>
              <article className="rounded-xl border border-[#e4ddca] bg-white p-6">
                <h3 className="font-bold">Mães, cuidado e participação no trabalho</h3>
                <p className="mt-3 text-sm leading-7 text-[#526071]">Soares e colaboradores (2020) analisaram dados da Pesquisa Nacional de Saúde de 2013, realizada com participação do IBGE. O estudo incluiu 13.866 mães, com 66 no recorte de filhos com autismo dentro do grupo com deficiência intelectual, e identificou uma associação entre esse recorte e menor participação das mães no trabalho.</p>
                <p className="mt-3 text-xs leading-6 text-[#526071]">O recorte não representa todas as mães de crianças autistas, nem indica uma taxa de desemprego ou prova uma relação de causa. Autismo não implica deficiência intelectual. A análise foi feita pelos autores do artigo, não pelo IBGE, e não mede resultados da Aliança.</p>
                <a href="https://www.scielo.br/j/rbepop/a/nhQvb7sfTggwxtNCzmp5KHQ/?format=html&amp;lang=pt" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-bold text-[#8b5e11] underline">Ler o estudo publicado na SciELO ↗</a>
              </article>
              <article className="rounded-xl border border-[#e4ddca] bg-white p-6">
                <h3 className="font-bold">Relatório de análise do projeto</h3>
                <p className="mt-3 text-sm leading-7 text-[#526071]">O relatório Aliança Girassol × Prêmio TransFORMAR 2026, fornecido pela equipe, registra as metas propostas para o piloto e orientou os pontos de atenção. Confirme o edital e suas atualizações antes da submissão.</p>
              </article>
              <article className="rounded-xl border border-[#e4ddca] bg-white p-6">
                <h3 className="font-bold">Evidências a reunir</h3>
                <p className="mt-3 text-sm leading-7 text-[#526071]">Entrevistas, testes, custos e apoios precisam de registros, datas, fontes e autorizações. O protótipo não comprova resultados por si só.</p>
              </article>
              <article className="rounded-xl border border-[#e4ddca] bg-white p-6 md:col-span-2">
                <h3 className="font-bold">Objetivos de Desenvolvimento Sustentável</h3>
                <p className="mt-3 text-sm leading-7 text-[#526071]">A Aliança pretende contribuir com os ODS 5, 8 e 10. Essa intenção não representa certificação ou resultado medido.</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm font-bold text-[#8b5e11]">
                  <a href="https://brasil.un.org/pt-br/sdgs/5" target="_blank" rel="noreferrer" className="underline">ODS 5 ↗</a>
                  <a href="https://brasil.un.org/pt-br/sdgs/8" target="_blank" rel="noreferrer" className="underline">ODS 8 ↗</a>
                  <a href="https://brasil.un.org/pt-br/sdgs/10" target="_blank" rel="noreferrer" className="underline">ODS 10 ↗</a>
                </div>
              </article>
            </div>
          </section>
          <div hidden={activeView !== "gestao"} className="rounded-2xl bg-[#122238] p-7 text-white sm:p-10">
            <p className="ag-eyebrow">CADA PASSO CONTA</p>
            <h2 className="mt-4 text-2xl font-bold">
              Conheça a Aliança na prática.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
              Explore o protótipo com dados fictícios e conheça os próximos
              passos da proposta.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/comece-gratis"
                className="ag-button ag-button-primary"
              >
                Explorar protótipo <ArrowRight size={17} />
              </Link>
              <Link href="/" className="ag-button ag-button-secondary">
                Voltar ao início
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
