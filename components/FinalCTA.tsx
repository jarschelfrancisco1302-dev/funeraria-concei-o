
import React from 'react';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold serif text-slate-900 mb-6">
          “Estamos disponíveis 24 horas por dia para oferecer apoio e cuidado quando você mais precisa.”
        </h2>
        <p className="text-slate-500 mb-10 text-lg font-light">
          Conte com a Funerária Nossa Senhora da Conceição para um atendimento humano, digno e acolhedor.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href="https://wa.me/555499766269" 
            className="bg-slate-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-xl"
          >
            Falar com Atendente Agora
          </a>
          <a 
            href="tel:+555499766269" 
            className="bg-white text-slate-900 border border-slate-200 px-10 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all"
          >
            Ligar para Central 24h
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
