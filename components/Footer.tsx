
import React from 'react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  
  return (
    <footer className="bg-white py-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-lg font-bold text-slate-900 serif tracking-tight">
              Nossa Senhora da Conceição
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-medium">
              Serviços Funerários e Assistência Familiar
            </span>
          </div>
          
          <div className="flex gap-8 text-xs font-medium text-slate-400 uppercase tracking-widest">
            <a href="#inicio" className="hover:text-slate-900 transition-colors">Início</a>
            <a href="#sobre" className="hover:text-slate-900 transition-colors">Sobre</a>
            <a href="#servicos" className="hover:text-slate-900 transition-colors">Serviços</a>
            <a href="#contato" className="hover:text-slate-900 transition-colors">Localização</a>
          </div>
          
          <div className="text-right text-slate-400 text-xs">
            <p>&copy; {year} Funerária Nossa Senhora da Conceição.</p>
            <p>Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
