import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Logo } from "@/components/ui/logo";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Efeito para fechar o menu mobile ao navegar
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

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

            {/* Menu desktop simplificado - sem necessidade de login */}
            <nav className="hidden md:ml-8 md:flex md:space-x-6">
              <Link href="/" className={`${location === "/" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                Canvas Marketing
              </Link>
              <Link href="/swot-analysis" className={`${location === "/swot-analysis" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                Análise SWOT
              </Link>
              <Link href="/competitor-analysis" className={`${location === "/competitor-analysis" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                Concorrentes
              </Link>
              <Link href="/persona-generator" className={`${location === "/persona-generator" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                Persona
              </Link>
              <Link href="/planning-no-buttons" className={`${location === "/planning-no-buttons" ? "border-[#F2A007] text-[#F2A007]" : "border-transparent text-white hover:text-[#F2A007] hover:border-[#F2A007]"} inline-flex items-center px-1 py-2 border-b-2 text-sm font-medium transition-colors duration-200`}>
                Canvas Sem Botões
              </Link>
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
        </div>
      </div>

      {/* Menu mobile simplificado */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#022859] text-white">
          <div className="px-4 pt-2 pb-3 space-y-1 border-t border-[#0367A6]/20">
            <Link href="/" className={`${location === "/" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
              Canvas Marketing
            </Link>
            <Link href="/swot-analysis" className={`${location === "/swot-analysis" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
              Análise SWOT
            </Link>
            <Link href="/competitor-analysis" className={`${location === "/competitor-analysis" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
              Concorrentes
            </Link>
            <Link href="/persona-generator" className={`${location === "/persona-generator" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
              Persona
            </Link>
            <Link href="/planning-no-buttons" className={`${location === "/planning-no-buttons" ? "bg-[#0367A6] text-white" : "text-white hover:bg-[#0367A6]/20"} block px-3 py-2 rounded-md text-base font-medium transition-colors`}>
              Canvas Sem Botões
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}