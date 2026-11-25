import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness,
  Building2, Check, ChevronDown, Clock3, Heart, Leaf, Play, ShieldCheck,
  Sparkles, Users,
} from "lucide-react";
import Header from "@/components/Header";
import { useAuth } from "@/contexts/AuthContext";
import type { UserType } from "@/lib/pilot";

const benefits = [
  { icon: Clock3, title: "Flexibilidade de verdade", text: "O trabalho se adapta à rotina. Não o contrário." },
  { icon: Heart, title: "Cuidado sem julgamento", text: "Sua experiência é parte da sua força." },
  { icon: ShieldCheck, title: "Você no controle", text: "Explore sem informar dados pessoais." },
];

const pillars = [
  { icon: BriefcaseBusiness, title: "Oportunidades que cabem na vida", text: "Trabalho remoto, jornadas reduzidas e entregas por tarefa. A flexibilidade vem antes da candidatura.", label: "TRABALHO" },
  { icon: BookOpen, title: "Pequenos passos, novas possibilidades", text: "Uma proposta de capacitação com trilhas curtas, pensadas para os intervalos da sua rotina.", label: "DESENVOLVIMENTO" },
  { icon: Users, title: "Ninguém precisa caminhar sozinha", text: "Uma rede de apoio para compartilhar experiências, aprender e construir conexões com outras mães.", label: "ACOLHIMENTO" },
];

const questions = [
  { question: "O que posso experimentar neste protótipo?", answer: "Você pode explorar os painéis de mãe e de empresa, filtrar vagas de exemplo, salvar oportunidades, simular candidaturas e testar a gestão de candidatas. Não é necessário criar uma conta." },
  { question: "As vagas e os resultados apresentados são reais?", answer: "Na demonstração, vagas, pessoas e indicadores são fictícios. Contas do piloto usam uma base separada, com registros persistentes. Não confundimos metas com resultados: testes devem usar dados fictícios até a validação da equipe." },
  { question: "Preciso informar dados meus ou de quem eu cuido?", answer: "Não. A demonstração usa perfis fictícios e não precisa de senha, documentos, diagnóstico ou informações de crianças. As escolhas da demonstração ficam apenas nesta sessão do navegador." },
  { question: "Como a proposta considera a minha rotina?", answer: "A ideia é combinar habilidades com disponibilidade, modelo de trabalho e flexibilidade. No protótipo, você pode explorar esses critérios. As sugestões são ilustrativas e não representam uma avaliação profissional automatizada." },
];

const sections = [
  { id: "inicio", label: "Início" },
  { id: "desafio", label: "O desafio" },
  { id: "inovacao", label: "Solução" },
  { id: "como-comecar", label: "Para quem" },
  { id: "conexao", label: "Conexão na prática" },
  { id: "rede", label: "Rede e piloto" },
  { id: "impacto", label: "Impacto e ODS" },
  { id: "historia", label: "História e propósito" },
  { id: "contato", label: "Conheça a Aliança" },
  { id: "duvidas", label: "Dúvidas" },
];

function JourneyNavigation() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const update = () => {
      const threshold = window.innerHeight * 0.4;
      let current = 0;
      sections.forEach((section, index) => {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= threshold) current = index;
      });
      setActiveIndex(current);
    };
    const initialSection = sections.find((section) => `#${section.id}` === window.location.hash);
    if (initialSection) document.getElementById(initialSection.id)?.scrollIntoView();
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (activeIndex === 0) return null;
  const previous = sections[activeIndex - 1];
  const next = sections[activeIndex + 1];

  return (
    <nav aria-label="Navegar entre seções da Aliança Girassol" className="fixed bottom-4 right-4 z-30 flex max-w-[calc(100vw-2rem)] items-center gap-1 rounded-full border border-[#FFB020]/35 bg-[#0A1628]/95 p-1.5 text-white shadow-xl backdrop-blur-md print:hidden sm:bottom-6 sm:right-6">
      <a href={`#${previous.id}`} aria-label={`Seção anterior: ${previous.label}`} className="flex size-10 shrink-0 items-center justify-center rounded-full text-[#FFD287] hover:bg-white/10">↑</a>
      <label className="sr-only" htmlFor="journey-section">Ir para uma seção</label>
      <select id="journey-section" value={sections[activeIndex].id} onChange={(event) => { const index = sections.findIndex((section) => section.id === event.target.value); if (index >= 0) setActiveIndex(index); window.location.hash = event.target.value; }} className="min-w-0 max-w-[min(56vw,230px)] rounded-full border-0 bg-transparent py-2 pl-2 pr-7 text-xs font-semibold text-white focus-visible:outline-[#FFB020] sm:text-sm">
        {sections.map((section, index) => <option key={section.id} value={section.id}>{String(index + 1).padStart(2, "0")} · {section.label}</option>)}
      </select>
      {next ? <a href={`#${next.id}`} aria-label={`Próxima seção: ${next.label}`} className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FFB020] text-[#0A1628] hover:bg-[#ffc250]">↓</a> : <a href="#inicio" aria-label="Voltar ao início" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FFB020] text-[#0A1628] hover:bg-[#ffc250]">↑</a>}
    </nav>
  );
}

function SectionNavigation({ index, light = false }: { index: number; light?: boolean }) {
  const previous = sections[index - 1];
  const next = sections[index + 1];
  return (
    <nav aria-label="Navegação entre seções" className={`mt-14 flex flex-wrap items-center justify-between gap-4 border-t pt-5 text-xs font-semibold ${light ? "border-[#d8d2c4] text-[#526071]" : "border-white/15 text-slate-400"}`}>
      <a href={`#${previous?.id ?? "inicio"}`} className="hover:underline">↑ {previous?.label ?? "Início"}</a>
      <span>{String(index + 1).padStart(2, "0")} / 10 · ALIANÇA GIRASSOL</span>
      <a href={`#${next?.id ?? "inicio"}`} className={light ? "text-[#80580e] hover:underline" : "text-[#FFD287] hover:underline"}>{next ? `Próximo: ${next.label} ↓` : "Voltar ao início ↑"}</a>
    </nav>
  );
}

export default function Home() {
  const { account, loading, startDemo } = useAuth();
  const [, navigate] = useLocation();
  const exploreDemo = async (type: UserType) => {
    if (account && !window.confirm("Para abrir a demonstração, você sairá da sua conta. Deseja continuar?")) return;
    if (await startDemo(type)) navigate(`/dashboard/${type}`);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0A1628] text-white">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden motion-reduce:hidden print:hidden">
        {[6, 25, 52, 78, 93].map((position, index) => (
          <img
            key={position}
            src="/imagens/girassol.png"
            alt=""
            className="project-sunflower absolute bottom-[-3rem] select-none"
            style={{ left: `${position}%`, width: `${22 + (index % 3) * 5}px`, animationDuration: `${16 + index * 2}s`, animationDelay: `${-index * 3}s` }}
          />
        ))}
      </div>
      <Header transparent />
      <main id="conteudo-principal" tabIndex={-1}>
        <section id="inicio" className="relative isolate flex min-h-[min(780px,100svh)] items-center overflow-hidden pb-24 pt-32 md:min-h-[790px] lg:pt-40">
          <div className="absolute inset-0 -z-10">
            <img src="/imagens/mae-e-filho.webp" alt="" fetchPriority="high" className="h-full w-full object-cover object-[68%_center]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/95 via-[#0A1628]/80 to-[#0A1628]/35 md:from-[#0A1628] md:via-[#0A1628]/65 md:to-[#0A1628]/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-[#0A1628]/35" />
          </div>
          <div className="ag-container relative">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-[650px]">
              <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#FFB020]/25 bg-[#FFB020]/8 px-4 py-2 text-xs font-semibold tracking-wide text-[#FFD287]">
                <Leaf size={14} aria-hidden="true" /> Tecnologia com propósito. Conexões com cuidado.
              </div>
              <h1 className="text-[clamp(2.65rem,5.1vw,4.6rem)] font-extrabold leading-[1.12] tracking-[-0.055em]">
                Seu talento<br />merece espaço.<br />
                <span className="text-[#FFB020]">Sua rotina, respeito.</span>
              </h1>
              <p className="mt-7 max-w-[480px] text-base leading-relaxed text-slate-300 sm:text-lg">
                Conectamos mães cuidadoras a uma nova possibilidade: trabalhar, se desenvolver e gerar renda sem deixar o cuidado para trás.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button type="button" disabled={loading} onClick={() => void exploreDemo("mae")} className="ag-button ag-button-primary">Testar como mãe <ArrowUpRight size={19} /></button>
                <button type="button" disabled={loading} onClick={() => void exploreDemo("empresa")} className="ag-button ag-button-secondary">Testar como empresa <ArrowRight size={18} /></button>
              </div>
              <p className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-300"><span className="rounded-full border border-[#FFB020]/30 bg-[#0A1628]/60 px-3 py-1.5 font-bold tracking-wide text-[#FFD287]">PROJETO EM PROTOTIPAÇÃO</span><span className="inline-flex items-center gap-2"><Play size={12} /> Experimente com perfis fictícios</span></p>
              <a href="#video-alianca" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#FFD287] underline underline-offset-4"><Play size={16} aria-hidden="true" /> Assista ao vídeo da Aliança</a>
            </motion.div>
            <div className="absolute -bottom-14 right-8 hidden max-w-[290px] rounded-2xl border border-white/15 bg-[#0D1F3C]/85 p-5 shadow-2xl backdrop-blur-xl xl:block">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#FFD287]"><Sparkles size={15} /> Uma nova possibilidade</div>
              <p className="text-sm font-bold">Assistente Administrativa</p>
              <div className="mt-2 flex gap-2 text-[11px] text-slate-300"><span className="rounded-md bg-white/8 px-2 py-1">Remoto</span><span className="rounded-md bg-white/8 px-2 py-1">Horário flexível</span></div>
              <Link href="/login/mae" className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-300">Explore uma vaga de exemplo <ArrowUpRight size={15} /></Link>
            </div>
          </div>
          <a href="#desafio" aria-label="Próxima seção: O desafio" className="absolute bottom-6 left-1/2 flex size-11 -translate-x-1/2 items-center justify-center rounded-full border border-white/30 bg-[#0A1628]/60 text-white transition-colors hover:border-[#FFB020] hover:text-[#FFB020]"><ArrowDown size={18} /></a>
        </section>

        <JourneyNavigation />

        <nav aria-label="Conheça a proposta" className="border-y border-white/10 bg-[#101F35]">
          <div className="ag-container flex gap-7 overflow-x-auto py-5 text-xs font-semibold text-slate-300">
            {sections.map((section, index) => <a key={section.id} href={`#${section.id}`} className="shrink-0 hover:text-[#FFB020]">{String(index + 1).padStart(2, "0")} / {section.label}</a>)}
            <Link href="/projeto" className="shrink-0 text-[#FFD287] hover:text-white">Área do projeto ↗</Link>
          </div>
        </nav>

        <section id="desafio" className="bg-[#f6f3e9] py-20 text-[#122238] lg:py-28">
          <div className="ag-container"><div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
            <div><p className="text-xs font-bold tracking-[0.16em] text-[#976915]">02 / UMA REALIDADE QUE PRECISA SER VISTA</p><h2 className="mt-5 text-[clamp(2.2rem,4vw,3.7rem)] font-extrabold leading-[1.08] tracking-[-0.05em]">Cuidar e trabalhar.<br /><span className="text-[#a36b0c]">Não deveria ser preciso escolher.</span></h2></div>
            <div className="lg:pt-10"><p className="text-lg leading-8 text-[#374a5f]">Horários rígidos, deslocamento e pausas na carreira podem dificultar o encontro entre uma mãe cuidadora e uma oportunidade de trabalho.</p><p className="mt-5 text-sm leading-7 text-[#526071]">A Aliança Girassol nasce para tornar essas condições visíveis e construir caminhos com mães e empresas. O foco inicial proposto é Belo Horizonte e região, com mães cuidadoras de crianças com TEA.</p><Link href="/nossa-historia" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#8b5e11] underline">Conheça a nossa história <ArrowUpRight size={16} /></Link></div>
          </div>
            <div className="mt-16 border-t border-[#d8d2c4] pt-10">
              <p className="text-xs font-bold tracking-[0.16em] text-[#976915]">A PROPOSTA DA ALIANÇA GIRASSOL</p>
              <h3 className="mt-4 max-w-3xl text-2xl font-extrabold tracking-tight sm:text-3xl">Um piloto construído a partir da realidade do cuidado.</h3>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[#526071]">O projeto propõe ouvir mães cuidadoras e empresas para testar oportunidades de trabalho com flexibilidade. O foco e as metas abaixo pertencem à proposta da Aliança.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { value: "BH e região", label: "Território inicial proposto", detail: "Belo Horizonte e região metropolitana." },
                  { value: "20–50", label: "Meta de mães no piloto", detail: "Foco inicial em mães cuidadoras de crianças com TEA." },
                  { value: "5–10", label: "Meta de empresas no piloto", detail: "Pequenas e médias empresas abertas a oportunidades flexíveis." },
                ].map(item => <article key={item.value} className="flex flex-col rounded-2xl border border-[#e4ddca] bg-white p-6"><p className="text-3xl font-extrabold tracking-tight text-[#a36b0c]">{item.value}</p><h4 className="mt-3 font-bold">{item.label}</h4><p className="mt-3 flex-1 text-sm leading-6 text-[#526071]">{item.detail}</p></article>)}
              </div>
              <p className="mt-5 text-xs leading-6 text-[#526071]">As quantidades são metas propostas para validação, não participantes ou resultados alcançados.</p>
              <h4 className="mt-8 text-lg font-bold">O contexto de mães e crianças com TEA</h4>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <article className="rounded-2xl border border-[#e4ddca] bg-white p-6">
                  <p className="text-3xl font-extrabold tracking-tight text-[#a36b0c]">2,6%</p>
                  <p className="mt-3 text-sm leading-6 text-[#526071]">das crianças de 5 a 9 anos no Brasil tinham diagnóstico de autismo declarado por informante no Censo 2022. Estimativa preliminar da amostra, não uma contagem de participantes da Aliança.</p>
                  <a href="https://sidra.ibge.gov.br/tabela/10145" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-bold text-[#80580e] underline">Consultar tabela oficial do IBGE ↗</a>
                  <p className="mt-2 text-xs leading-6 text-[#526071]">Na tabela, selecione o percentual de pessoas com diagnóstico de autismo e o grupo de 5 a 9 anos.</p>
                </article>
                <article className="rounded-2xl border border-[#e4ddca] bg-white p-6">
                  <p className="text-3xl font-extrabold tracking-tight text-[#a36b0c]">11 mães</p>
                  <p className="mt-3 text-sm leading-6 text-[#526071]">participaram de um estudo brasileiro de 2023 sobre mães de crianças com TEA de 2 a 9 anos. A maioria relatou dificuldades para trabalhar associadas às demandas de cuidado. A amostra é pequena e não representa todas as mães.</p>
                  <a href="https://www.scielo.br/j/cadbto/a/STMpXVZhRcfwYLKjxy4KdWF/?lang=pt" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-bold text-[#80580e] underline">Roiz e Figueiredo · estudo de 2023 ↗</a>
                </article>
              </div>
              <p className="mt-4 text-xs leading-6 text-[#526071]">Esses estudos são referências externas sobre TEA e cuidado, não resultados, participantes ou impacto da Aliança Girassol.</p>
              <Link href="/projeto#fontes" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#80580e] underline">Conhecer as fontes de contexto <ArrowUpRight size={16} /></Link>
            </div>
            <SectionNavigation index={1} light /></div>
        </section>

        <section aria-label="Nosso compromisso" className="relative border-y border-white/10 bg-[#0D1B30]">
          <div className="ag-container grid gap-7 py-8 md:grid-cols-3 md:gap-10">
            {benefits.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-4">
                <Icon size={23} strokeWidth={1.5} className="mt-1 shrink-0 text-[#FFB020]" />
                <div><h2 className="text-sm font-bold">{title}</h2><p className="mt-1 text-xs leading-relaxed text-slate-400">{text}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section id="inovacao" className="border-y border-white/8 bg-[#0D1B30] py-20 lg:py-24">
          <div className="ag-container">
            <div className="max-w-2xl"><span className="ag-eyebrow">03 / SOLUÇÃO E INOVAÇÃO</span><h2 className="ag-heading mt-4">Trabalho, desenvolvimento<br />e uma rede para <span className="text-[#FFB020]">florescer.</span></h2><p className="mt-5 text-sm leading-7 text-slate-300">Nossa proposta combina oportunidades com flexibilidade, desenvolvimento e acolhimento. Essa jornada ainda precisa ser validada com mães e empresas.</p></div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {pillars.map(({ icon: Icon, title, text, label }, index) => (
                <article key={title} className="border-t border-white/15 pt-7">
                  <div className="mb-7 flex items-center justify-between"><Icon size={27} strokeWidth={1.5} className="text-[#FFB020]" /><span className="font-mono text-xs text-slate-400">0{index + 1} / {label}</span></div>
                  <h3 className="max-w-[280px] text-xl font-bold leading-snug">{title}</h3><p className="mt-4 text-sm leading-7 text-slate-400">{text}</p>
                </article>
              ))}
            </div>
            <SectionNavigation index={2} />
          </div>
        </section>

        <section id="como-comecar" className="ag-container py-20 lg:py-28">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><span className="ag-eyebrow">04 / DOIS CAMINHOS. UM MESMO PROPÓSITO.</span><h2 className="ag-heading mt-4">Uma conexão que<br /><span className="text-[#FFB020]">faz sentido para todos.</span></h2></div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">Para quem busca uma oportunidade e para quem quer abrir espaço para talentos. Escolha por onde começar.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { icon: Heart, title: "Para mães cuidadoras", subtitle: "Seu próximo passo, no seu tempo.", steps: ["Descubra oportunidades com flexibilidade explícita.", "Explore habilidades e novas possibilidades.", "Simule sua candidatura, sem compromisso."], href: "/login/mae", cta: "Conhecer a experiência das mães", primary: true },
              { icon: Building2, title: "Para empresas", subtitle: "Inclusão que começa na oportunidade.", steps: ["Desenhe vagas que respeitam diferentes rotinas.", "Conheça talentos além das pausas na carreira.", "Experimente um processo seletivo mais humano."], href: "/empresas", cta: "Conhecer a experiência das empresas", primary: false },
            ].map(({ icon: Icon, title, subtitle, steps, href, cta, primary }) => (
              <article key={title} className={`rounded-3xl border p-6 sm:p-9 ${primary ? "border-[#FFB020]/25 bg-gradient-to-br from-[#FFB020]/8 to-[#102039]" : "border-white/12 bg-[#101F35]"}`}>
                <div className="mb-8 flex items-center gap-4"><div className="rounded-2xl border border-[#FFB020]/20 bg-[#FFB020]/10 p-3 text-[#FFB020]"><Icon size={23} /></div><div><h3 className="text-xl font-bold">{title}</h3><p className="mt-1 text-sm text-slate-400">{subtitle}</p></div></div>
                <ol className="space-y-5">{steps.map((step, index) => <li key={step} className="flex items-center gap-4 text-sm leading-relaxed text-slate-300"><span className="shrink-0 font-mono text-xs text-[#FFB020]">0{index + 1}</span>{step}</li>)}</ol>
                <Link href={href} className={`ag-button mt-9 w-full text-center ${primary ? "ag-button-primary" : "ag-button-secondary"}`}>{cta}<ArrowRight size={17} className="shrink-0" /></Link>
              </article>
            ))}
          </div>
          <SectionNavigation index={3} />
        </section>

        <section className="ag-container grid items-center gap-12 py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-24 lg:py-28">
          <div><span className="ag-eyebrow">FLEXIBILIDADE NÃO É UM DETALHE</span><h2 className="ag-heading mt-4">Antes de um currículo,<br />existe <span className="text-[#FFB020]">uma vida.</span></h2><p className="mt-6 text-base leading-7 text-slate-300">Uma jornada profissional não deveria exigir que uma mãe escolhesse entre cuidar e ter autonomia financeira.</p><p className="mt-4 text-sm leading-7 text-slate-400">Nossa proposta olha para habilidades, disponibilidade e necessidades de flexibilidade. Sem reduzir uma pessoa à sua rotina de cuidado.</p><Link href="/nossa-historia" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#FFB020]">Conheça a nossa história <ArrowUpRight size={17} /></Link></div>
          <div className="relative rounded-3xl border border-white/12 bg-[#101F35] p-6 sm:p-9">
            <div className="mb-7 flex items-center justify-between gap-4"><span className="text-xs font-semibold tracking-wide text-slate-400">COMO A CONEXÃO É PENSADA</span><Sparkles size={19} className="text-[#FFB020]" /></div>
            {[
              { label: "O que você sabe fazer", value: "Habilidades e experiências" },
              { label: "Como sua rotina funciona", value: "Disponibilidade e preferências" },
              { label: "O que a oportunidade oferece", value: "Jornada, remuneração e flexibilidade" },
            ].map(item => <div key={item.label} className="mb-3 flex items-start gap-3 rounded-xl border border-white/7 bg-white/3 p-4"><Check size={17} className="mt-1 shrink-0 text-[#FFB020]" /><div><p className="text-sm font-semibold">{item.label}</p><p className="mt-1 text-xs leading-relaxed text-slate-400">{item.value}</p></div></div>)}
            <div className="my-4 flex justify-center text-slate-400"><ArrowDown size={19} /></div>
            <p className="rounded-xl border border-[#FFB020]/20 bg-[#FFB020]/8 p-4 text-center text-sm font-semibold text-[#FFD287]">Uma oportunidade que respeita seu momento.</p>
            <p className="mt-4 text-center text-xs leading-relaxed text-slate-400">Modelo com critérios explicáveis. Não é uma avaliação por IA nem uma chance de contratação.</p>
          </div>
        </section>

        <section id="conexao" className="ag-container py-20 lg:py-28">
          <div className="max-w-3xl"><p className="ag-eyebrow">05 / DA BARREIRA À POSSIBILIDADE</p><h2 className="ag-heading mt-4">Uma conexão se constrói <span className="text-[#FFB020]">em conjunto.</span></h2><p className="mt-5 text-sm leading-7 text-slate-300">Imagine uma mãe que pode trabalhar pela manhã e uma vaga com jornada integral. Antes de descartar a oportunidade, é possível conversar sobre as condições.</p></div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">{[
            { number: "01", title: "A mãe escolhe", text: "Apresenta habilidades e disponibilidade profissional, sem precisar compartilhar informações da criança." },
            { number: "02", title: "A empresa avalia", text: "Conhece as condições da vaga e considera ajustes possíveis para sua operação." },
            { number: "03", title: "A conexão avança", text: "Com informações claras, a candidata decide se quer seguir e acompanha as etapas." },
          ].map(item => <article key={item.number} className="rounded-2xl border border-white/10 bg-[#101F35] p-6"><span className="text-sm font-bold text-[#FFB020]">{item.number} /</span><h3 className="mt-5 text-xl font-bold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p></article>)}</div>
          <p className="mt-5 text-xs leading-6 text-slate-400">Situação ilustrativa. O ajuste depende da empresa e não garante contratação.</p>
          <SectionNavigation index={4} />
        </section>

        <section id="rede" className="ag-container py-20 lg:py-24" aria-labelledby="piloto-titulo">
          <div className="mb-10 max-w-3xl"><span className="ag-eyebrow">06 / UMA REDE DE APOIO EM CONSTRUÇÃO</span><h2 className="ag-heading mt-4">Cuidar da conexão é um trabalho <span className="text-[#FFB020]">em rede.</span></h2><p className="mt-5 text-sm leading-7 text-slate-300">Mães, empresas e possíveis instituições de apoio têm papéis diferentes nessa jornada. A proposta é construir responsabilidades em conjunto, com acordos e parcerias ainda a confirmar.</p></div>
          <div className="mb-10 grid gap-4 md:grid-cols-3">{[{ title: "Mães cuidadoras", text: "Apresentam suas habilidades e escolhem como participar." }, { title: "Empresas", text: "Avaliam condições de trabalho e oportunidades mais inclusivas." }, { title: "Rede de apoio", text: "Pode contribuir com formação, escuta e encaminhamentos, conforme acordos futuros." }].map(item => <article key={item.title} className="rounded-2xl border border-white/10 bg-[#101F35] p-6"><h3 className="font-bold text-[#FFD287]">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p></article>)}</div>
          <div id="piloto">
          <div className="rounded-3xl border border-[#FFB020]/20 bg-[#101F35] p-6 sm:p-10">
            <span className="ag-eyebrow">PRÓXIMOS PASSOS</span>
            <h2 id="piloto-titulo" className="ag-heading mt-4">Como será o <span className="text-[#FFB020]">piloto.</span></h2>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-300">A proposta está em validação. Antes de receber participantes reais, a equipe precisa concluir os testes de segurança, os procedimentos de privacidade e a preparação operacional.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/3 p-5"><h3 className="font-bold text-[#FFD287]">Público e região</h3><p className="mt-3 text-sm leading-7 text-slate-300">Foco inicial em mães cuidadoras de crianças com TEA e empresas de Belo Horizonte e região.</p></div>
              <div className="rounded-2xl border border-white/10 bg-white/3 p-5"><h3 className="font-bold text-[#FFD287]">Metas propostas</h3><p className="mt-3 text-sm leading-7 text-slate-300">Validar a proposta com 20 a 50 mães e 5 a 10 pequenas e médias empresas. São metas, não resultados alcançados.</p></div>
              <div className="rounded-2xl border border-white/10 bg-white/3 p-5"><h3 className="font-bold text-[#FFD287]">Aprender e ajustar</h3><p className="mt-3 text-sm leading-7 text-slate-300">Ouvir mães e empresas, testar oportunidades flexíveis e acompanhar candidaturas, entrevistas e contratações registradas.</p></div>
            </div>
            <Link href="/como-funciona" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#FFD287] underline">Conheça a proposta completa <ArrowRight size={17} /></Link>
          </div>
          </div>
          <SectionNavigation index={5} />
        </section>

        <section id="impacto" className="bg-[#f6f3e9] py-20 text-[#122238] lg:py-28">
          <div className="ag-container"><div className="grid gap-6 lg:grid-cols-2"><div><p className="text-xs font-bold tracking-[0.16em] text-[#976915]">07 / IMPACTO QUE QUEREMOS ACOMPANHAR</p><h2 className="mt-5 text-[clamp(2.2rem,4vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.05em]">Uma oportunidade pode fazer <span className="text-[#a36b0c]">florescer outras.</span></h2></div><p className="max-w-xl self-end text-sm leading-7 text-[#526071]">Queremos acompanhar cada etapa com transparência: participação, candidaturas, entrevistas, contratações e permanência. As contribuições abaixo são objetivos, não resultados já alcançados.</p></div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">{[{ number: "05", title: "Igualdade de gênero", text: "Ampliar escolhas profissionais e reconhecer as barreiras enfrentadas pelas mulheres." }, { number: "08", title: "Trabalho decente", text: "Conectar talentos a condições de trabalho claras e acompanhar oportunidades." }, { number: "10", title: "Redução das desigualdades", text: "Construir uma jornada acessível, respeitosa e atenta às diferentes realidades." }].map(item => <article key={item.number} className="rounded-2xl border border-[#e4ddca] bg-white p-6"><span className="text-xs font-bold tracking-widest text-[#976915]">ODS {item.number}</span><h3 className="mt-4 text-lg font-bold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-[#526071]">{item.text}</p></article>)}</div>
            <p className="mt-5 text-xs leading-6 text-[#526071]">Contribuições pretendidas, sem certificação ESG ou substituição dos indicadores oficiais.</p>
            <SectionNavigation index={6} light />
          </div>
        </section>

        <section id="historia" className="ag-container py-20 lg:py-24"><div className="grid items-center gap-10 lg:grid-cols-2"><div><p className="ag-eyebrow">08 / HISTÓRIA E PROPÓSITO</p><h2 className="ag-heading mt-4">Toda transformação começa com <span className="text-[#FFB020]">uma história.</span></h2><p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">A Aliança Girassol nasceu do desejo de construir caminhos profissionais que respeitem a vida e a rotina de cuidado. O girassol representa a força de seguir em busca de novas possibilidades.</p><Link href="/nossa-historia" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#FFD287] underline">Conheça nossa história <ArrowUpRight size={17} /></Link></div><div className="rounded-3xl border border-[#FFB020]/20 bg-[#14243a] p-7 sm:p-10"><p className="ag-eyebrow">POR DENTRO DA ALIANÇA</p><h3 className="mt-4 text-2xl font-bold sm:text-3xl">Uma visão. Um projeto. Muitos caminhos.</h3><p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">Conheça o sumário executivo, o Lean Canvas, o plano do piloto, os indicadores e o roteiro de apresentação em um só lugar.</p><Link href="/projeto" className="ag-button ag-button-primary mt-7">Acessar a área do projeto <ArrowUpRight size={18} /></Link></div></div>
          <div id="video-alianca" className="scroll-mt-24 mt-16 grid items-center gap-8 rounded-3xl border border-[#FFB020]/20 bg-[#101F35] p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div><p className="ag-eyebrow">NOSSA HISTÓRIA EM VÍDEO</p><h3 className="mt-4 text-2xl font-bold sm:text-3xl">Inclusão que acolhe. Trabalho que transforma.</h3><p className="mt-4 text-sm leading-7 text-slate-300">Assista ao vídeo da Aliança Girassol e conheça nosso propósito.</p><a href="https://www.youtube.com/watch?v=5CmCqduLQGU&t=6s" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#FFD287] underline">Assistir no YouTube <ArrowUpRight size={16} /></a></div>
            <div className="aspect-video overflow-hidden rounded-2xl bg-black"><iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/5CmCqduLQGU?start=6" title="Aliança Girassol: inclusão que acolhe; trabalho que transforma" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
          </div><SectionNavigation index={7} /></section>

        <section id="contato" className="border-t border-white/8 bg-[#101F35] py-20"><div className="ag-container"><span className="ag-eyebrow">09 / VAMOS CAMINHAR JUNTOS</span><h2 className="ag-heading mt-4">Conheça a Aliança <span className="text-[#FFB020]">por dentro.</span></h2><p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300">Explore o projeto, entenda a proposta ou experimente os espaços de demonstração para mães e empresas.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/comece-gratis" className="ag-button ag-button-primary">Explorar o protótipo <ArrowUpRight size={18} /></Link><Link href="/como-funciona" className="ag-button ag-button-secondary">Como funciona <ArrowRight size={18} /></Link></div><SectionNavigation index={8} /></div></section>

        <section id="duvidas" className="border-t border-white/8 bg-[#0D1B30] py-20">
          <div className="ag-container"><div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div><span className="ag-eyebrow">10 / CLAREZA EM CADA PASSO</span><h2 className="ag-heading mt-4">Antes de começar,<br />vale saber.</h2><p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">Este é um protótipo em validação. A transparência também faz parte do cuidado.</p></div>
            <div>{questions.map(({ question, answer }) => <details key={question} className="group border-b border-white/12 py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold leading-relaxed [&::-webkit-details-marker]:hidden">{question}<ChevronDown size={18} className="shrink-0 text-[#FFB020] transition-transform group-open:rotate-180" /></summary><p className="mt-4 pr-5 text-sm leading-7 text-slate-400">{answer}</p></details>)}</div>
          </div><SectionNavigation index={9} /></div>
        </section>

        <section className="ag-container py-20 lg:py-24">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#FFB020]/20 bg-gradient-to-br from-[#233044] via-[#132339] to-[#172735] px-6 py-14 text-center sm:px-12">
            <img src="/imagens/girassol.png" alt="" width={56} height={56} loading="lazy" className="mx-auto mb-6" />
            <h2 className="ag-heading">Toda nova possibilidade<br />começa com <span className="text-[#FFB020]">uma conexão.</span></h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-300">Conheça o Aliança Girassol por dentro. Dois perfis, uma experiência feita para colocar as pessoas em primeiro lugar.</p>
            <Link href="/comece-gratis" className="ag-button ag-button-primary mt-8">Experimentar o protótipo <ArrowUpRight size={18} /></Link>
          </div>
        </section>
      </main>
      <footer className="border-t border-white/10 bg-[#080F1D] py-9">
        <div className="ag-container flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div><Link href="/" className="inline-flex items-center gap-2.5 font-bold"><img src="/imagens/girassol.png" alt="" width={30} height={30} />Aliança <span className="-ml-1 text-[#FFB020]">Girassol</span></Link><p className="mt-3 text-xs text-slate-400">Tecnologia que aproxima. Cuidado que transforma.</p></div>
          <nav aria-label="Rodapé" className="flex flex-wrap gap-5 text-xs text-slate-400"><Link href="/nossa-historia" className="hover:text-white">Nossa história</Link><Link href="/projeto" className="hover:text-white">O projeto</Link><Link href="/como-funciona" className="hover:text-white">Como funciona</Link><Link href="/privacidade" className="hover:text-white">Privacidade</Link><Link href="/comece-gratis" className="hover:text-white">Explorar protótipo</Link></nav>
          <p className="text-xs text-slate-400">© {new Date().getFullYear()} Aliança Girassol<br /><span className="mt-1 inline-block">Protótipo demonstrativo</span></p>
        </div>
      </footer>
    </div>
  );
}
