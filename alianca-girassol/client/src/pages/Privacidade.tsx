import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ArrowUpRight, Eye, LockKeyhole, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";

const dataUses = [
  { data: "Simulação neste navegador", purpose: "Vagas, candidaturas e favoritos fictícios para experimentar o protótipo. A mesma aba pode alternar entre perfis de demonstração.", control: "Armazenados na sessão deste navegador. O controle abaixo reinicia a simulação e encerra o acesso demonstrativo." },
  { data: "Conta e perfil do piloto", purpose: "E-mail para autenticação e dados profissionais, como nome, cidade, habilidades e experiência, para apresentar oportunidades e apoiar escolhas.", control: "A pessoa pode revisar o perfil e as escolhas em Meus dados. Prazo de retenção e descarte ainda dependem de definição." },
  { data: "Candidaturas e consentimentos", purpose: "Acompanhar candidaturas e etapas, registrar autorizações e pedidos de privacidade. O contato é autorizado separadamente em cada candidatura.", control: "Autorizações podem ser revistas; registros mínimos de consentimento permanecem. Uma solicitação de exclusão depende de análise humana." },
  { data: "Informações de cuidado", purpose: "Campos opcionais de rotina, quando autorizados, para estudo futuro de flexibilidade; não são usados no cálculo atual. Não solicitamos nome, documento ou diagnóstico de crianças.", control: "A revogação remove os campos de rotina do perfil ativo; isso não apaga cópias já recebidas ou backups automaticamente." },
  { data: "Acesso e serviços externos", purpose: "A hospedagem e os serviços utilizados podem tratar dados técnicos. O site carrega fontes do Google e apresenta um vídeo incorporado do YouTube em modo de privacidade aprimorada.", control: "Esses serviços têm políticas próprias. O controle local não apaga dados mantidos por eles nem arquivos já baixados." },
];

const rights = [
  "Confirmar a existência do tratamento e solicitar acesso aos seus dados.",
  "Pedir correção de dados incompletos, inexatos ou desatualizados.",
  "Pedir informações sobre compartilhamento e, quando aplicável, sobre decisões automatizadas.",
  "Solicitar anonimização, bloqueio, eliminação, portabilidade ou revogação de consentimento, conforme as hipóteses legais.",
];

export default function Privacidade() {
  const [resetError, setResetError] = useState("");
  const clearDemo = () => {
    if (!window.confirm("Apagar as alterações da demonstração nesta aba e sair do acesso demonstrativo? Sua conta real e os dados do banco não serão apagados.")) return;
    try {
      sessionStorage.removeItem("ag_pilot_demo_v2");
      sessionStorage.removeItem("ag_demo_profile");
      sessionStorage.removeItem("ag_demo_role");
      window.location.reload();
    } catch {
      setResetError("Não foi possível apagar a demonstração neste navegador. Verifique as permissões de armazenamento e tente novamente.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0A1628] text-white">
      <a href="#conteudo-principal" className="ag-skip-link">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo-principal" tabIndex={-1}>
        <section className="ag-container max-w-5xl pb-12 pt-36 sm:pt-40">
          <p className="ag-eyebrow">TRANSPARÊNCIA / ALIANÇA GIRASSOL</p>
          <h1 className="ag-heading mt-5">Privacidade, direitos e <span className="text-[#FFB020]">controle de dados.</span></h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300">Entenda quais informações a plataforma utiliza, quais escolhas você pode fazer e o que ainda precisa ser preparado para receber participantes reais.</p>
          <div className="ag-notice mt-7">Esta é uma versão em validação. Use apenas informações fictícias na demonstração. Não informe dados de crianças, documentos, informações de saúde ou dados confidenciais. Este aviso não é uma certificação de conformidade com a LGPD.</div>
          <nav aria-label="Nesta página" className="mt-8 flex flex-wrap gap-3 text-sm"><a href="#dados" className="rounded-full border border-white/15 px-4 py-2 text-slate-200 hover:border-[#FFB020]">Dados e finalidades</a><a href="#direitos" className="rounded-full border border-white/15 px-4 py-2 text-slate-200 hover:border-[#FFB020]">Seus direitos</a><a href="#controle" className="rounded-full border border-white/15 px-4 py-2 text-slate-200 hover:border-[#FFB020]">Controle de dados</a></nav>
        </section>

        <section className="ag-container max-w-5xl pb-16">
          <div className="grid gap-4 md:grid-cols-3">
            <article className="glass-card rounded-2xl p-6"><ShieldCheck aria-hidden="true" className="text-[#FFB020]" size={24} /><h2 className="mt-5 font-bold">Escolhas separadas</h2><p className="mt-3 text-sm leading-7 text-slate-300">Rotina de cuidado, perfil profissional e comunidade futura têm autorizações independentes.</p></article>
            <article className="glass-card rounded-2xl p-6"><Eye aria-hidden="true" className="text-[#FFB020]" size={24} /><h2 className="mt-5 font-bold">Compartilhamento limitado</h2><p className="mt-3 text-sm leading-7 text-slate-300">O perfil autorizado é apresentado às empresas das vagas às quais a mãe se candidatou. O e-mail depende de autorização de contato.</p></article>
            <article className="glass-card rounded-2xl p-6"><LockKeyhole aria-hidden="true" className="text-[#FFB020]" size={24} /><h2 className="mt-5 font-bold">Controle e limites</h2><p className="mt-3 text-sm leading-7 text-slate-300">Acesse os controles da conta ou reinicie a simulação nesta aba. Cada opção tem um alcance diferente.</p></article>
          </div>
        </section>

        <section id="dados" className="scroll-mt-24 border-y border-white/10 bg-[#101F35] py-16 sm:py-20">
          <div className="ag-container max-w-5xl"><p className="ag-eyebrow">01 / DADOS E FINALIDADES</p><h2 className="ag-heading mt-4">O que acontece com cada informação?</h2><p className="mt-5 max-w-3xl text-sm leading-7 text-slate-300">A Aliança é uma proposta de inclusão profissional para mães cuidadoras e empresas. A identificação do controlador, bases legais, fornecedores e prazos de retenção precisam ser formalizados antes do piloto real.</p>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10"><table className="w-full min-w-[680px] text-left text-sm leading-7"><thead className="bg-white/5 text-xs uppercase tracking-wider text-[#FFD287]"><tr><th scope="col" className="p-4">Informação</th><th scope="col" className="p-4">Finalidade e destino</th><th scope="col" className="p-4">Prazo ou controle</th></tr></thead><tbody>{dataUses.map((row) => <tr key={row.data} className="border-t border-white/10 align-top"><th scope="row" className="p-4 font-semibold text-white">{row.data}</th><td className="p-4 text-slate-300">{row.purpose}</td><td className="p-4 text-slate-300">{row.control}</td></tr>)}</tbody></table></div>
            <p className="mt-4 text-xs leading-6 text-slate-400">Em telas pequenas, deslize a tabela para o lado para ler todas as colunas.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2"><article className="rounded-2xl border border-white/10 p-6"><h3 className="font-bold">Como a compatibilidade funciona</h3><p className="mt-3 text-sm leading-7 text-slate-300">O Índice Girassol usa critérios fixos e explicáveis. Não é uma probabilidade de contratação e não elimina candidatas automaticamente. O MentorGirassol oferece respostas locais, sem envio de mensagens a um provedor de IA nesta versão.</p></article><article className="rounded-2xl border border-white/10 p-6"><h3 className="font-bold">Compartilhamento e infraestrutura</h3><p className="mt-3 text-sm leading-7 text-slate-300">Contas e registros do piloto utilizam Supabase, com regras de acesso por conta. Links e serviços externos têm regras próprias. Papéis, contratos e eventuais transferências internacionais precisam ser revisados antes da operação real.</p></article></div>
          </div>
        </section>

        <section id="direitos" className="ag-container max-w-5xl scroll-mt-24 py-16 sm:py-20"><p className="ag-eyebrow">02 / SEUS DIREITOS</p><h2 className="ag-heading mt-4">Você tem direito de saber e pedir.</h2><p className="mt-5 max-w-3xl text-sm leading-7 text-slate-300">A LGPD prevê direitos para titulares de dados pessoais. O atendimento depende da hipótese legal e da verificação necessária; eventuais obrigações de retenção devem ser explicadas.</p><ul className="mt-7 grid gap-3 md:grid-cols-2">{rights.map((right) => <li key={right} className="flex gap-3 rounded-xl border border-white/10 bg-[#101F35] p-5 text-sm leading-7 text-slate-200"><span aria-hidden="true" className="font-bold text-[#FFB020]">↗</span>{right}</li>)}</ul><div className="mt-7 rounded-2xl border border-[#FFB020]/20 bg-[#FFB020]/5 p-6"><h3 className="font-bold text-[#FFD287]">Como solicitar atendimento</h3><p className="mt-3 text-sm leading-7 text-slate-300">Em uma conta do piloto, Meus dados permite registrar pedidos de acesso, correção ou exclusão para análise humana. Não inclua documentos ou dados de crianças na descrição. O canal público, o responsável e os procedimentos de atendimento ainda precisam ser confirmados pela equipe antes de receber pessoas reais. Na demonstração, nenhum pedido é enviado.</p><Link href="/meus-dados" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#FFD287] underline">Ir para Meus dados <ArrowRight size={16} /></Link></div></section>

        <section id="controle" className="scroll-mt-24 bg-[#f6f3e9] py-16 text-[#122238] sm:py-20"><div className="ag-container max-w-5xl"><p className="text-xs font-bold tracking-[0.16em] text-[#976915]">03 / CONTROLE DE DADOS</p><h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.12] tracking-[-0.04em]">Cada controle tem seu alcance.</h2><div className="mt-8 grid gap-5 md:grid-cols-2"><article className="rounded-2xl border border-[#e4ddca] bg-white p-6 sm:p-7"><h3 className="text-xl font-bold">Dados da conta</h3><p className="mt-3 text-sm leading-7 text-[#526071]">Em Meus dados, é possível revisar o perfil, baixar os registros disponíveis, alterar consentimentos de mãe e registrar uma solicitação. O arquivo não é uma cópia completa de todas as bases. A exclusão da conta não é automática.</p><Link href="/meus-dados" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#80580e] underline">Acessar Meus dados <ArrowUpRight size={16} /></Link></article><article className="rounded-2xl border border-[#e4ddca] bg-white p-6 sm:p-7"><h3 className="text-xl font-bold">Simulação nesta aba</h3><p className="mt-3 text-sm leading-7 text-[#526071]">Apague as alterações de perfil, vagas, candidaturas e favoritos fictícios e saia do acesso demonstrativo nesta aba. Uma nova base fictícia será criada ao reabrir a página. Isso não apaga contas reais, dados no banco, arquivos baixados ou registros de outros serviços.</p><button type="button" onClick={clearDemo} className="mt-5 rounded-xl border border-[#a36b0c] px-4 py-3 text-sm font-bold text-[#80580e] hover:bg-[#fff8e6]">Apagar simulação e sair dela</button>{resetError && <p role="alert" className="mt-3 text-sm text-red-700">{resetError}</p>}</article></div></div></section>

        <section className="ag-container max-w-5xl py-16 sm:py-20"><p className="ag-eyebrow">04 / ANTES DO PILOTO REAL</p><h2 className="mt-4 text-2xl font-bold sm:text-3xl">Privacidade exige preparação contínua.</h2><p className="mt-5 max-w-3xl text-sm leading-7 text-slate-300">A equipe precisa definir o responsável e o canal de atendimento, documentar bases legais e prazos de retenção, revisar fornecedores, testar acessos e preparar a resposta a incidentes. Participar do protótipo não garante emprego, renda ou certificados.</p><div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-[#FFD287]"><a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm" target="_blank" rel="noopener noreferrer" className="underline">Lei Geral de Proteção de Dados <ArrowUpRight size={15} className="inline" /></a><a href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados" target="_blank" rel="noopener noreferrer" className="underline">ANPD · direitos dos titulares <ArrowUpRight size={15} className="inline" /></a><Link href="/conduta" className="underline">Código de conduta</Link></div></section>
      </main>
    </div>
  );
}

export function Conduta() {
  return (
    <div className="min-h-screen bg-[#0A1628] text-white">
      <Header />
      <main
        id="conteudo-principal"
        className="ag-container max-w-3xl space-y-7 pb-20 pt-32"
      >
        <h1 className="ag-heading">Código de conduta da Rede de Elos</h1>
        <p className="leading-7 text-slate-300">
          A rede deve ser um espaço de respeito, autonomia e apoio entre mães,
          mentoras e entidades. A comunidade real permanece desativada até a
          definição de moderação responsável.
        </p>
        <ul className="list-disc space-y-4 pl-6 leading-7 text-slate-200">
          <li>
            Não publique nomes, fotos, diagnósticos, documentos, escola,
            endereço ou rotina identificável de crianças.
          </li>
          <li>Não compartilhe dados de outra pessoa sem consentimento.</li>
          <li>
            Não pratique discriminação, assédio, constrangimento, publicidade
            abusiva ou promessa de contratação.
          </li>
          <li>
            Não ofereça diagnóstico, tratamento ou aconselhamento jurídico como
            orientação profissional.
          </li>
          <li>
            Peça autorização antes de contatar alguém e respeite a recusa.
          </li>
          <li>
            Use “Denunciar” para registrar uma ocorrência. A análise é humana;
            não há promessa de resposta imediata.
          </li>
        </ul>
        <p className="ag-notice">
          Na demonstração, publicações e denúncias são apenas simulações nesta
          sessão. Nenhuma mensagem é enviada a uma pessoa real.
        </p>
        <Link href="/rede-elos" className="ag-button ag-button-primary">
          Voltar à Rede de Elos
        </Link>
      </main>
    </div>
  );
}
