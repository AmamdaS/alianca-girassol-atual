import { Link, useLocation } from "wouter";
import { ArrowRight, ArrowUpRight, BarChart3, BriefcaseBusiness, ShieldCheck, UsersRound } from "lucide-react";
import Header from "@/components/Header";
import { useAuth } from "@/contexts/AuthContext";

const benefits = [
  { number: "01", icon: BriefcaseBusiness, title: "Desenhe uma oportunidade mais clara.", text: "Informe jornada, remuneração e condições de flexibilidade. Assim, as candidatas podem avaliar se a vaga faz sentido para sua rotina." },
  { number: "02", icon: UsersRound, title: "Acompanhe quem decidiu se candidatar.", text: "Consulte perfis profissionais compartilhados e organize as etapas da seleção. O contato depende da autorização em cada candidatura." },
  { number: "03", icon: BarChart3, title: "Olhe para os registros com responsabilidade.", text: "Acompanhe vagas, candidaturas e etapas registradas e consulte o relatório de indicadores sociais, com período e metodologia." },
];

const questions = [
  { question: "A empresa já pode contratar pelo site?", answer: "A versão atual é um protótipo em validação. Na demonstração, vagas e candidaturas são fictícias. O uso com participantes reais depende de testes de segurança, privacidade e preparação operacional." },
  { question: "Como funciona o contato com uma candidata?", answer: "A empresa acessa somente o perfil profissional disponibilizado para sua vaga. O contato depende da autorização da candidata em cada candidatura; dados sobre crianças e diagnóstico não são necessários." },
  { question: "O relatório é uma certificação ESG?", answer: "Não. O relatório apresenta indicadores sociais a partir dos registros disponíveis da empresa e explica seus limites. Ele não certifica práticas ESG nem comprova impactos que não foram medidos." },
  { question: "Quanto custa participar?", answer: "O acesso das mães é proposto como gratuito. Planos e serviços empresariais, preços e condições ainda estão em estudo. Não há cobrança nesta demonstração." },
];

export default function ParaEmpresas() {
  const { user, account, startDemo } = useAuth();
  const [, navigate] = useLocation();
  const access = user?.type === "empresa" ? "/dashboard/empresa" : "/login/empresa";
  const openDemo = async () => {
    if (account && !window.confirm("Para abrir a demonstração, sua sessão atual será encerrada. Continuar?")) return;
    if (await startDemo("empresa")) navigate("/dashboard/empresa");
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0A1628] text-white">
      <a href="#conteudo-principal" className="ag-skip-link">Pular para o conteúdo</a>
      <Header transparent />
      <main id="conteudo-principal" tabIndex={-1}>
        <section id="inicio" className="relative isolate overflow-hidden border-b border-white/10 pb-20 pt-36 lg:pb-28 lg:pt-44">
          <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-12 -z-10 h-[34rem] w-[34rem] rounded-full border border-[#FFB020]/15 bg-[#FFB020]/5 shadow-[0_0_100px_rgba(255,176,32,0.07)]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-32 -z-10 h-80 w-80 rounded-full border border-[#FFB020]/10" />
          <div className="ag-container grid items-center gap-12 lg:grid-cols-[1fr_0.8fr]">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3"><img src="/imagens/girassol.png" alt="" className="h-14 w-14" /><p className="ag-eyebrow">ALIANÇA GIRASSOL / PARA EMPRESAS</p></div>
              <h1 className="mt-6 text-[clamp(2.8rem,5.5vw,5rem)] font-extrabold leading-[1.08] tracking-[-0.055em]">Publique vagas flexíveis e <span className="text-[#FFB020]">acompanhe candidaturas.</span></h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">Construa oportunidades claras e acompanhe cada etapa de uma seleção mais inclusiva.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <button type="button" onClick={() => void openDemo()} className="ag-button ag-button-primary">Explorar demonstração <ArrowUpRight size={18} /></button>
                <Link href="/login/empresa" className="ag-button ag-button-secondary">Entrar na minha empresa <ArrowRight size={18} /></Link>
              </div>
              <p className="mt-6 max-w-xl text-xs leading-6 text-slate-400">ACESSO SEM CADASTRO · Dados fictícios, separados do piloto. Nenhuma contratação é garantida.</p>
            </div>
            <div className="rounded-3xl border border-white/15 bg-[#101F35] p-5 shadow-2xl sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4"><span className="text-sm font-bold">Prévia do painel</span><span className="rounded-full bg-[#FFB020]/15 px-3 py-1 text-xs font-bold text-[#FFD287]">DEMONSTRAÇÃO</span></div>
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#172A43] p-5"><p className="text-xs font-bold uppercase tracking-widest text-[#FFD287]">Vaga fictícia · Aberta</p><h2 className="mt-3 text-xl font-bold">Assistente administrativa</h2><p className="mt-3 text-sm text-slate-300">Remota · 20 horas por semana</p><p className="mt-4 text-sm leading-7 text-slate-300">Reunião fixa às terças; demais horários combináveis.</p><button type="button" onClick={() => void openDemo()} className="mt-5 text-sm font-semibold text-[#FFD287] underline">Explorar o painel demonstrativo →</button></div>
            </div>
          </div>
        </section>

        <nav aria-label="Seções para empresas" className="border-b border-white/10 bg-[#101F35]">
          <div className="ag-container flex gap-7 overflow-x-auto py-5 text-xs font-semibold text-slate-300">
            <a href="#inicio" className="shrink-0 hover:text-[#FFD287]">01 / Para empresas</a>
            <a href="#como-participar" className="shrink-0 hover:text-[#FFD287]">02 / Como funciona</a>
            <a href="#modelo" className="shrink-0 hover:text-[#FFD287]">03 / Modelo proposto</a>
            <a href="#duvidas-empresas" className="shrink-0 hover:text-[#FFD287]">04 / Dúvidas</a>
          </div>
        </nav>

        <section id="como-participar" className="ag-container scroll-mt-24 py-20 lg:py-28">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <div><p className="ag-eyebrow">02 / DO PERFIL AO ACOMPANHAMENTO</p><h2 className="ag-heading mt-5">Uma visão clara.<br /><span className="text-[#FFB020]">Três formas de agir.</span></h2></div>
            <p className="max-w-md text-sm leading-7 text-slate-300">A área empresarial reúne ferramentas para explorar o processo de seleção e acompanhar os dados da própria empresa.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {benefits.map(({ number, icon: Icon, title, text }) => <article key={number} className="flex flex-col rounded-2xl border border-white/10 bg-[#101F35] p-7"><div className="flex items-center justify-between"><Icon size={25} strokeWidth={1.5} className="text-[#FFB020]" aria-hidden="true" /><span className="font-mono text-xs text-slate-400">{number} / 03</span></div><h3 className="mt-10 text-xl font-bold leading-snug">{title}</h3><p className="mt-4 text-sm leading-7 text-slate-300">{text}</p></article>)}
          </div>
          <div className="mt-8 grid gap-6 rounded-2xl border border-[#FFB020]/20 bg-[#FFB020]/5 p-7 md:grid-cols-[1fr_auto] md:items-center">
            <div><h3 className="font-bold text-[#FFD287]">Indicadores sociais e ESG, com transparência.</h3><p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300">O relatório apresenta registros disponíveis da empresa e suas limitações. Não é certificação ESG, auditoria ou comprovação de impacto não medido.</p></div>
            <Link href={access} className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFD287] underline">Acessar o painel <ArrowUpRight size={16} /></Link>
          </div>
        </section>

        <section id="modelo" className="scroll-mt-24 bg-[#f6f3e9] py-20 text-[#122238] lg:py-28">
          <div className="ag-container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div><p className="text-xs font-bold tracking-[0.16em] text-[#976915]">03 / MODELO E SUSTENTABILIDADE</p><h2 className="mt-5 text-[clamp(2.2rem,4vw,3.6rem)] font-extrabold leading-[1.1] tracking-[-0.05em]">Gratuito para mães.<br /><span className="text-[#a36b0c]">Construído com empresas.</span></h2></div>
            <div className="space-y-5"><p className="max-w-2xl text-base leading-8 text-[#405166]">A Aliança propõe manter o acesso gratuito para mães cuidadoras e estudar serviços empresariais como uma das formas de sustentar a iniciativa.</p><div className="rounded-2xl border border-[#e4ddca] bg-white p-6 sm:p-8"><p className="text-xs font-bold tracking-[0.13em] text-[#976915]">PROPOSTA EM VALIDAÇÃO</p><h3 className="mt-4 text-xl font-bold">O modelo ainda será definido.</h3><p className="mt-3 text-sm leading-7 text-[#526071]">Planos, valores, serviços e condições de contratação ainda não foram definidos. A demonstração é gratuita e não realiza cobranças ou pagamentos.</p><Link href="/projeto#canvas" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#80580e] underline">Conhecer o modelo de negócio <ArrowUpRight size={16} /></Link></div></div>
          </div>
        </section>

        <section id="duvidas-empresas" className="ag-container scroll-mt-24 py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20"><div><p className="ag-eyebrow">04 / DÚVIDAS EMPRESARIAIS</p><h2 className="ag-heading mt-5">Sua jornada começa <span className="text-[#FFB020]">com clareza.</span></h2><p className="mt-5 text-sm leading-7 text-slate-300">Entenda o que já é possível explorar e o que ainda precisa ser desenvolvido.</p></div><div>{questions.map(({ question, answer }) => <details key={question} className="group border-b border-white/15 py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-bold leading-6 [&::-webkit-details-marker]:hidden">{question}<span aria-hidden="true" className="text-xl text-[#FFB020] group-open:rotate-45">+</span></summary><p className="mt-4 pr-5 text-sm leading-7 text-slate-300">{answer}</p></details>)}</div></div>
          <div className="mt-16 flex flex-col justify-between gap-7 rounded-3xl border border-[#FFB020]/20 bg-[#101F35] p-7 sm:p-10 md:flex-row md:items-center"><div><p className="ag-eyebrow">VAMOS CONSTRUIR JUNTOS</p><h3 className="mt-3 text-2xl font-bold">Uma vaga pode abrir novos caminhos.</h3><p className="mt-3 text-sm leading-7 text-slate-300">Explore o painel empresarial com segurança e dados de demonstração.</p></div><Link href={access} className="ag-button ag-button-primary shrink-0">Conhecer o espaço da empresa <ArrowRight size={18} /></Link></div>
        </section>
      </main>
      <footer className="border-t border-white/10 bg-[#080F1D] py-8"><div className="ag-container flex flex-wrap items-center justify-between gap-5 text-xs text-slate-400"><span>Aliança Girassol · cuidado, autonomia e oportunidades.</span><div className="flex flex-wrap gap-5"><Link href="/projeto" className="hover:text-white">Área do projeto</Link><Link href="/privacidade" className="inline-flex items-center gap-1 hover:text-white"><ShieldCheck size={14} /> Privacidade</Link><Link href="/" className="hover:text-white">Voltar ao início</Link></div></div></footer>
    </div>
  );
}
