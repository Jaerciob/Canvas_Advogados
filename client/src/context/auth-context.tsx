import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useLocation } from 'wouter';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

type User = {
  id: number;
  username: string;
  // Adicione mais campos conforme necessário
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string, redirectTo?: string) => Promise<boolean>;
  logout: () => Promise<void>;
  forceAuthCheck: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const [, navigate] = useLocation();
  
  // Função para forçar atualização do estado
  const forceAuthCheck = async () => {
    setIsLoading(true);
    await checkAuthStatus();
  };

  const checkAuthStatus = async () => {
    try {
      console.log("[auth-context] Verificando status de autenticação...");
      const userData = await apiRequest("GET", "/api/auth/status");
      console.log("[auth-context] Status de autenticação recebido:", userData);
      
      if (userData && userData.id) {
        setUser(userData);
        setIsAuthenticated(true);
        console.log("[auth-context] Usuário autenticado:", userData.username);
      } else {
        setUser(null);
        setIsAuthenticated(false);
        console.log("[auth-context] Resposta inválida, usuário não autenticado");
      }
    } catch (error) {
      console.error("[auth-context] Erro ao verificar status:", error);
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuthStatus();
    
    // Verificar a autenticação a cada 5 minutos para manter a sessão atualizada (menos frequente)
    const intervalId = setInterval(checkAuthStatus, 300000);
    
    // Limpar o intervalo quando o componente for desmontado
    return () => clearInterval(intervalId);
  }, []);

  const login = async (username: string, password: string, redirectTo?: string) => {
    try {
      console.log("[auth-context] Tentando login para usuário:", username);
      const userData = await apiRequest("POST", "/api/auth/login", { username, password });
      console.log("[auth-context] Login bem-sucedido, dados do usuário:", userData);
      
      // Atualizar estados imediatamente
      setUser(userData);
      setIsAuthenticated(true);
      setIsLoading(false);
      
      toast({
        title: "Login bem-sucedido",
        description: "Você foi autenticado com sucesso.",
      });
      
      // Verificações adicionais para garantir sincronização robusta
      setTimeout(checkAuthStatus, 100);
      setTimeout(checkAuthStatus, 500);
      
      // Navegar após pequeno atraso para garantir que a UI foi atualizada
      setTimeout(() => {
        navigate(redirectTo || "/dashboard");
      }, 100);
      
      return true;
    } catch (error) {
      console.error("[auth-context] Erro ao fazer login:", error);
      toast({
        title: "Erro de login",
        description: error instanceof Error ? error.message : "Credenciais inválidas.",
        variant: "destructive",
      });
      return false;
    }
  };

  const logout = async () => {
    try {
      await apiRequest("POST", "/api/auth/logout");
      
      setUser(null);
      setIsAuthenticated(false);
      toast({
        title: "Logout bem-sucedido",
        description: "Você foi desconectado com sucesso.",
      });
      navigate("/");
    } catch (error) {
      console.error("[auth-context] Erro ao fazer logout:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout, forceAuthCheck }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
