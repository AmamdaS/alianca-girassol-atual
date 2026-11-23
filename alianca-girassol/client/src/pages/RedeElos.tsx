import { useState } from "react";
import { Link } from "wouter";
import { Heart, MapPin, ShieldCheck, Users } from "lucide-react";
import { toast } from "sonner";
import AppShell from "@/components/AppShell";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { SelectField, errorMessage } from "@/components/PilotForms";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/platform";

const members = [
  { name: "Ana", region: "Sudeste", skills: ["Excel", "Atendimento"] },
  { name: "Fernanda", region: "Sudeste", skills: ["Design", "Canva"] },
  { name: "Carla", region: "Sudeste", skills: ["Comunicação", "Vendas"] },
  { name: "Juliana", region: "Sul", skills: ["Educação", "Didática"] },
  { name: "Mariana", region: "Nordeste", skills: ["Marketing", "Instagram"] },
  { name: "Patricia", region: "Nordeste", skills: ["Gestão", "Organização"] },
];
const illustrativePosts = [
  {
    id: "exemplo-1",
    author: "Ana",
    content:
      "Consegui uma entrevista para uma vaga com flexibilidade. Compartilhar a preparação com outras mães me ajudou a organizar minhas ideias.",
  },
  {
    id: "exemplo-2",
    author: "Fernanda",
    content:
      "Dica de estudo: reservar pequenos blocos da semana pode ajudar a experimentar ferramentas de criação de conteúdo no seu ritmo.",
  },
  {
    id: "exemplo-3",
    author: "Juliana",
    content:
      "Estou construindo uma jornada como professora de reforço. Combinar horários e entregas com antecedência faz diferença na minha rotina.",
  },
];
export default function RedeElos() {
  const { user, isDemo } = useAuth();
  const [tab, setTab] = useState("mural");
  const [connections, setConnections] = useState<string[]>([]);
  const [likes, setLikes] = useState<string[]>([]);
  const [posts, setPosts] = useState(illustrativePosts);
  const [draft, setDraft] = useState("");
  const [report, setReport] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <AppShell title="Rede de Elos">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Uma rede para caminhar junto.</h2>
        <Link
          href="/conduta"
          className="flex items-center gap-2 text-sm text-[#FFD287] underline"
        >
          <ShieldCheck size={18} />
          Código de conduta
        </Link>
      </div>
      <p className="ag-notice">
        Perfis e relatos abaixo são exemplos ilustrativos, não participantes,
        depoimentos ou resultados reais. A publicação de perfis reais depende de
        consentimento e de moderação, ainda não ativada. Nunca compartilhe dados
        de crianças.
      </p>
      <nav aria-label="Seções da Rede de Elos" className="flex flex-wrap gap-2">
        {[
          ["mural", "Mural da comunidade"],
          ["polos", "Polos e entidades parceiras"],
          ["mentoras", "Mentoras"],
        ].map(([id, label]) => (
          <button
            key={id}
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
            className={`rounded-xl border px-4 py-3 text-sm ${tab === id ? "border-[#FFB020] text-[#FFD287]" : "border-white/20 text-slate-300"}`}
          >
            {label}
          </button>
        ))}
      </nav>
      {tab === "mural" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="space-y-5 lg:col-span-2">
            <h3 className="text-lg font-bold">Mural da comunidade</h3>
            <form
              className="glass-card space-y-4 rounded-2xl p-5"
              onSubmit={(event) => {
                event.preventDefault();
                if (!isDemo || !draft.trim()) return;
                setPosts((previous) => [
                  {
                    id: crypto.randomUUID(),
                    author: user?.name.split(" ")[0] || "Ana",
                    content: draft.trim(),
                  },
                  ...previous,
                ]);
                setDraft("");
                toast.info(
                  "Publicação simulada nesta tela. Não foi enviada a outras pessoas.",
                );
              }}
            >
              <label className="ag-field">
                <span>
                  {isDemo
                    ? "Simule uma publicação com dados fictícios"
                    : "Publicação real ainda não disponível"}
                </span>
                <textarea
                  maxLength={1000}
                  required
                  disabled={!isDemo}
                  rows={3}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Uma dica ou mensagem de apoio, sem dados pessoais…"
                />
              </label>
              <button
                disabled={!isDemo || !draft.trim()}
                type="submit"
                className="ag-button ag-button-primary"
              >
                Simular publicação
              </button>
            </form>
            {posts.map((post) => (
              <article
                key={post.id}
                className="glass-card space-y-4 rounded-2xl p-6"
              >
                <div>
                  <h4 className="font-bold">{post.author}</h4>
                  <p className="mt-1 text-xs text-[#FFD287]">
                    Exemplo ilustrativo · pessoa fictícia
                  </p>
                </div>
                <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-200">
                  {post.content}
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  <button
                    aria-label={`Curtir exemplo de ${post.author}`}
                    aria-pressed={likes.includes(post.id)}
                    className="flex items-center gap-2 text-sm text-[#FFD287]"
                    onClick={() =>
                      setLikes((previous) =>
                        previous.includes(post.id)
                          ? previous.filter((id) => id !== post.id)
                          : [...previous, post.id],
                      )
                    }
                  >
                    <Heart
                      size={17}
                      fill={likes.includes(post.id) ? "currentColor" : "none"}
                    />
                    {likes.includes(post.id)
                      ? "Curtido nesta tela"
                      : "Curtir exemplo"}
                  </button>
                  <button
                    className="text-sm text-slate-300 underline"
                    onClick={() => {
                      setReport(post.id);
                      setReason("");
                    }}
                  >
                    Denunciar
                  </button>
                </div>
              </article>
            ))}
          </section>
          <aside className="space-y-4">
            <h3 className="text-lg font-bold">
              Perfis ilustrativos ({members.length})
            </h3>
            <p className="text-sm text-slate-300">
              {connections.length} conexões simuladas nesta tela.
            </p>
            {members.map((member) => (
              <article
                key={member.name}
                className="glass-card space-y-3 rounded-2xl p-5"
              >
                <h4 className="font-bold">{member.name}</h4>
                <p className="flex items-center gap-1 text-xs text-slate-300">
                  <MapPin size={14} />
                  Região {member.region}
                </p>
                <p className="text-sm text-slate-200">
                  {member.skills.join(" · ")}
                </p>
                <button
                  className="ag-button ag-button-secondary w-full !text-xs"
                  aria-pressed={connections.includes(member.name)}
                  onClick={() =>
                    setConnections((previous) =>
                      previous.includes(member.name)
                        ? previous.filter((name) => name !== member.name)
                        : [...previous, member.name],
                    )
                  }
                >
                  {connections.includes(member.name)
                    ? "Conectada · simulação"
                    : "Simular conexão"}
                </button>
              </article>
            ))}
          </aside>
        </div>
      )}
      {tab === "polos" && (
        <section className="space-y-5">
          <h3 className="text-xl font-bold">Parcerias em formação</h3>
          <p className="text-sm leading-7 text-slate-300">
            Nenhuma entidade é apresentada como parceira confirmada sem
            autorização e carta de apoio. A meta é articular polos de
            acolhimento, capacitação e acesso a empresas em Belo Horizonte e
            região.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              "Entidades de apoio a famílias",
              "Instituições de capacitação",
              "Redes de pequenas e médias empresas",
            ].map((title) => (
              <article
                key={title}
                className="glass-card space-y-4 rounded-2xl p-6"
              >
                <Users size={25} className="text-[#FFB020]" />
                <h4 className="font-bold">{title}</h4>
                <p className="text-sm text-slate-300">
                  Categoria de parceria proposta. Cadastro de instituições e
                  contatos: em breve.
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
      {tab === "mentoras" && (
        <section className="glass-card max-w-2xl space-y-4 rounded-2xl p-6">
          <h3 className="text-xl font-bold">
            Perfil de mentora · exemplo ilustrativo
          </h3>
          <p className="font-bold">Helena · Região Sudeste</p>
          <p className="text-sm text-slate-300">
            Habilidades: currículo, preparação para entrevistas e planejamento
            profissional.
          </p>
          <p className="text-sm leading-7 text-slate-300">
            Perfil fictício para demonstrar a proposta. O programa de mentoria,
            a verificação de mentoras e o agendamento dependem de equipe
            responsável e ainda não estão ativos.
          </p>
          <button disabled className="ag-button ag-button-secondary">
            Agendamento em breve
          </button>
        </section>
      )}
      <Dialog
        open={!!report}
        onOpenChange={(open) => {
          if (!open && !busy) setReport(null);
        }}
      >
        <DialogContent className="border-white/20 bg-[#0D1F3C] text-white">
          <DialogTitle>Denunciar conteúdo</DialogTitle>
          <DialogDescription className="text-slate-300">
            Não inclua dados de crianças.{" "}
            {isDemo
              ? "Esta denúncia será apenas simulada."
              : "O registro ficará pendente de análise humana, sem prazo confirmado."}
          </DialogDescription>
          <form
            className="space-y-4"
            onSubmit={async (event) => {
              event.preventDefault();
              setBusy(true);
              try {
                if (isDemo)
                  toast.info("Denúncia simulada. Nenhum aviso foi enviado.");
                else {
                  const { data } = await supabase.auth.getUser();
                  if (!data.user) throw new Error("Entre na sua conta.");
                  const { error } = await supabase
                    .from("ag_requests")
                    .insert({
                      user_id: data.user.id,
                      kind: "report",
                      detail: `Conteúdo ${report}: ${reason}`,
                    });
                  if (error)
                    throw new Error("Não foi possível registrar a denúncia.");
                  toast.success(
                    "Denúncia registrada para análise. Consulte Meus dados.",
                  );
                }
                setReport(null);
              } catch (error) {
                toast.error(errorMessage(error));
              } finally {
                setBusy(false);
              }
            }}
          >
            <SelectField
              label="Motivo"
              required
              options={[
                "Exposição de dados pessoais",
                "Discriminação ou assédio",
                "Informação enganosa",
                "Outro descumprimento do código",
              ]}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
            />
            <button
              disabled={busy}
              type="submit"
              className="ag-button ag-button-primary"
            >
              {busy
                ? "Registrando…"
                : isDemo
                  ? "Simular denúncia"
                  : "Registrar denúncia"}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
