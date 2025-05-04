import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "@/components/ui/logo";

export default function Header() {
  const [location, navigate] = useLocation();
  const [user, setUser] = useState<{ id: number; username: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        console.log("Verificando status de autenticação...");
        const userData = await apiRequest("GET", "/api/auth/status");
        console.log("Status de autenticação:", userData);
        setUser(userData);
      } catch (error) {
        // Em caso de erro (como 401), mantém o usuário como null
        console.error("Erro ao verificar status de autenticação:", error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []); // Removida dependência de location para evitar loops

  useEffect(() => {
    // Fechar o menu mobile quando navegar para uma nova rota
    setMobileMenuOpen(false);
  }, [location]);

  const handleLogout = async () => {
    try {
      await apiRequest("POST", "/api/auth/logout");
      setUser(null);
      toast({
        title: "Logout realizado com sucesso",
        description: "Você foi desconectado do sistema",
      });
      navigate("/");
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
    <header className="bg-[#010D26] text-white sticky top-0 z-50 header-shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/">
                <div className="flex items-center">
                  <Logo width={320} height={120} className="py-2" />
                </div>
              </Link>
            </div>

            {/* Menu desktop - Exibe menu diferente baseado no status de login */}
            <nav className="hidden md:ml-8 md:flex md:space-x-6">
              {user ? (
                // Menu para usuários logados
                <>
                  <Link href="/dashboard" className={`${location === "/dashboard" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                    Dashboard
                  </Link>
                  <Link href="/new-canvas" className={`${location === "/new-canvas" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                    Canvas
                  </Link>
                  <Link href="/my-campaigns" className={`${location === "/my-campaigns" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                    Campanhas
                  </Link>
                  <Link href="/implementation" className={`${location === "/implementation" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                    Implementação
                  </Link>
                  <Link href="/evaluation" className={`${location === "/evaluation" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                    Avaliação
                  </Link>
                  <Link href="/tools" className={`${location === "/tools" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                    Ferramentas
                  </Link>
                </>
              ) : (
                // Menu para visitantes não logados
                <>
                  <Link href="/about" className={`${location === "/about" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                    Sobre
                  </Link>
                  <Link href="/iam" className={`${location === "/iam" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                    IAM
                  </Link>
                  <Link href="/methodology" className={`${location === "/methodology" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                    4Passos
                  </Link>
                  <Link href="/tools" className={`${location === "/tools" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                    Ferramentas
                  </Link>
                  <Link href="/pricing" className={`${location === "/pricing" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                    Preços
                  </Link>
                </>
              )}
            </nav>
          </div>

          {/* Botão de menu mobile */}
          <div className="md:hidden flex items-center">
            <button 
              type="button" 
              className="text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              {mobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Área de usuário */}
          <div className="hidden md:flex items-center space-x-4">
            {!isLoading && (
              <>
                {user ? (
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-white">Olá, {user.username}</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleLogout}
                      className="text-white hover:text-[#F2A007] transition-colors"
                    >
                      Sair
                    </Button>
                    <Link href="/user-profile">
                      <div className="h-8 w-8 rounded-full bg-[#0367A6] text-white flex items-center justify-center cursor-pointer hover:bg-[#0367A6]/80 transition-colors">
                        <span className="font-medium">{user.username.charAt(0).toUpperCase()}</span>
                      </div>
                    </Link>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Link href="/login">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="text-white hover:text-[#F2A007] transition-colors"
                      >
                        Entrar
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button 
                        size="sm"
                        className="bg-[#F2A007] hover:bg-[#BF5B04] text-white transition-colors"
                      >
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

      {/* Menu mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#022859] text-white">
          <div className="px-4 pt-2 pb-3 space-y-1 border-t border-[#0367A6]/20">
            {user ? (
              // Menu mobile para usuários logados
              <>
                <Link href="/dashboard" className={`${location === "/dashboard" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
                  Dashboard
                </Link>
                <Link href="/new-canvas" className={`${location === "/new-canvas" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
                  Canvas
                </Link>
                <Link href="/my-campaigns" className={`${location === "/my-campaigns" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
                  Campanhas
                </Link>
                <Link href="/implementation" className={`${location === "/implementation" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
                  Implementação
                </Link>
                <Link href="/evaluation" className={`${location === "/evaluation" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
                  Avaliação
                </Link>
                <Link href="/tools" className={`${location === "/tools" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
                  Ferramentas
                </Link>
              </>
            ) : (
              // Menu mobile para visitantes
              <>
                <Link href="/about" className={`${location === "/about" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
                  Sobre
                </Link>
                <Link href="/iam" className={`${location === "/iam" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
                  IAM
                </Link>
                <Link href="/methodology" className={`${location === "/methodology" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
                  4Passos
                </Link>
                <Link href="/tools" className={`${location === "/tools" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
                  Ferramentas
                </Link>
                <Link href="/pricing" className={`${location === "/pricing" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
                  Preços
                </Link>
              </>
            )}

            {/* Área de usuário para mobile */}
            {!isLoading && (
              <div className="pt-4 pb-3 border-t border-[#0367A6]/20">
                {user ? (
                  <div className="flex items-center px-3">
                    <div className="flex-shrink-0">
                      <Link href="/user-profile">
                        <div className="h-10 w-10 rounded-full bg-[#0367A6] text-white flex items-center justify-center cursor-pointer hover:bg-[#0367A6]/80 transition-colors">
                          <span className="font-medium">{user.username.charAt(0).toUpperCase()}</span>
                        </div>
                      </Link>
                    </div>
                    <div className="ml-3">
                      <div className="text-base font-medium">{user.username}</div>
                      <Link href="/user-profile" className="block text-sm text-gray-200 hover:text-white transition-colors mb-1">
                        Perfil
                      </Link>
                      <Link href="/learning-path" className="block text-sm text-gray-200 hover:text-white transition-colors mb-1">
                        Caminho de Aprendizado
                      </Link>
                      <button 
                        onClick={handleLogout}
                        className="text-sm text-gray-200 hover:text-white transition-colors"
                      >
                        Sair
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 px-3">
                    <Link href="/login" className="block bg-[#0367A6] hover:bg-[#0367A6]/80 text-center text-white p-2 rounded-md font-medium transition-colors">
                      Entrar
                    </Link>
                    <Link href="/register" className="block bg-[#F2A007] hover:bg-[#BF5B04] text-center text-white p-2 rounded-md font-medium transition-colors">
                      Cadastrar
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}