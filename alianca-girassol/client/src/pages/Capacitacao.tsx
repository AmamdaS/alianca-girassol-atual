import { useState } from "react";
import { BookOpen, Clock, Award } from "lucide-react";
import AppShell from "@/components/AppShell";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const courses = [
  {
    id: 1,
    title: "Excel do Zero ao Avançado",
    category: "Produtividade",
    duration: "8h",
    lessons: 24,
    level: "Iniciante",
    recommended: false,
    desc: "Domine o Excel para o mercado de trabalho. Do básico ao avançado, no seu ritmo.",
    tags: ["Excel", "Planilhas", "Dados"],
  },
  {
    id: 2,
    title: "Comunicação Profissional",
    category: "Habilidades interpessoais",
    duration: "4h",
    lessons: 12,
    level: "Todos",
    recommended: false,
    desc: "Desenvolva sua comunicação escrita e verbal para o ambiente corporativo.",
    tags: ["Comunicação", "E-mail", "Reuniões"],
  },
  {
    id: 3,
    title: "Marketing Digital para Iniciantes",
    category: "Marketing",
    duration: "10h",
    lessons: 30,
    level: "Iniciante",
    recommended: false,
    desc: "Aprenda as bases do marketing digital: redes sociais, conteúdo e estratégia.",
    tags: ["Instagram", "Conteúdo", "SEO"],
  },
  {
    id: 4,
    title: "Gestão do Tempo na Rotina de Cuidado",
    category: "Bem-estar",
    duration: "3h",
    lessons: 9,
    level: "Todos",
    recommended: false,
    desc: "Estratégias práticas para organizar sua rotina de cuidado e trabalho.",
    tags: ["Organização", "Rotina", "Equilíbrio"],
  },
  {
    id: 5,
    title: "Atendimento ao Cliente",
    category: "Vendas",
    duration: "6h",
    lessons: 18,
    level: "Iniciante",
    recommended: false,
    desc: "Técnicas de atendimento humanizado para conquistar e fidelizar clientes.",
    tags: ["CRM", "Vendas", "Empatia"],
  },
  {
    id: 6,
    title: "Canva para Criação de Conteúdo",
    category: "Design",
    duration: "5h",
    lessons: 15,
    level: "Iniciante",
    recommended: false,
    desc: "Crie artes profissionais para redes sociais sem precisar de designer.",
    tags: ["Canva", "Design", "Redes Sociais"],
  },
  {
    id: 7,
    title: "Empreendedorismo Feminino",
    category: "Negócios",
    duration: "12h",
    lessons: 36,
    level: "Intermediário",
    recommended: true,
    desc: "Da ideia ao negócio: como empreender com propósito sendo mãe cuidadora.",
    tags: ["Negócios", "Empreendedorismo", "Finanças"],
  },
  {
    id: 8,
    title: "Introdução à Programação",
    category: "Tecnologia",
    duration: "15h",
    lessons: 45,
    level: "Iniciante",
    recommended: true,
    desc: "Primeiros passos na programação com Python. Lógica e resolução de problemas.",
    tags: ["Python", "Lógica", "Tecnologia"],
  },
];
const categories = [
  "Todos",
  ...Array.from(new Set(courses.map((course) => course.category))),
];
export default function Capacitacao() {
  const [category, setCategory] = useState("Todos");
  const [selected, setSelected] = useState<(typeof courses)[number] | null>(
    null,
  );
  const filtered = courses.filter(
    (course) => category === "Todos" || course.category === category,
  );
  return (
    <AppShell title="Capacitação · Girassol Academy">
      <section className="relative overflow-hidden rounded-3xl">
        <img
          src="/imagens/capacitacao.webp"
          alt=""
          className="h-72 w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/95 to-[#0A1628]/60" />
        <div className="absolute inset-0 flex flex-col justify-center p-6 sm:p-8">
          <p className="mb-3 text-sm font-semibold text-[#FFD287]">
            Capacitação · Girassol Academy
          </p>
          <h2 className="text-2xl font-bold sm:text-3xl">
            Aprenda no seu ritmo,
            <br />
            cresça no seu tempo.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200">
            Cursos ligados às vagas do seu perfil. Catálogo em preparação, sem
            promessa de contratação ou aumento percentual de compatibilidade.
          </p>
          <p className="mt-4 text-sm font-semibold text-[#FFD287]">
            {courses.length} propostas de cursos · matrículas ainda não disponíveis
          </p>
        </div>
      </section>
      <div className="grid grid-cols-3 gap-3">
        {["Em andamento", "Concluídos", "Certificados emitidos"].map(
          (label) => (
            <div className="glass-card rounded-2xl p-4 text-center" key={label}>
              <p className="text-sm font-bold text-[#FFD287]">Não disponível</p>
              <p className="mt-2 text-xs leading-6 text-slate-300">{label}</p>
            </div>
          ),
        )}
      </div>
      <p className="ag-notice">
        Os oito cursos foram preservados. Aulas, matrículas e emissão de
        certificado de conclusão ainda não estão ativadas. Durações e
        quantidades de aulas são propostas de conteúdo, não evidências de oferta
        concluída.
      </p>
      <div className="flex flex-wrap gap-2" aria-label="Categorias de cursos">
        {categories.map((value) => (
          <button
            key={value}
            aria-pressed={category === value}
            onClick={() => setCategory(value)}
            className={`rounded-xl border px-4 py-3 text-sm ${category === value ? "border-[#FFB020] bg-[#FFB020]/15 text-[#FFD287]" : "border-white/20 text-slate-300"}`}
          >
            {value}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {filtered.map((course) => (
          <article
            key={course.id}
            className="glass-card flex flex-col overflow-hidden rounded-2xl"
          >
            <div className="flex h-28 items-center justify-center bg-gradient-to-br from-[#213650] to-[#0A1628]">
              <BookOpen size={38} className="text-[#FFD287]" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <p className="text-xs text-[#FFD287]">{course.category}</p>
              <h3 className="font-bold leading-6">{course.title}</h3>
              <p className="text-xs text-slate-300">
                {course.level} · {course.duration} previstas
              </p>
              <p className="text-sm leading-6 text-slate-300">{course.desc}</p>
              {course.recommended && (
                <span className="text-xs font-semibold text-[#FFD287]">
                  Trilha recomendada
                </span>
              )}
              <button
                onClick={() => setSelected(course)}
                className="ag-button ag-button-secondary mt-auto !px-2"
              >
                Ver conteúdo previsto
              </button>
            </div>
          </article>
        ))}
      </div>
      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-h-[90dvh] overflow-y-auto border-white/20 bg-[#0D1F3C] text-white">
          <DialogTitle className="pr-6">{selected?.title}</DialogTitle>
          <DialogDescription className="text-slate-300">
            Conteúdo previsto · ainda sem matrículas
          </DialogDescription>
          {selected && (
            <>
              <p className="text-sm leading-7 text-slate-200">
                {selected.desc}
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-300">
                <Clock size={16} />
                {selected.duration} · {selected.lessons} aulas propostas
              </p>
              <ul className="list-disc space-y-2 pl-5 text-sm text-slate-200">
                {selected.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <p className="ag-notice">
                <Award size={20} className="mb-2" />
                Certificado de conclusão previsto após aulas e avaliação, quando
                disponíveis. Nenhum certificado foi emitido nesta versão.
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
