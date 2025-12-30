
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            {/* Elemento decorativo de fundo */}
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-slate-50 rounded-full -z-10"></div>
            
            <div className="relative z-10 rounded-2xl shadow-2xl overflow-hidden bg-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&q=80&w=1200" 
                alt="Flor branca simbolizando paz e respeito" 
                className="object-cover w-full h-[500px] transition-opacity duration-700"
                loading="lazy"
              />
            </div>

            <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white p-8 rounded-xl shadow-xl hidden md:block z-20">
              <span className="text-4xl font-bold serif block">30+</span>
              <span className="text-sm font-medium text-slate-400 uppercase tracking-widest">Anos de Tradição</span>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <span className="text-slate-500 font-bold uppercase tracking-[0.2em] text-sm block mb-4">Nossa Missão</span>
            <h2 className="text-3xl md:text-4xl font-bold serif text-slate-900 mb-8 leading-tight">
              Honramos histórias de vida com o máximo respeito e dignidade.
            </h2>
            <div className="space-y-6 text-slate-600 leading-relaxed text-lg font-light">
              <p>
                A <strong>Funerária Nossa Senhora da Conceição</strong> nasceu com o propósito de oferecer amparo e profissionalismo às famílias nos momentos de despedida. Entendemos que cada vida possui uma história única, e nossa missão é garantir que a última homenagem seja realizada com a serenidade que o momento exige.
              </p>
              <p>
                Nossa equipe é formada por profissionais capacitados não apenas tecnicamente, mas dotados de uma profunda empatia humana. Atuamos com total transparência e agilidade, cuidando de toda a burocracia para que a família possa vivenciar o luto com a devida paz.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 text-slate-900">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Respeito Absoluto</h4>
                  <p className="text-sm text-slate-500">Ética em todos os procedimentos funerários.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 text-slate-900">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Apoio Familiar</h4>
                  <p className="text-sm text-slate-500">Orientação completa em cada etapa necessária.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
