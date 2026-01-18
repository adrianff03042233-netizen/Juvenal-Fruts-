
import React, { useState } from 'react';
import { Product } from '../types';

interface PurchaseModalProps {
  product: Product;
  onClose: () => void;
  mascotUrl: string;
}

const PurchaseModal: React.FC<PurchaseModalProps> = ({ product, onClose, mascotUrl }) => {
  const [copied, setCopied] = useState(false);
  const discordLink = "https://discord.gg/GpdbwuPUK";

  const handleCopy = () => {
    navigator.clipboard.writeText(product.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl animate-fadeIn">
      <div className="w-full max-w-lg glass-card rounded-3xl p-8 border-lime-600/30 relative shadow-[0_0_60px_rgba(132,204,22,0.15)]">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        <div className="text-center mb-10">
          <div className="w-24 h-24 mx-auto mb-4 relative">
             <div className="absolute inset-0 bg-lime-600/20 blur-xl rounded-full"></div>
             <img 
              src={mascotUrl} 
              alt="Juvena" 
              className="w-full h-full object-contain relative z-10" 
              onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/616/616569.png"; }}
             />
          </div>
          <h2 className="text-3xl font-gamer font-black text-white uppercase tracking-tighter">Juvena Aprovou!</h2>
          <p className="text-gray-500 text-[10px] mt-2 uppercase tracking-[0.2em] font-black">Siga o protocolo abaixo para retirar</p>
        </div>

        <div className="space-y-6">
          <div className="bg-black/50 rounded-2xl p-6 border border-white/5">
            <p className="text-[10px] font-black text-gray-500 uppercase mb-3 tracking-widest">Código do Item</p>
            <div className="flex items-center gap-3 bg-white/5 rounded-xl p-4 border border-lime-600/30">
              <code className="flex-grow font-gamer text-lime-500 font-bold tracking-widest text-lg">{product.id}</code>
              <button 
                onClick={handleCopy}
                className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${copied ? 'bg-green-600' : 'bg-white/10 hover:bg-white/20'}`}
              >
                {copied ? 'Pronto' : 'Copiar'}
              </button>
            </div>
            <p className="text-[10px] text-gray-400 mt-3 text-center uppercase font-bold tracking-widest">{product.name}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 bg-white/5 rounded-2xl border border-white/5">
               <span className="w-6 h-6 rounded-lg bg-lime-500 text-black flex items-center justify-center text-[10px] font-black shrink-0">1</span>
               <p className="text-[11px] text-gray-400 font-medium">Copie o código acima e entre em nosso Discord.</p>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white/5 rounded-2xl border border-white/5">
               <span className="w-6 h-6 rounded-lg bg-lime-500 text-black flex items-center justify-center text-[10px] font-black shrink-0">2</span>
               <p className="text-[11px] text-gray-400 font-medium">Abra um ticket e cole o código para o atendente.</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          <a 
            href={discordLink} 
            target="_blank" 
            className="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg text-sm tracking-widest uppercase"
          >
            Acessar Discord Oficial
          </a>
          <button 
            onClick={onClose}
            className="w-full bg-white/5 hover:bg-white/10 text-gray-500 hover:text-white font-black py-4 rounded-2xl text-[10px] tracking-widest uppercase transition-all"
          >
            Voltar ao Catálogo
          </button>
        </div>
      </div>
    </div>
  );
};

export default PurchaseModal;
