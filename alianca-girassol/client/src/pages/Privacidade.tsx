import { Link } from "wouter";
import Header from "@/components/Header";

export default function Privacidade() {
  return (
    <div className="min-h-screen bg-[#0A1628] text-white">
      <Header />
      <main
        id="conteudo-principal"
        className="ag-container max-w-4xl space-y-8 pb-20 pt-32"
      >
        <p className="ag-eyebrow">TRANSPARÊNCIA · VERSÃO 2026-11</p>
        <h1 className="ag-heading">Privacidade e participação no piloto</h1>
        <div className="ag-notice">
          Versão de validação. Use apenas dados fictícios nos testes. A equipe
          precisa definir responsável legal, canal de atendimento e prazos de
          retenção antes da entrada de participantes reais. Esta página não é
          uma certificação de conformidade com a LGPD.
        </div>
        <section className="space-y-3">
          <h2 className="text-xl font-bold">
            1. Quem participa e quem responde
          </h2>
          <p className="leading-7 text-slate-300">
            O Aliança Girassol é um projeto de inclusão produtiva para mães
            cuidadoras, com foco inicial em mães de crianças com TEA e empresas
            de Belo Horizonte e região. A participação é voluntária e destinada
            a maiores de 18 anos. A identificação jurídica do controlador e seu
            contato público estão pendentes de confirmação pela equipe do
            projeto.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold">2. Dados e finalidades</h2>
          <p className="leading-7 text-slate-300">
            A conta usa e-mail e autenticação. O perfil guarda nome, cidade,
            experiência, habilidades e preferências profissionais para
            apresentar vagas e calcular compatibilidade. Empresas fornecem nome,
            setor e compromissos de flexibilidade. Registramos vagas,
            candidaturas, etapas e datas, consentimentos e solicitações de
            privacidade. Não solicitamos nome, idade, documento ou diagnóstico
            de crianças.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold">
            3. Consentimentos e compartilhamento
          </h2>
          <p className="leading-7 text-slate-300">
            Guardar rotina de cuidado, exibir perfil profissional e participar
            da futura comunidade são escolhas separadas e opcionais. Somente
            empresas com uma candidatura sua podem consultar o perfil
            profissional autorizado. Disponibilidade detalhada e rotina de
            cuidado não são compartilhadas. O e-mail depende também de
            autorização de contato por candidatura, revogável no painel. Revogar
            o uso da rotina remove esses campos do perfil ativo. Registros
            mínimos de consentimento permanecem para rastreabilidade.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold">4. Tecnologia e limites</h2>
          <p className="leading-7 text-slate-300">
            Autenticação e registros do piloto usam a infraestrutura gerenciada
            Supabase pela Verdent, com regras de acesso por conta. O Índice
            Girassol aplica critérios fixos e explicáveis; não é uma
            probabilidade de contratação e não elimina candidatas
            automaticamente. O MentorGirassol é um guia de respostas locais
            nesta versão, sem provedor externo de IA e sem envio das mensagens.
            Não substitui orientação médica, psicológica ou jurídica.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold">
            5. Armazenamento, retenção e direitos
          </h2>
          <p className="leading-7 text-slate-300">
            A sessão de autenticação é mantida pelo provedor no navegador. A
            demonstração usa armazenamento temporário da sessão com dados
            fictícios. Perfis e candidaturas reais permanecem no banco até
            tratamento de uma solicitação; prazos de retenção, backups e
            responsabilidades de operadores ainda precisam ser formalizados
            antes do piloto real. Você pode baixar seus registros, corrigir o
            perfil, retirar consentimentos e registrar pedido de acesso ou
            exclusão em Meus dados. A exclusão exige análise humana e não é
            imediata.
          </p>
          <Link href="/meus-dados" className="ag-button ag-button-secondary">
            Acessar Meus dados
          </Link>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold">6. Termo de participação</h2>
          <p className="leading-7 text-slate-300">
            O piloto testa a proposta e não garante emprego, renda, prazo de
            seleção ou certificado. Não há cobrança nem renovação automática
            nesta versão. As metas de 20–50 mães e 5–10 pequenas e médias
            empresas são metas de validação, não resultados alcançados. É
            possível desistir sem penalidade. Empresas devem informar condições
            verificáveis e respeitar os consentimentos. Depoimentos ilustrativos
            não são evidências de impacto.
          </p>
        </section>
        <Link href="/conduta" className="text-[#FFD287] underline">
          Ler o código de conduta
        </Link>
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
