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

export default function Home() {
  const { account, loading, startDemo } = useAuth();
  const [, navigate] = useLocation();
  const exploreDemo = async (type: UserType) => {
    if (account && !window.confirm("Para abrir a demonstração, você sairá da sua conta. Deseja continuar?")) return;
    if (await startDemo(type)) navigate(`/dashboard/${type}`);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0A1628] text-white">
      <Header transparent />
      <main id="conteudo-principal" tabIndex={-1}>
        <section className="relative isolate overflow-hidden pt-32 md:flex md:min-h-[790px] md:items-center md:pb-24 lg:pt-40">
          <div className="absolute inset-y-0 right-0 -z-10 hidden w-[88%] md:block">
            <img src="/imagens/mae-e-filho.webp" alt="" fetchPriority="high" className="h-full w-full object-cover object-[68%_center]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628] via-[#0A1628]/45 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-[#0A1628]/20" />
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
              <p className="mt-5 flex items-center gap-2 text-xs text-slate-400"><Play size={12} /> Protótipo interativo · Sem cadastro · Sem dados reais</p>
            </motion.div>
            <div className="absolute -bottom-14 right-8 hidden max-w-[290px] rounded-2xl border border-white/15 bg-[#0D1F3C]/85 p-5 shadow-2xl backdrop-blur-xl xl:block">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#FFD287]"><Sparkles size={15} /> Uma nova possibilidade</div>
              <p className="text-sm font-bold">Assistente Administrativa</p>
              <div className="mt-2 flex gap-2 text-[11px] text-slate-300"><span className="rounded-md bg-white/8 px-2 py-1">Remoto</span><span className="rounded-md bg-white/8 px-2 py-1">Horário flexível</span></div>
              <Link href="/login/mae" className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-300">Explore uma vaga de exemplo <ArrowUpRight size={15} /></Link>
            </div>
          </div>
          <div className="relative mt-6 h-[320px] md:hidden">
            <img src="/imagens/mae-e-filho.webp" alt="Mãe abraçando seu filho em meio a girassóis iluminados" className="h-full w-full object-cover object-[72%_55%]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-transparent to-[#0A1628]" />
          </div>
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

        <section id="como-comecar" className="ag-container py-20 lg:py-28">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><span className="ag-eyebrow">DOIS CAMINHOS. UM MESMO PROPÓSITO.</span><h2 className="ag-heading mt-4">Uma conexão que<br /><span className="text-[#FFB020]">faz sentido para todos.</span></h2></div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">Para quem busca uma oportunidade e para quem quer abrir espaço para talentos. Escolha por onde começar.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { icon: Heart, title: "Para mães cuidadoras", subtitle: "Seu próximo passo, no seu tempo.", steps: ["Descubra oportunidades com flexibilidade explícita.", "Explore habilidades e novas possibilidades.", "Simule sua candidatura, sem compromisso."], href: "/login/mae", cta: "Conhecer a experiência das mães", primary: true },
              { icon: Building2, title: "Para empresas", subtitle: "Inclusão que começa na oportunidade.", steps: ["Desenhe vagas que respeitam diferentes rotinas.", "Conheça talentos além das pausas na carreira.", "Experimente um processo seletivo mais humano."], href: "/login/empresa", cta: "Conhecer a experiência das empresas", primary: false },
            ].map(({ icon: Icon, title, subtitle, steps, href, cta, primary }) => (
              <article key={title} className={`rounded-3xl border p-6 sm:p-9 ${primary ? "border-[#FFB020]/25 bg-gradient-to-br from-[#FFB020]/8 to-[#102039]" : "border-white/12 bg-[#101F35]"}`}>
                <div className="mb-8 flex items-center gap-4"><div className="rounded-2xl border border-[#FFB020]/20 bg-[#FFB020]/10 p-3 text-[#FFB020]"><Icon size={23} /></div><div><h3 className="text-xl font-bold">{title}</h3><p className="mt-1 text-sm text-slate-400">{subtitle}</p></div></div>
                <ol className="space-y-5">{steps.map((step, index) => <li key={step} className="flex items-center gap-4 text-sm leading-relaxed text-slate-300"><span className="shrink-0 font-mono text-xs text-[#FFB020]">0{index + 1}</span>{step}</li>)}</ol>
                <Link href={href} className={`ag-button mt-9 w-full text-center ${primary ? "ag-button-primary" : "ag-button-secondary"}`}>{cta}<ArrowRight size={17} className="shrink-0" /></Link>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-white/8 bg-[#0D1B30] py-20 lg:py-24">
          <div className="ag-container">
            <div className="max-w-2xl"><span className="ag-eyebrow">MAIS QUE UM PORTAL DE VAGAS</span><h2 className="ag-heading mt-4">Trabalho, desenvolvimento<br />e uma rede para <span className="text-[#FFB020]">florescer.</span></h2></div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {pillars.map(({ icon: Icon, title, text, label }, index) => (
                <article key={title} className="border-t border-white/15 pt-7">
                  <div className="mb-7 flex items-center justify-between"><Icon size={27} strokeWidth={1.5} className="text-[#FFB020]" /><span className="font-mono text-xs text-slate-400">0{index + 1} / {label}</span></div>
                  <h3 className="max-w-[280px] text-xl font-bold leading-snug">{title}</h3><p className="mt-4 text-sm leading-7 text-slate-400">{text}</p>
                </article>
              ))}
            </div>
          </div>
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

        <section id="piloto" className="ag-container py-20 lg:py-24" aria-labelledby="piloto-titulo">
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
        </section>

        <section className="border-t border-white/8 bg-[#0D1B30] py-20">
          <div className="ag-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div><span className="ag-eyebrow">CLAREZA EM CADA PASSO</span><h2 className="ag-heading mt-4">Antes de começar,<br />vale saber.</h2><p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">Este é um protótipo em validação. A transparência também faz parte do cuidado.</p></div>
            <div>{questions.map(({ question, answer }) => <details key={question} className="group border-b border-white/12 py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold leading-relaxed [&::-webkit-details-marker]:hidden">{question}<ChevronDown size={18} className="shrink-0 text-[#FFB020] transition-transform group-open:rotate-180" /></summary><p className="mt-4 pr-5 text-sm leading-7 text-slate-400">{answer}</p></details>)}</div>
          </div>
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
          <nav aria-label="Rodapé" className="flex flex-wrap gap-5 text-xs text-slate-400"><Link href="/nossa-historia" className="hover:text-white">Nossa história</Link><Link href="/como-funciona" className="hover:text-white">Como funciona</Link><Link href="/privacidade" className="hover:text-white">Privacidade</Link><Link href="/comece-gratis" className="hover:text-white">Explorar protótipo</Link></nav>
          <p className="text-xs text-slate-400">© {new Date().getFullYear()} Aliança Girassol<br /><span className="mt-1 inline-block">Protótipo demonstrativo</span></p>
        </div>
      </footer>
    </div>
  );
}
