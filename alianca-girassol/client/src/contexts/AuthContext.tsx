import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { accountAuth, supabase } from "@/lib/platform";
import {
  demoCompany,
  demoProfile,
  type Profile,
  type ProfileData,
  type UserType,
} from "@/lib/pilot";
import { toast } from "sonner";

export type { UserType } from "@/lib/pilot";
interface Account {
  id: string;
  email: string;
}
interface AuthUser {
  id: string;
  type: UserType;
  name: string;
  email: string;
}
interface AuthContextType {
  user: AuthUser | null;
  account: Account | null;
  profile: Profile | null;
  loading: boolean;
  error: string;
  isDemo: boolean;
  isAuthenticated: boolean;
  openLogin: (type: UserType) => void;
  startDemo: (type: UserType) => Promise<boolean>;
  logout: () => Promise<void>;
  saveProfile: (
    name: string,
    type: UserType,
    data: ProfileData,
  ) => Promise<void>;
  refreshProfile: () => Promise<void>;
}
const AuthContext = createContext<AuthContextType | null>(null);
function readDemo(): UserType | null {
  try {
    const value = sessionStorage.getItem("ag_demo_role");
    return value === "mae" || value === "empresa" ? value : null;
  } catch {
    return null;
  }
}
export function AuthProvider({ children }: { children: ReactNode }) {
  const [demoRole, setDemoRole] = useState<UserType | null>(readDemo);
  const [account, setAccount] = useState<Account | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const requestVersion = useRef(0);
  const loadProfile = useCallback(async () => {
    const version = ++requestVersion.current;
    setLoading(true);
    try {
      const { data, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (version !== requestVersion.current) return;
      const authUser = data.session?.user;
      if (!authUser) {
        setAccount(null);
        setProfile(null);
        setError("");
        return;
      }
      setDemoRole(null);
      sessionStorage.removeItem("ag_demo_role");
      setProfile((current) => current?.user_id === authUser.id ? current : null);
      setAccount({ id: authUser.id, email: authUser.email || "" });
      const { data: record, error: profileError } = await supabase
        .from("ag_profiles")
        .select("*")
        .eq("user_id", authUser.id)
        .maybeSingle();
      if (profileError) throw profileError;
      if (version === requestVersion.current) {
        setProfile(record as Profile | null);
        setError("");
      }
    } catch {
      if (version === requestVersion.current)
        setError(
          "Não foi possível carregar sua conta. Verifique a conexão e tente novamente.",
        );
    } finally {
      if (version === requestVersion.current) setLoading(false);
    }
  }, []);
  useEffect(() => {
    void loadProfile();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      queueMicrotask(() => void loadProfile());
    });
    return () => {
      subscription.unsubscribe();
      requestVersion.current++;
    };
  }, [loadProfile]);
  const activeProfile = demoRole
    ? demoRole === "mae"
      ? demoProfile
      : demoCompany
    : profile;
  const user = activeProfile
    ? {
        id: activeProfile.user_id,
        type: activeProfile.user_type,
        name: activeProfile.name,
        email: demoRole ? "demonstracao@example.test" : account?.email || "",
      }
    : null;
  const startDemo = async (type: UserType) => {
    if (account) {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) {
        toast.error("Não foi possível encerrar sua conta real.");
        return false;
      }
    }
    setAccount(null);
    setProfile(null);
    setDemoRole(type);
    setError("");
    setLoading(false);
    try {
      sessionStorage.setItem("ag_demo_role", type);
    } catch {
      toast.info(
        "Demonstração disponível apenas enquanto esta página estiver aberta.",
      );
    }
    return true;
  };
  const logout = async () => {
    if (account) {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) {
        toast.error("Não foi possível sair. Tente novamente.");
        return;
      }
    }
    setDemoRole(null);
    setAccount(null);
    setProfile(null);
    sessionStorage.removeItem("ag_demo_role");
  };
  const saveProfile = async (
    name: string,
    type: UserType,
    data: ProfileData,
  ) => {
    if (demoRole)
      throw new Error(
        "A demonstração não registra dados pessoais. Crie uma conta para salvar seu perfil.",
      );
    const { data: verified, error: authError } = await supabase.auth.getUser();
    if (authError || !verified.user)
      throw new Error("Entre na sua conta para salvar o perfil.");
    if (!verified.user.email_confirmed_at)
      throw new Error("Confirme seu e-mail antes de concluir o cadastro.");
    const sanitized = { ...data };
    if (!data.consent_care) {
      delete sanitized.care_intensity;
      delete sanitized.care_blocks;
      delete sanitized.unpredictability;
    }
    const record = {
      user_id: verified.user.id,
      user_type: type,
      name: name.trim(),
      data: sanitized,
    };
    const { error: saveError } = await supabase
      .from("ag_profiles")
      .upsert(record, { onConflict: "user_id" });
    if (saveError)
      throw new Error(
        "Não foi possível salvar. Confira os dados e sua conexão.",
      );
    setProfile(record);
    setError("");
  };
  const openLogin = (type: UserType) => {
    sessionStorage.setItem("ag_auth_intent", type);
    accountAuth.openSignInModal({
      locale: "pt",
      appName: "Aliança Girassol",
      theme: "dark",
      primaryColor: "#FFB020",
      emailPlaceholder:
        type === "empresa" ? "nome@empresa.com.br" : "seu@email.com",
    });
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        account,
        profile: activeProfile,
        loading,
        error,
        isDemo: !!demoRole,
        isAuthenticated: !!user,
        openLogin,
        startDemo,
        logout,
        saveProfile,
        refreshProfile: loadProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("AuthProvider necessário");
  return context;
}
