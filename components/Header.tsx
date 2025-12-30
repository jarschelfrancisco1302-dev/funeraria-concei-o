
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xl font-bold text-slate-900 serif tracking-tight">
            Nossa Senhora da Conceição
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-medium -mt-1">
            Funerária e Assistência Familiar
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#inicio" className="hover:text-slate-900 transition-colors">Início</a>
          <a href="#sobre" className="hover:text-slate-900 transition-colors">Sobre Nós</a>
          <a href="#servicos" className="hover:text-slate-900 transition-colors">Serviços</a>
          <a href="#contato" className="hover:text-slate-900 transition-colors">Contato</a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex flex-col items-end mr-4">
            <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Disponível 24h
            </span>
            <span className="text-sm font-semibold text-slate-900">(54) 9976-6269</span>
          </div>
          <a 
            href="https://wa.me/555499766269" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-slate-800 transition-all shadow-md active:scale-95"
          >
            Fale Agora
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
