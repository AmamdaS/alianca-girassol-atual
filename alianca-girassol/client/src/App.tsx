import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import { PilotProvider } from "./contexts/PilotContext";
const Home = lazy(() => import("./pages/Home"));
const NossaHistoria = lazy(() => import("./pages/NossaHistoria"));
const Projeto = lazy(() => import("./pages/Projeto"));
const ComoFunciona = lazy(() => import("./pages/ComoFunciona"));
const LoginMae = lazy(() => import("./pages/LoginMae"));
const LoginEmpresa = lazy(() => import("./pages/LoginEmpresa"));
const ParaEmpresas = lazy(() => import("./pages/ParaEmpresas"));
const CadastroMae = lazy(() => import("./pages/CadastroMae"));
const CadastroEmpresa = lazy(() => import("./pages/CadastroEmpresa"));
const DashboardMae = lazy(() => import("./pages/DashboardMae"));
const DashboardEmpresa = lazy(() => import("./pages/DashboardEmpresa"));
const Vagas = lazy(() => import("./pages/Vagas"));
const Capacitacao = lazy(() => import("./pages/Capacitacao"));
const RedeElos = lazy(() => import("./pages/RedeElos"));
const AssistenteIA = lazy(() => import("./pages/AssistenteIA"));
const ComeceFree = lazy(() => import("./pages/ComeceFree"));
const MeusDados = lazy(() => import("./pages/MeusDados"));
const Administracao = lazy(() => import("./pages/Administracao"));
const Privacidade = lazy(() => import("./pages/Privacidade"));
const Conduta = lazy(() =>
  import("./pages/Privacidade").then((module) => ({ default: module.Conduta })),
);
const NotFound = lazy(() => import("./pages/NotFound"));

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/nossa-historia" component={NossaHistoria} />
      <Route path="/projeto" component={Projeto} />
      <Route path="/como-funciona" component={ComoFunciona} />
      <Route path="/empresas" component={ParaEmpresas} />
      <Route path="/login/mae" component={LoginMae} />
      <Route path="/login/empresa" component={LoginEmpresa} />
      <Route path="/cadastro/mae" component={CadastroMae} />
      <Route path="/cadastro/empresa" component={CadastroEmpresa} />
      <Route path="/dashboard/mae" component={DashboardMae} />
      <Route path="/dashboard/empresa" component={DashboardEmpresa} />
      <Route path="/vagas/:id" component={Vagas} />
      <Route path="/vagas" component={Vagas} />
      <Route path="/meus-dados" component={MeusDados} />
      <Route path="/administracao" component={Administracao} />
      <Route path="/privacidade" component={Privacidade} />
      <Route path="/conduta" component={Conduta} />
      <Route path="/capacitacao" component={Capacitacao} />
      <Route path="/rede-elos" component={RedeElos} />
      <Route path="/assistente-ia" component={AssistenteIA} />
      <Route path="/comece-gratis" component={ComeceFree} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark" switchable>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <PilotProvider>
              <Suspense
                fallback={
                  <div role="status" className="min-h-screen p-8 text-center">
                    Carregando página...
                  </div>
                }
              >
                <Router />
              </Suspense>
            </PilotProvider>
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
