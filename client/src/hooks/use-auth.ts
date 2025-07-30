import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useToast } from "./use-toast";
import { apiRequest } from "@/lib/queryClient";

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const [, navigate] = useLocation();

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        // Usar apiRequest para manter padronização
        console.log("[use-auth] Verificando status de autenticação...");
        const userData = await apiRequest("GET", "/api/auth/status");
        console.log("[use-auth] Status de autenticação:", userData);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        console.error("[use-auth] Error in apiRequest for GET /api/auth/status:", error);
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
    
    // Verificar a autenticação a cada 1 minuto para manter a sessão atualizada
    const intervalId = setInterval(checkAuthStatus, 60000);
    
    // Limpar o intervalo quando o componente for desmontado
    return () => clearInterval(intervalId);
  }, []);

  const login = async (username: string, password: string, redirectTo?: string) => {
    try {
      // Usar apiRequest para manter padronização
      console.log("[use-auth] Tentando login para usuário:", username);
      const userData = await apiRequest("POST", "/api/auth/login", { username, password });
      console.log("[use-auth] Login bem-sucedido, dados do usuário:", userData);
      
      setUser(userData);
      setIsAuthenticated(true);
      toast({
        title: "Login bem-sucedido",
        description: "Você foi autenticado com sucesso.",
      });
      
      // Pequeno atraso para garantir que os estados foram atualizados antes da navegação
      setTimeout(() => {
        navigate(redirectTo || "/dashboard");
      }, 100);
      
      return true;
    } catch (error) {
      console.error("[use-auth] Erro ao fazer login:", error);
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
      // Usar apiRequest para manter padronização
      await apiRequest("POST", "/api/auth/logout");
      
      setUser(null);
      setIsAuthenticated(false);
      toast({
        title: "Logout bem-sucedido",
        description: "Você foi desconectado com sucesso.",
      });
      navigate("/");
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  };

  return { isAuthenticated, isLoading, user, login, logout };
}