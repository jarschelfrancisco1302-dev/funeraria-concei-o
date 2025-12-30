
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span className="text-slate-500 font-bold uppercase tracking-[0.2em] text-sm block mb-4">Contato</span>
            <h2 className="text-3xl md:text-4xl font-bold serif text-slate-900 mb-8 leading-tight">
              Estamos aqui para ouvir e ajudar você agora mesmo.
            </h2>
            <p className="text-slate-600 mb-10 text-lg font-light leading-relaxed">
              Não hesite em nos contatar em caso de dúvidas ou necessidade de atendimento imediato. Nossa central de apoio funciona 24 horas por dia.
            </p>
            
            <div className="space-y-8">
              <a 
                href="tel:+555499766269" 
                className="flex items-center gap-6 p-6 rounded-2xl border border-slate-100 hover:border-slate-300 transition-all group"
              >
                <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Telefone / WhatsApp</span>
                  <span className="text-xl font-bold text-slate-900">+55 (54) 9976-6269</span>
                </div>
              </a>
              
              <div className="flex items-center gap-6 p-6 rounded-2xl border border-slate-100">
                <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 text-slate-900">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Endereço</span>
                  <span className="text-lg font-medium text-slate-900">Rua Cel. Aristides de Oliveira, 185 - Centro, Paraí - RS</span>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
               <a 
                href="https://wa.me/555499766269" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-10 py-5 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path></svg>
                Chamar no WhatsApp
              </a>
            </div>
          </div>
          
          <div className="h-full min-h-[400px] rounded-3xl overflow-hidden shadow-2xl relative">
             {/* Map Placeholder */}
             <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                <div className="text-center p-8">
                  <svg className="w-16 h-16 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path></svg>
                  <p className="text-slate-500 serif">Paraí - RS<br/>Rua Cel. Aristides de Oliveira, 185</p>
                  <a 
                    href="https://www.google.com/maps/search/Funerária+Nossa+Senhora+da+Conceição+Paraí+RS" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="mt-6 inline-block text-slate-900 font-bold underline"
                  >
                    Ver no Google Maps
                  </a>
                </div>
             </div>
             {/* Simple visual map simulation */}
             <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/10 to-transparent pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
