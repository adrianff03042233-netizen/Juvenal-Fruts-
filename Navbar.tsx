
import React from 'react';

interface NavbarProps {
  onTicketsClick: () => void;
  onHomeClick: () => void;
  onInfoClick: () => void;
  isOnline: boolean;
  mascotUrl: string;
}

const Navbar: React.FC<NavbarProps> = ({ onTicketsClick, onHomeClick, onInfoClick, isOnline, mascotUrl }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className={`border-b border-white/5 py-1.5 px-4 backdrop-blur-md ${isOnline ? 'bg-lime-600/10' : 'bg-red-600/10'}`}>
        <div className="max-w-7xl mx-auto flex justify-center">
          <span className={`text-[9px] font-black uppercase tracking-[0.2em] ${isOnline ? 'text-lime-500' : 'text-red-500'}`}>
            {isOnline ? '● TERMINAL JUVENA: ONLINE' : '○ TERMINAL JUVENA: OFFLINE'}
          </span>
        </div>
      </div>

      <nav className="bg-black/80 backdrop-blur-xl border-b border-white/5 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={onHomeClick}>
            <div className="w-12 h-12 flex items-center justify-center bg-lime-500/10 rounded-xl border border-lime-500/20 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(132,204,22,0.2)] group-hover:shadow-[0_0_20px_rgba(132,204,22,0.4)]">
              <svg 
                className="w-6 h-6 text-lime-500 transition-colors" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                ></path>
              </svg>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-gamer font-black text-sm tracking-widest text-white leading-none">JUVENA</span>
              <span className="text-[8px] text-lime-500 font-black tracking-widest uppercase">Elite Marketplace</span>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-8 text-[10px] font-black text-gray-400">
              <button onClick={onHomeClick} className="hover:text-white uppercase transition-colors">Catálogo</button>
              <button onClick={onInfoClick} className="hover:text-white uppercase transition-colors">Segurança</button>
              <button onClick={onTicketsClick} className="hover:text-white uppercase transition-colors">Meus Itens</button>
            </div>

            <a 
              href="https://discord.gg/GpdbwuPUK" 
              target="_blank"
              className="bg-lime-500 text-black font-black py-2.5 px-6 rounded-xl text-[10px] uppercase tracking-widest hover:bg-white transition-all shadow-lg hidden sm:block"
            >
              SUPORTE DISCORD
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
