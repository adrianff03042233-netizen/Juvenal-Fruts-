
import React from 'react';
import { Ticket } from '../types';

interface TicketHistoryProps {
  tickets: Ticket[];
}

const TicketHistory: React.FC<TicketHistoryProps> = ({ tickets }) => {
  if (tickets.length === 0) return (
    <div className="text-center py-20 flex flex-col items-center gap-6">
      <div className="text-5xl opacity-20">📦</div>
      <p className="text-gray-500 font-medium">Você ainda não adquiriu nenhum item neste dispositivo.</p>
    </div>
  );
  
  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <h2 className="text-3xl font-gamer font-bold uppercase mb-8">Meus Itens Adquiridos</h2>
      {tickets.map(t => (
        <div key={t.id} className="glass-card p-6 rounded-2xl border-l-4 border-lime-500 flex flex-col md:flex-row justify-between items-center gap-6 animate-fadeIn">
          <div>
            <span className="text-[10px] font-black text-gray-500 block mb-1">REGISTRO: {t.id}</span>
            <h3 className="text-xl font-gamer font-bold text-white">{t.productName}</h3>
            <p className="text-xs text-gray-500 mt-2">Data da Solicitação: {t.purchaseDate}</p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-3">
            <span className="px-4 py-1.5 bg-lime-500/10 text-lime-500 text-[10px] font-black rounded-full border border-lime-500/20 uppercase tracking-widest">Aguardando no Discord</span>
            <a href="https://discord.gg/GpdbwuPUK" target="_blank" className="bg-[#5865F2] hover:bg-[#4752C4] text-white py-2.5 px-6 rounded-lg text-xs font-black uppercase tracking-widest transition-all">ABRIR TICKET</a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TicketHistory;
