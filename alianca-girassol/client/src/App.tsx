import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import { PilotProvider } from "./contexts/PilotContext";
import Home from "./pages/Home";
import NossaHistoria from "./pages/NossaHistoria";
import Projeto from "./pages/Projeto";
import ComoFunciona from "./pages/ComoFunciona";
import LoginMae from "./pages/LoginMae";
import LoginEmpresa from "./pages/LoginEmpresa";
import ParaEmpresas from "./pages/ParaEmpresas";
import CadastroMae from "./pages/CadastroMae";
import CadastroEmpresa from "./pages/CadastroEmpresa";
import DashboardMae from "./pages/DashboardMae";
import DashboardEmpresa from "./pages/DashboardEmpresa";
import Vagas from "./pages/Vagas";
import Capacitacao from "./pages/Capacitacao";
import RedeElos from "./pages/RedeElos";
import AssistenteIA from "./pages/AssistenteIA";
import ComeceFree from "./pages/ComeceFree";
import MeusDados from "./pages/MeusDados";
import Privacidade, { Conduta } from "./pages/Privacidade";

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
              <Router />
            </PilotProvider>
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
