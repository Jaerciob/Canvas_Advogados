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
        const userData = await apiRequest("GET", "/api/auth/status");
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Error in apiRequest for GET /api/auth/status:", error);
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (username: string, password: string, redirectTo?: string) => {
    try {
      // Usar apiRequest para manter padronização
      const userData = await apiRequest("POST", "/api/auth/login", { username, password });
      
      setUser(userData);
      setIsAuthenticated(true);
      toast({
        title: "Login bem-sucedido",
        description: "Você foi autenticado com sucesso.",
      });
      navigate(redirectTo || "/dashboard");
      return true;
    } catch (error) {
      console.error("Erro ao fazer login:", error);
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