import { useState } from "react";
import { Link } from "wouter";
import { Bot, Send } from "lucide-react";
import AppShell from "@/components/AppShell";

const topics = [
  {
    title: "Como encontrar vagas compatíveis?",
    keywords: ["vaga", "trabalho", "rotina"],
    answer:
      "Na área Vagas, filtre formato, horas semanais, renda e contrato. Abra uma oportunidade para conferir as janelas, as regras de flexibilidade e o prazo de retorno.\n\nO Índice Girassol mostra os pontos por critério. Ele não é uma chance de contratação e não impede você de se candidatar.",
  },
  {
    title: "Como preparar meu currículo?",
    keywords: ["curriculo", "experiencia", "habilidade"],
    answer:
      "Organize seu currículo com área de interesse, habilidades, experiências e entregas que você consegue explicar. Você pode incluir projetos, trabalho autônomo e conhecimentos desenvolvidos fora de um emprego formal.\n\nNão é necessário incluir nome, idade, diagnóstico ou rotina de uma criança. Revise o documento antes de compartilhá-lo.",
  },
  {
    title: "Por onde começar a estudar?",
    keywords: ["curso", "estudar", "capacitacao"],
    answer:
      "Compare as habilidades pedidas nas vagas com o que você deseja aprender. Excel e Comunicação Profissional são exemplos do catálogo de Capacitação · Girassol Academy.\n\nO catálogo tem oito propostas de cursos. Aulas, matrículas e certificados ainda não foram ativados; não há promessa de aumentar sua chance de contratação.",
  },
  {
    title: "Como conversar sobre flexibilidade?",
    keywords: ["empresa", "flexibilidade", "situacao"],
    answer:
      "Você pode explicar os períodos em que consegue trabalhar, o prazo necessário para entregas e como prefere combinar imprevistos. Pergunte como funcionam pausas e reagendamentos.\n\nCompartilhe apenas o que você considera necessário. Não precisa revelar diagnósticos ou detalhes de quem recebe cuidado. Para dúvidas sobre direitos e obrigações, procure orientação jurídica qualificada.",
  },
  {
    title: "Como me preparar para uma entrevista?",
    keywords: ["entrevista", "video", "online"],
    answer:
      "Teste câmera e áudio, organize dois ou três exemplos de suas habilidades e confirme o horário. Se precisar de uma pausa ou ajuste, combine isso antecipadamente com a empresa, quando possível.\n\nPergunte sobre as condições de trabalho e confira se elas correspondem ao anúncio. Nenhuma preparação garante aprovação.",
  },
];
interface Message {
  role: "user" | "assistant";
  content: string;
}
export default function AssistenteIA() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Olá, sou o MentorGirassol. Nesta versão sou um guia virtual com respostas locais sobre vagas, currículo e estudos. Não sou uma pessoa nem uma IA conectada a um provedor externo. Escolha um assunto para começar.",
    },
  ]);
  const [input, setInput] = useState("");
  const send = (text: string) => {
    if (!text.trim()) return;
    const normalized = text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    const sensitive =
      /diagnostic|medic|remedio|tratamento|juridic|direito|processo|depress|suicid/.test(
        normalized,
      );
    const topic =
      topics.find((item) => item.title === text) ||
      topics.find((item) =>
        item.keywords.some((keyword) => normalized.includes(keyword)),
      );
    const answer = sensitive
      ? "Não posso avaliar condições de saúde ou situações jurídicas. Este guia não substitui orientação médica, psicológica ou jurídica. Procure um profissional qualificado; em uma emergência médica, ligue 192. Para apoio emocional no Brasil, o CVV atende pelo 188. Não compartilhe dados de crianças aqui."
      : topic?.answer ||
        "Ainda não tenho uma resposta para esse assunto. Meu conteúdo é limitado a orientações gerais sobre vagas, currículo, estudos, flexibilidade e entrevistas. Selecione uma das sugestões acima. Não tenho acesso às suas mensagens fora desta tela nem tomo decisões por você.";
    setMessages((previous) => [
      ...previous,
      { role: "user", content: text.trim() },
      { role: "assistant", content: answer },
    ]);
    setInput("");
  };
  return (
    <AppShell title="MentorGirassol">
      <div className="flex items-center gap-3">
        <Bot size={30} className="text-[#FFB020]" />
        <div>
          <h2 className="text-xl font-bold">
            Um apoio para sua jornada profissional
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Assistente virtual — disponível 24h enquanto o site estiver
            acessível.
          </p>
        </div>
      </div>
      <p className="ag-notice">
        Respostas locais e orientativas, não geradas por IA. Nenhum provedor
        externo recebe esta conversa e ela não é salva no banco. Não substitui
        orientação médica, psicológica ou jurídica. Não envie dados pessoais ou
        de crianças.
      </p>
      <div className="flex flex-wrap gap-3" aria-label="Sugestões de assunto">
        {topics.map((topic) => (
          <button
            key={topic.title}
            onClick={() => send(topic.title)}
            className="max-w-full whitespace-normal rounded-xl border border-white/25 px-4 py-3 text-left text-sm leading-6 text-slate-200 hover:border-[#FFB020]"
          >
            {topic.title}
          </button>
        ))}
      </div>
      <div
        role="log"
        aria-live="polite"
        aria-label="Conversa com o guia virtual"
        className="max-h-[55dvh] space-y-4 overflow-y-auto rounded-2xl border border-white/10 p-4"
      >
        {messages.map((message, index) => (
          <article
            key={index}
            className={`max-w-[95%] whitespace-pre-wrap break-words rounded-2xl p-4 text-sm leading-7 sm:max-w-[85%] ${message.role === "user" ? "ml-auto bg-[#FFB020] text-[#0A1628]" : "bg-[#15273F] text-slate-200"}`}
          >
            <p className="mb-2 text-xs font-bold">
              {message.role === "user"
                ? "Você"
                : "MentorGirassol · resposta local"}
            </p>
            {message.content}
          </article>
        ))}
      </div>
      <form
        className="flex items-end gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          send(input);
        }}
      >
        <label className="ag-field min-w-0 flex-1">
          <span>Sua pergunta</span>
          <textarea
            maxLength={1000}
            rows={2}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Pergunte sobre sua jornada profissional…"
          />
        </label>
        <button
          type="submit"
          disabled={!input.trim()}
          aria-label="Enviar pergunta"
          className="ag-button ag-button-primary !p-4"
        >
          <Send size={20} />
        </button>
      </form>
      <div className="flex flex-wrap gap-5 text-sm">
        <Link href="/vagas" className="text-[#FFD287] underline">
          Explorar vagas
        </Link>
        <Link href="/capacitacao" className="text-[#FFD287] underline">
          Conhecer a capacitação
        </Link>
        <button
          className="text-slate-300 underline"
          onClick={() => setMessages(messages.slice(0, 1))}
        >
          Limpar conversa desta tela
        </button>
      </div>
    </AppShell>
  );
}
