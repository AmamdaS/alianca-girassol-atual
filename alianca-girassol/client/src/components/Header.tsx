import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Header({ transparent = false }: { transparent?: boolean }) {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location, navigate] = useLocation();
  const menuButton = useRef<HTMLButtonElement>(null);
  const links = [
    { href: "/projeto", label: "Área do projeto" },
    { href: "/nossa-historia", label: "Nossa história" },
    { href: "/como-funciona", label: "Como funciona" },
    { href: "/login/mae", label: "Para mães" },
    { href: "/empresas", label: "Para empresas" },
    { href: "/privacidade", label: "Privacidade" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200 ${transparent && !scrolled && !mobileOpen ? "border-transparent bg-[#0A1628]/70" : "border-white/10 bg-[#0A1628]/95"} backdrop-blur-xl`}>
      <div className="ag-container flex h-20 items-center justify-between gap-4">
        <Link href="/" aria-label="Aliança Girassol — início" className="flex shrink-0 items-center gap-2.5">
          <img src="/imagens/girassol.png" alt="" width={39} height={39} />
          <span className="text-sm font-extrabold tracking-tight text-white sm:text-base">Aliança <span className="text-[#FFB020]">Girassol</span></span>
        </Link>
        <nav aria-label="Navegação principal" className="hidden items-center gap-6 xl:flex">
          {links.map(link => <Link key={link.href} href={link.href} aria-current={location === link.href ? "page" : undefined} className={`text-xs transition-colors hover:text-[#FFB020] ${link.href === "/projeto" ? "rounded-full border border-[#FFB020]/40 px-3 py-2 font-bold text-[#FFD287]" : location === link.href ? "font-medium text-[#FFB020]" : "font-medium text-slate-300"}`}>{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/projeto" aria-label="Área do projeto" aria-current={location === "/projeto" ? "page" : undefined} className="inline-flex min-h-10 items-center rounded-full border border-[#FFB020]/40 px-3 text-xs font-bold text-[#FFD287] hover:bg-[#FFB020]/10 xl:hidden"><span className="sm:hidden">Projeto</span><span className="hidden sm:inline">Área do projeto</span></Link>
          <Link href={user ? `/dashboard/${user.type}` : "/comece-gratis"} className="ag-button ag-button-primary hidden !min-h-10 !px-5 !py-2 !text-xs sm:inline-flex">{user ? "Meu painel" : "Explorar protótipo"}<ArrowUpRight size={15} /></Link>
          <button ref={menuButton} type="button" onClick={() => setMobileOpen(open => !open)} aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={mobileOpen} aria-controls="menu-mobile" className="flex size-11 items-center justify-center rounded-xl border border-white/15 text-white xl:hidden">{mobileOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
      {mobileOpen && <nav id="menu-mobile" aria-label="Navegação móvel" className="ag-container max-h-[calc(100dvh-5rem)] space-y-1 overflow-y-auto border-t border-white/10 pb-6 pt-3 xl:hidden">
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} aria-current={location === link.href ? "page" : undefined} className="block rounded-lg px-3 py-3 text-sm text-slate-200 hover:bg-white/5">{link.label}</Link>)}
        <Link href={user ? `/dashboard/${user.type}` : "/comece-gratis"} onClick={() => setMobileOpen(false)} className="ag-button ag-button-primary !mt-4 w-full">{user ? "Meu painel" : "Explorar protótipo"}<ArrowUpRight size={17} /></Link>
        {user && <button type="button" className="w-full py-3 text-sm text-slate-300" onClick={async () => { await logout(); navigate("/"); setMobileOpen(false); }}>Sair da área pessoal</button>}
      </nav>}
    </header>
  );
}
