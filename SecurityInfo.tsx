
import React from 'react';

interface SecurityInfoProps {
  mascotUrl: string;
}

const SecurityInfo: React.FC<SecurityInfoProps> = ({ mascotUrl }) => {
  return (
    <section className="p-8 md:p-12 glass-card rounded-3xl border border-white/5 overflow-hidden relative bg-[#030303]">
      <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-lime-500/5 blur-[80px] rounded-full"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <h2 className="text-4xl font-gamer font-bold text-white mb-6 uppercase tracking-tighter">Proteção Juvenal</h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            Nada passa pelo Juvena sem supervisão. Garantimos que sua conta e seus itens cheguem com 100% de segurança. Nosso sistema via Discord evita qualquer tipo de fraude ou atraso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="bg-lime-600/10 px-6 py-3 rounded-2xl border border-lime-600/20 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-lime-500 animate-pulse"></span>
              <span className="text-[10px] font-black text-lime-500 uppercase tracking-widest">Juvena Approved</span>
            </div>
            <div className="bg-blue-600/10 px-6 py-3 rounded-2xl border border-blue-600/20 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Suporte Direto</span>
            </div>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <img 
            src={mascotUrl} 
            alt="Mascote Juvena" 
            className="w-56 lg:w-72 object-contain opacity-30 hover:opacity-100 transition-opacity duration-700"
            onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/616/616569.png"; }}
          />
        </div>
      </div>
    </section>
  );
};

export default SecurityInfo;
