import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function Header() {
  const [location, navigate] = useLocation();
  const [user, setUser] = useState<{ id: number; username: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const response = await apiRequest("GET", "/api/auth/status");
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        }
      } catch (error) {
        console.error("Erro ao verificar status de autenticação:", error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, [location]);

  const handleLogout = async () => {
    try {
      const response = await apiRequest("POST", "/api/auth/logout");
      if (response.ok) {
        setUser(null);
        toast({
          title: "Logout realizado com sucesso",
          description: "Você foi desconectado do sistema",
        });
        navigate("/");
      }
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
      toast({
        title: "Erro ao fazer logout",
        description: "Ocorreu um erro ao tentar desconectar. Tente novamente.",
        variant: "destructive",
      });
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/">
                <span className="text-primary font-bold text-xl cursor-pointer">MarketingPro</span>
              </Link>
            </div>
            <nav className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link href="/dashboard">
                <a className={`${location === "/dashboard" ? "border-primary text-primary" : "border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300"} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}>
                  Dashboard
                </a>
              </Link>
              <Link href="/projects">
                <a className={`${location === "/projects" ? "border-primary text-primary" : "border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300"} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}>
                  Meus Projetos
                </a>
              </Link>
              <Link href="/resources">
                <a className={`${location === "/resources" ? "border-primary text-primary" : "border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300"} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}>
                  Recursos
                </a>
              </Link>
              <Link href="/support">
                <a className={`${location === "/support" ? "border-primary text-primary" : "border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300"} inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium`}>
                  Suporte
                </a>
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            {!isLoading && (
              <>
                {user ? (
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-700">Olá, {user.username}</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleLogout}
                      className="text-neutral-600 hover:text-neutral-800"
                    >
                      Sair
                    </Button>
                    <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center">
                      <span className="font-medium">{user.username.charAt(0).toUpperCase()}</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Link href="/login">
                      <Button variant="ghost" size="sm">
                        Entrar
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button size="sm">
                        Cadastrar
                      </Button>
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
