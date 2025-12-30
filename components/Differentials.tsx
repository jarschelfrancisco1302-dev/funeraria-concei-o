
import React from 'react';

const Differentials: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 transform origin-top translate-x-20"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-white/40 font-bold uppercase tracking-[0.2em] text-sm block mb-4">Por que nos escolher?</span>
            <h2 className="text-3xl md:text-4xl font-bold serif mb-8">Compromisso inegociável com o respeito humano.</h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center flex-shrink-0 text-white/60">01</div>
                <div>
                  <h4 className="text-lg font-bold mb-2 serif">Atendimento 24/7</h4>
                  <p className="text-white/60 font-light">Estamos prontos para atender seu chamado a qualquer hora do dia ou da noite, sem exceções.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center flex-shrink-0 text-white/60">02</div>
                <div>
                  <h4 className="text-lg font-bold mb-2 serif">Profissionais Empáticos</h4>
                  <p className="text-white/60 font-light">Nossa equipe é treinada para oferecer suporte psicológico e humano além do suporte técnico.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center flex-shrink-0 text-white/60">03</div>
                <div>
                  <h4 className="text-lg font-bold mb-2 serif">Agilidade e Respeito</h4>
                  <p className="text-white/60 font-light">Processos otimizados para evitar demoras desnecessárias em momentos de fragilidade.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center flex-shrink-0 text-white/60">04</div>
                <div>
                  <h4 className="text-lg font-bold mb-2 serif">Suporte Completo</h4>
                  <p className="text-white/60 font-light">Cuidamos de tudo, do traslado à documentação, para que você não precise se preocupar com burocracia.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200" 
              alt="Calma e paz" 
              className="rounded-2xl opacity-80"
            />
            <div className="absolute inset-0 border-2 border-white/10 rounded-2xl transform translate-x-4 translate-y-4 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;
