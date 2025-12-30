
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-20 h-[90vh] min-h-[600px] flex items-center overflow-hidden bg-slate-200">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=2000" 
          alt="Pôr do sol sereno" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/50 backdrop-brightness-75"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <div className="max-w-2xl text-white">
          <div className="inline-block bg-white/10 backdrop-blur-md px-4 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 border border-white/20">
            Atendimento 24 horas • 7 dias por semana
          </div>
          <h1 className="text-4xl md:text-6xl font-bold serif mb-6 leading-tight">
            Cuidando de cada detalhe nos momentos mais difíceis.
          </h1>
          <p className="text-lg md:text-xl text-slate-100 mb-10 leading-relaxed font-light">
            Oferecemos acolhimento, tradição e respeito absoluto para honrar a memória de quem você ama, proporcionando tranquilidade à sua família.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contato" 
              className="bg-white text-slate-900 px-8 py-4 rounded-lg font-bold text-center hover:bg-slate-100 transition-all shadow-lg shadow-black/20"
            >
              Fale Conosco Agora
            </a>
            <a 
              href="#servicos" 
              className="bg-transparent border border-white/40 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-bold text-center hover:bg-white/10 transition-all"
            >
              Conheça nossos Serviços
            </a>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="absolute bottom-10 left-0 w-full z-10 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-start gap-12 text-white/70 text-sm font-medium">
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
            Segurança Jurídica
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Agilidade em Traslados
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
            Apoio Emocional
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
