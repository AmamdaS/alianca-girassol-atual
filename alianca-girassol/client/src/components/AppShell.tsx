import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  BookOpen,
  Bot,
  Briefcase,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { usePilot } from "@/contexts/PilotContext";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { UserType } from "@/lib/pilot";

export default function AppShell({
  title,
  children,
  role = "mae",
  sections,
  activeSection,
  onSectionChange,
}: {
  title: string;
  children: ReactNode;
  role?: UserType | "either";
  sections?: { id: string; label: string; Icon: LucideIcon }[];
  activeSection?: string;
  onSectionChange?: (id: string) => void;
}) {
  const {
    user,
    account,
    loading,
    error,
    isDemo,
    logout,
    refreshProfile,
    startDemo,
  } = useAuth();
  const data = usePilot();
  const [path, navigate] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTitle = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (loading || error) return;
    if (!user)
      navigate(
        account
          ? `/cadastro/${role === "empresa" ? "empresa" : "mae"}`
          : `/login/${role === "empresa" ? "empresa" : "mae"}`,
      );
    else if (role !== "either" && user.type !== role)
      navigate(`/dashboard/${user.type}`);
  }, [user?.id, user?.type, account?.id, loading, error, role, navigate]);
  if (loading)
    return (
      <main className="ag-loading" role="status">
        Carregando sua área…
      </main>
    );
  if (error)
    return (
      <main className="ag-loading">
        <p role="alert">{error}</p>
        <button
          className="ag-button ag-button-primary"
          onClick={() => void refreshProfile()}
        >
          Tentar novamente
        </button>
        <Link href="/">Voltar ao início</Link>
      </main>
    );
  if (!user || (role !== "either" && user.type !== role)) return null;
  const links =
    user.type === "mae"
      ? [
          { href: "/dashboard/mae", label: "Início", Icon: LayoutDashboard },
          { href: "/vagas", label: "Vagas", Icon: Briefcase },
          { href: "/capacitacao", label: "Capacitação", Icon: BookOpen },
          { href: "/rede-elos", label: "Rede de Elos", Icon: Users },
          { href: "/assistente-ia", label: "MentorGirassol", Icon: Bot },
        ]
      : [
          {
            href: "/dashboard/empresa",
            label: "Painel empresarial",
            Icon: LayoutDashboard,
          },
        ];
  const navigation = (
    <>
      <Link href="/" className="flex items-center gap-3 p-6 font-bold">
        <img src="/imagens/girassol.png" alt="" width={36} height={36} />
        <span>
          Aliança <span className="text-[#FFB020]">Girassol</span>
        </span>
      </Link>
      <nav aria-label="Área pessoal" className="space-y-2 p-4">
        {links.map(({ href, label, Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setMenuOpen(false)}
            aria-current={path === href ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${path === href ? "bg-[#FFB020]/15 text-[#FFD287]" : "text-slate-300 hover:bg-white/10"}`}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
        {sections && onSectionChange && (
          <div className="space-y-1 border-l border-white/10 pl-3" aria-label="Etapas do painel empresarial">
            {sections.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-current={activeSection === id ? "page" : undefined}
                onClick={() => { onSectionChange(id); setMenuOpen(false); window.scrollTo(0, 0); }}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm ${activeSection === id ? "bg-[#FFB020]/15 text-[#FFD287]" : "text-slate-300 hover:bg-white/10"}`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </div>
        )}
        <Link
          href="/meus-dados"
          onClick={() => setMenuOpen(false)}
          aria-current={path === "/meus-dados" ? "page" : undefined}
          className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${path === "/meus-dados" ? "bg-[#FFB020]/15 text-[#FFD287]" : "text-slate-300 hover:bg-white/10"}`}
        >
          <ShieldCheck size={18} />
          Meus dados
        </Link>
      </nav>
      <div className="mt-auto space-y-3 border-t border-white/10 p-6">
        <Link href="/privacidade" className="block text-sm text-slate-300">
          Privacidade e seus direitos
        </Link>
        <button
          className="flex items-center gap-3 py-3 text-sm text-slate-300"
          onClick={() => void logout()}
        >
          <LogOut size={18} />
          Sair
        </button>
      </div>
    </>
  );
  return (
    <div className="min-h-screen bg-[#0A1628] text-white">
      <a className="ag-skip-link" href="#conteudo-principal">
        Pular para o conteúdo
      </a>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col overflow-y-auto border-r border-white/10 bg-[#080F1D] lg:flex print:hidden">
        {navigation}
      </aside>
      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto border-white/20 bg-[#0A1628] text-white" onOpenAutoFocus={(event) => { event.preventDefault(); menuTitle.current?.focus({ preventScroll: true }); }}>
          <DialogTitle ref={menuTitle} tabIndex={-1}>Menu Aliança Girassol</DialogTitle>
          <DialogDescription className="sr-only">
            Navegue pelas áreas da plataforma.
          </DialogDescription>
          {navigation}
        </DialogContent>
      </Dialog>
      <div className="lg:ml-64 print:ml-0">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0A1628]/95 backdrop-blur-xl print:static">
          <div className="flex min-h-16 items-center justify-between gap-3 px-4 lg:px-8">
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
              className="p-3 lg:hidden"
            >
              <Menu size={22} />
            </button>
            <h1 className="min-w-0 flex-1 text-base font-bold sm:text-lg">
              {title}
            </h1>
            <span
              className="rounded-full bg-[#FFB020]/15 p-3 text-[#FFD287]"
              aria-label={user.name}
            >
              {user.name[0]}
            </span>
          </div>
          {isDemo ? (
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FFB020] px-4 py-2 text-xs font-semibold text-[#0A1628] lg:px-8">
              <span>
                Ambiente demonstrativo — dados simulados. Use apenas informações
                fictícias.
              </span>
              <button
                className="underline print:hidden"
                onClick={async () => {
                  const target = user.type === "mae" ? "empresa" : "mae";
                  await startDemo(target);
                  navigate(`/dashboard/${target}`);
                }}
              >
                Explorar como {user.type === "mae" ? "empresa" : "mãe"}
              </button>
            </div>
          ) : (
            <div className="bg-[#173247] px-4 py-2 text-xs text-slate-200 lg:px-8">
              Piloto em validação — registros reais da sua conta, sem resultados
              garantidos.
            </div>
          )}
        </header>
        <main
          id="conteudo-principal"
          tabIndex={-1}
          className="mx-auto max-w-7xl space-y-7 p-4 pb-16 sm:p-6 lg:p-8"
        >
          {data.error && (
            <div role="alert" className="ag-notice">
              {data.error}
              <button
                className="ml-3 underline"
                onClick={() => void data.refresh()}
              >
                Atualizar
              </button>
            </div>
          )}
          {data.loading && (
            <p role="status" className="text-sm text-slate-300">
              Atualizando registros…
            </p>
          )}
          {children}
          <footer className="flex flex-wrap gap-4 border-t border-white/10 pt-6 text-xs text-slate-300 print:hidden">
            <span className="flex items-center gap-2">
              <Heart size={14} />
              Cuidado, autonomia e transparência.
            </span>
            <Link href="/privacidade" className="underline">
              Privacidade
            </Link>
            <Link href="/conduta" className="underline">
              Código de conduta
            </Link>
          </footer>
        </main>
      </div>
    </div>
  );
}
