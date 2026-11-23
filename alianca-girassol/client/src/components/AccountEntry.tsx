import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import type { UserType } from "@/lib/pilot";

export default function AccountEntry({ type }: { type: UserType }) {
  const {
    user,
    account,
    loading,
    error,
    isDemo,
    openLogin,
    startDemo,
    refreshProfile,
  } = useAuth();
  const [, navigate] = useLocation();
  useEffect(() => {
    if (loading || error || isDemo) return;
    if (user) navigate(`/dashboard/${user.type}`);
    else if (account) navigate(`/cadastro/${type}`);
  }, [
    user?.id,
    user?.type,
    account?.id,
    loading,
    error,
    isDemo,
    type,
    navigate,
  ]);
  return (
    <div className="flex min-h-screen bg-[#0A1628] text-white">
      <main className="flex flex-1 items-center px-6 py-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm text-slate-300"
          >
            <ArrowLeft size={16} />
            Voltar ao início
          </Link>
          <div className="mb-10 flex items-center gap-3">
            <img src="/imagens/girassol.png" alt="" width={42} height={42} />
            <span className="text-lg font-bold">
              Aliança <span className="text-[#FFB020]">Girassol</span>
            </span>
          </div>
          <h1 className="mb-3 text-3xl font-extrabold">
            {type === "mae"
              ? "Sua jornada continua aqui."
              : "Inclusão começa com uma oportunidade."}
          </h1>
          <p className="mb-8 leading-7 text-slate-300">
            {type === "mae"
              ? "Entre na área das mães cuidadoras para construir seu perfil profissional, no seu tempo."
              : "Acesse a área empresarial para publicar vagas flexíveis e acompanhar suas candidaturas."}
          </p>
          <div className="space-y-4">
            <button
              disabled={loading}
              className="ag-button ag-button-primary w-full"
              onClick={() => openLogin(type)}
            >
              Entrar ou criar conta <ArrowRight size={18} />
            </button>
            <p className="text-sm leading-6 text-slate-300">
              Acesso por e-mail e senha ou Google. A confirmação de e-mail e a
              recuperação de senha acontecem na janela de acesso.{" "}
              {type === "empresa" &&
                "Use seu e-mail profissional, por exemplo nome@empresa.com.br."}
            </p>
            {error && (
              <div role="alert" className="ag-notice">
                {error}
                <button
                  className="ml-2 underline"
                  onClick={() => void refreshProfile()}
                >
                  Tentar novamente
                </button>
              </div>
            )}
            <div className="my-6 border-t border-white/15" />
            <button
              disabled={loading}
              className="ag-button ag-button-secondary w-full"
              onClick={async () => {
                await startDemo(type);
                navigate(`/dashboard/${type}`);
              }}
            >
              Entrar como demonstração
            </button>
            <p className="text-xs leading-6 text-slate-300">
              Sem cadastro, sem senha e sem dados pessoais. Vagas e pessoas
              fictícias, separadas das contas reais. Alterações ficam apenas
              nesta sessão.
            </p>
            <Link
              href={`/cadastro/${type}`}
              className="block py-2 text-sm text-[#FFD287] underline"
            >
              Conhecer o cadastro do piloto
            </Link>
            <Link
              href="/privacidade"
              className="flex items-center gap-2 text-xs text-slate-300"
            >
              <ShieldCheck size={15} />
              Conheça nossa política de privacidade
            </Link>
          </div>
        </div>
      </main>
      <div className="relative hidden w-1/2 lg:block">
        <img
          src={
            type === "mae"
              ? "/imagens/mae-e-filho.webp"
              : "/imagens/como-funciona.webp"
          }
          alt=""
          className="absolute h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628] to-[#0A1628]/10" />
        <blockquote className="absolute bottom-16 left-12 right-12 text-2xl font-bold leading-relaxed">
          Porque inclusão não é apenas abrir portas. É compreender quem precisa
          atravessá-las.
        </blockquote>
      </div>
    </div>
  );
}
