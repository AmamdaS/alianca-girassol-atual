import { Link, useLocation } from "wouter";
import {
  ArrowRight, ArrowUpRight, BarChart3, BriefcaseBusiness, Building2,
  Check, FileText, Heart, Play, ShieldCheck, Users,
} from "lucide-react";
import Header from "@/components/Header";
import { useAuth } from "@/contexts/AuthContext";

const practiceSteps = [
  {
    title: "A empresa informa jornada e flexibilidade",
    text: "O RH descreve modalidade, dias, horários e condições negociáveis antes de publicar a oportunidade.",
  },
  {
    title: "A mãe avalia e escolhe o que compartilhar",
    text: "Ela consulta os detalhes da vaga e decide quais informações profissionais autoriza apresentar à empresa.",
  },
  {
    title: "O RH acompanha a seleção",
    text: "A empresa recebe as candidaturas, abre os perfis autorizados e acompanha cada etapa do processo.",
  },
];

const pilotGoals = [
  { value: "20–50", label: "mães cuidadoras", detail: "Público que se pretende ouvir e envolver na validação." },
  { value: "5–10", label: "empresas", detail: "Pequenas e médias empresas dispostas a testar a proposta." },
  { value: "BH e região", label: "território inicial", detail: "Recorte geográfico proposto para o piloto." },
];

export default function Home() {
  const { account, loading, startDemo } = useAuth();
  const [, navigate] = useLocation();

  async function openDemo() {
    if (account && !window.confirm("Para abrir a demonstração, você sairá da sua conta. Deseja continuar?")) return;
    if (await startDemo("empresa")) navigate("/dashboard/empresa");
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0A1628] text-white">
      <a href="#conteudo-principal" className="ag-skip-link">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo-principal" tabIndex={-1}>
        <section id="inicio" aria-labelledby="entrada-titulo" className="border-b border-white/10">
          <div className="ag-container grid items-center gap-12 pb-16 pt-28 sm:pt-32 lg:min-h-[820px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:pb-20 lg:pt-28">
            <div className="max-w-[680px]">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#FFB020]/30 bg-[#FFB020]/10 px-4 py-2 text-xs font-bold tracking-wide text-[#FFD287]">
                <Heart size={15} aria-hidden="true" /> HRTech de impacto social · protótipo em validação
              </p>
              <h1 id="entrada-titulo" className="mt-7 text-[clamp(2.55rem,5vw,4.65rem)] font-extrabold leading-[1.07] tracking-[-0.05em]">
                Oportunidades de trabalho para <span className="text-[#FFB020]">mães cuidadoras</span>
              </h1>
              <p className="mt-6 max-w-[610px] text-base leading-8 text-slate-300 sm:text-lg">
                A Aliança Girassol foi criada para mães cuidadoras de crianças com TEA e empresas que oferecem oportunidades com condições claras de jornada e flexibilidade.
              </p>
              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <Link href="/login/mae" className="ag-button ag-button-primary sm:min-w-[210px]">
                  Acessar como mãe <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
                <Link href="/login/empresa" className="ag-button ag-button-secondary sm:min-w-[220px]">
                  Acessar como empresa <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
                <button type="button" disabled={loading} onClick={() => void openDemo()} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-sm font-bold text-[#FFD287] underline decoration-[#FFB020]/50 underline-offset-4 hover:text-white disabled:opacity-60">
                  <Play size={16} aria-hidden="true" /> Ver demonstração
                </button>
                <span className="text-xs leading-6 text-slate-400">Vagas, pessoas e indicadores fictícios.</span>
              </div>
            </div>
            <figure className="min-w-0 lg:justify-self-end">
              <div className="overflow-hidden rounded-3xl border border-[#FFB020]/25 bg-[#101F35] shadow-2xl shadow-black/20">
                <picture>
                  <source
                    media="(max-width: 639px)"
                    srcSet="/imagens/mae-e-filho-home-480.webp 480w, /imagens/mae-e-filho-home-768.webp 768w"
                    sizes="100vw"
                  />
                  <img
                    src="/imagens/mae-e-filho-home-768.webp"
                    srcSet="/imagens/mae-e-filho-home-768.webp 768w, /imagens/mae-e-filho-home-1200.webp 1200w"
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    width={768}
                    height={512}
                    fetchPriority="high"
                    alt="Mãe e filho entre girassóis. Imagem ilustrativa."
                    className="aspect-[3/2] h-auto w-full object-cover object-[66%_center] lg:aspect-square"
                  />
                </picture>
              </div>
              <figcaption className="mt-3 text-xs leading-6 text-slate-400">Cuidado e vida profissional na mesma jornada.</figcaption>
            </figure>
          </div>
        </section>

        <section id="como-funciona-pratica" aria-labelledby="pratica-titulo" className="scroll-mt-20 bg-[#f6f3e9] py-20 text-[#122238] lg:py-24">
          <div className="ag-container">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#80580e]">Como funciona na prática</p>
              <h2 id="pratica-titulo" className="mt-4 text-[clamp(2.15rem,4vw,3.65rem)] font-extrabold leading-[1.1] tracking-[-0.045em]">
                Da oportunidade clara ao acompanhamento da seleção.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#526071]">Uma mesma conexão, com informações objetivas para a candidata e para a empresa.</p>
            </div>

            <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
              <figure className="min-w-0">
                <div className="overflow-hidden rounded-3xl border border-[#d8d2c4] bg-white shadow-xl shadow-[#122238]/10">
                  <div className="flex flex-col gap-2 border-b border-[#e4ddca] bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                    <p className="text-sm font-extrabold text-[#122238]">Painel empresarial • demonstração</p>
                    <span className="w-fit rounded-full bg-[#80580e]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#80580e]">Dados fictícios</span>
                  </div>
                  <picture>
                    <source media="(max-width: 639px)" srcSet="/imagens/painel-empresarial-demo-mobile.webp" width={390} height={785} />
                    <img
                      src="/imagens/painel-empresarial-demo-desktop.webp"
                      width={768}
                      height={1000}
                      loading="lazy"
                      alt="Painel empresarial demonstrativo com a vaga fictícia Assistente Administrativa, duas candidaturas em etapas diferentes e a ação Ver perfil."
                      className="h-auto w-full bg-[#0A1628]"
                    />
                  </picture>
                </div>
                <figcaption className="mt-4 text-xs leading-6 text-[#526071]">
                  Captura real da prévia. A vaga “Assistente Administrativa” permite abrir o perfil autorizado e acompanhar a seleção.
                </figcaption>
              </figure>

              <ol className="grid gap-5">
                {practiceSteps.map((step, index) => (
                  <li key={step.title} className="rounded-2xl border border-[#ddd6c6] bg-white p-6">
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#80580e] text-sm font-extrabold text-white">{index + 1}</span>
                    <h3 className="mt-4 text-xl font-extrabold leading-snug">{step.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#526071]">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2" aria-label="Disponibilidade das funcionalidades">
              <div className="rounded-2xl border border-[#80580e]/25 bg-[#80580e]/5 p-6">
                <h3 className="flex items-center gap-2 font-extrabold text-[#6f4d0b]"><Play size={18} aria-hidden="true" /> Disponível na demonstração</h3>
                <p className="mt-3 text-sm leading-7 text-[#526071]">Vagas, candidaturas, perfis, entrevistas, propostas, contratações, permanência e relatórios podem ser explorados com registros fictícios, sem alterar o piloto.</p>
              </div>
              <div className="rounded-2xl border border-[#d8d2c4] bg-white p-6">
                <h3 className="flex items-center gap-2 font-extrabold"><ShieldCheck size={18} aria-hidden="true" /> Piloto autenticado</h3>
                <p className="mt-3 text-sm leading-7 text-[#526071]">Publicação, candidatura e recebimento pelo RH estão implementados com Supabase e regras de acesso. O percurso entre duas contas e as etapas avançadas ainda precisam de validação em ambiente isolado.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="piloto-modelo" aria-labelledby="piloto-titulo" className="scroll-mt-20 border-t border-white/10 bg-[#0D1B30] py-20 lg:py-24">
          <div className="ag-container">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFD287]">Piloto e modelo empresarial</p>
              <h2 id="piloto-titulo" className="mt-4 text-[clamp(2.15rem,4vw,3.65rem)] font-extrabold leading-[1.1] tracking-[-0.045em]">
                Gratuito para as mães. Construído com as empresas.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-300">A proposta prevê acesso gratuito para as beneficiárias. O modelo comercial para empresas está em validação, sem cobranças na demonstração.</p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="grid gap-5">
                <article className="rounded-2xl border border-[#FFB020]/25 bg-[#FFB020]/8 p-6">
                  <Heart size={23} className="text-[#FFB020]" aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-extrabold">Para mães cuidadoras</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">Cadastro e acesso às oportunidades sem mensalidade, com controle sobre os dados profissionais compartilhados.</p>
                </article>
                <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <Building2 size={23} className="text-[#FFB020]" aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-extrabold">Para empresas</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">Planos, limites e condições comerciais são hipóteses em validação. Nenhum faturamento ou contrato é apresentado como resultado real.</p>
                </article>
              </div>
              <article className="rounded-2xl border border-white/10 bg-[#101F35] p-6 sm:p-8">
                <div className="flex items-center gap-3"><BriefcaseBusiness size={25} className="text-[#FFB020]" aria-hidden="true" /><h3 className="text-2xl font-extrabold">O benefício para o RH</h3></div>
                <ul className="mt-7 grid gap-5">
                  {[
                    "Publicar oportunidades com jornada, modalidade e flexibilidade explícitas.",
                    "Acompanhar candidaturas e as etapas da seleção em um único fluxo.",
                    "Consultar indicadores agregados e relatórios internos, sem apresentá-los como certificação ESG oficial.",
                  ].map(item => <li key={item} className="flex items-start gap-3 text-sm leading-7 text-slate-300"><Check size={19} className="mt-1 shrink-0 text-[#FFB020]" aria-hidden="true" />{item}</li>)}
                </ul>
              </article>
            </div>

            <div className="mt-12 rounded-3xl border border-[#FFB020]/25 bg-[#101F35] p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFD287]">Metas do piloto</p><h3 className="mt-2 text-2xl font-extrabold">O que a proposta pretende validar</h3></div>
                <p className="text-xs font-semibold text-slate-400">Metas, não resultados alcançados.</p>
              </div>
              <div className="mt-7 grid gap-6 border-t border-white/10 pt-7 sm:grid-cols-3">
                {pilotGoals.map(goal => <div key={goal.value}><p className="text-3xl font-extrabold tracking-tight text-[#FFB020]">{goal.value}</p><h4 className="mt-2 font-bold text-white">{goal.label}</h4><p className="mt-2 text-xs leading-6 text-slate-400">{goal.detail}</p></div>)}
              </div>
            </div>

            <nav aria-label="Aprofundar conhecimento sobre a Aliança Girassol" className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { href: "/projeto", label: "Área do projeto", Icon: BarChart3 },
                { href: "/nossa-historia", label: "Nossa história", Icon: Users },
                { href: "/como-funciona", label: "Como funciona", Icon: ArrowRight },
                { href: "/projeto#fontes", label: "Pesquisas e fontes", Icon: FileText },
              ].map(({ href, label, Icon }) => <Link key={href} href={href} className="inline-flex min-h-12 items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-bold text-slate-200 hover:border-[#FFB020]/50 hover:text-white"><span className="inline-flex items-center gap-2"><Icon size={17} className="text-[#FFB020]" aria-hidden="true" />{label}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>)}
            </nav>
            <p className="mt-4 text-xs leading-6 text-slate-400">As pesquisas, fontes e explicações metodológicas continuam disponíveis na Área do projeto.</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#080F1D] py-9">
        <div className="ag-container flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
          <div>
            <Link href="/" aria-label="Aliança Girassol — início" className="inline-flex min-h-11 items-center gap-2.5 font-bold"><img src="/imagens/girassol-128.webp" alt="" width={32} height={32} />Aliança <span className="-ml-1 text-[#FFB020]">Girassol</span></Link>
            <p className="mt-2 text-xs leading-6 text-slate-400">Tecnologia que aproxima. Cuidado que transforma.</p>
          </div>
          <nav aria-label="Links essenciais do rodapé" className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-300">
            <Link href="/login/mae" className="inline-flex min-h-11 items-center hover:text-white">Acessar como mãe</Link>
            <Link href="/login/empresa" className="inline-flex min-h-11 items-center hover:text-white">Acessar como empresa</Link>
            <Link href="/privacidade" className="inline-flex min-h-11 items-center hover:text-white">Privacidade</Link>
            <Link href="/projeto#fontes" className="inline-flex min-h-11 items-center hover:text-white">Fontes</Link>
          </nav>
          <p className="text-xs leading-6 text-slate-400">© {new Date().getFullYear()} Aliança Girassol<br />Protótipo em validação</p>
        </div>
      </footer>
    </div>
  );
}
