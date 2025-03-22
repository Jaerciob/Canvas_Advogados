import { Link, useLocation } from "wouter";

export default function Header() {
  const [location] = useLocation();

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
          <div className="flex items-center">
            <button className="bg-neutral-50 p-1 rounded-full text-neutral-500 hover:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
              <span className="sr-only">Ver notificações</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="ml-3 relative">
              <div>
                <button className="flex text-sm border-2 border-transparent rounded-full focus:outline-none focus:border-neutral-300 transition duration-150 ease-in-out" id="user-menu" aria-label="User menu" aria-haspopup="true">
                  <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center">
                    <span className="font-medium">U</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
