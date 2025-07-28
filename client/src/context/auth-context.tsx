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
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Sempre autenticado
  const [isLoading, setIsLoading] = useState(false); // Sem loading de auth
  const { toast } = useToast();
  const [, navigate] = useLocation();
  
  // Função para forçar atualização do estado
  const forceAuthCheck = async () => {
    setIsLoading(true);
    await checkAuthStatus();
  };

  const checkAuthStatus = async () => {
    // Sem necessidade de verificar autenticação - acesso liberado
    console.log("[auth-context] Acesso liberado sem autenticação");
    setUser({ id: 1, username: "Usuário" }); // Usuário fictício para compatibilidade
    setIsAuthenticated(true);
    setIsLoading(false);
  };

  useEffect(() => {
    checkAuthStatus();
    // Sem necessidade de intervalo para verificar autenticação
  }, []);

  const login = async (username: string, password: string, redirectTo?: string) => {
    try {
      console.log("[auth-context] Tentando login para usuário:", username);
      
      const response = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "include", // Importante para cookies de sessão
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
      });
      
      if (response.ok) {
        const userData = await response.json();
        console.log("[auth-context] Login bem-sucedido, dados do usuário:", userData);
        
        // Atualizar estados imediatamente
        setUser(userData);
        setIsAuthenticated(true);
        setIsLoading(false);
        
        toast({
          title: "Login bem-sucedido",
          description: "Você foi autenticado com sucesso.",
        });
        
        // Força atualização da UI imediatamente
        setTimeout(() => {
          checkAuthStatus();
        }, 100);
        
        // Navegar após pequeno atraso para garantir que a UI foi atualizada
        setTimeout(() => {
          navigate(redirectTo || "/dashboard");
        }, 200);
        
        return true;
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || "Credenciais inválidas");
      }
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
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        }
      });
      
      setUser(null);
      setIsAuthenticated(false);
      toast({
        title: "Logout bem-sucedido",
        description: "Você foi desconectado com sucesso.",
      });
      navigate("/");
    } catch (error) {
      console.error("[auth-context] Erro ao fazer logout:", error);
      // Mesmo em caso de erro, limpar o estado local
      setUser(null);
      setIsAuthenticated(false);
      navigate("/");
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
