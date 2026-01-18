
import React from 'react';

interface FooterProps {
  onAdminClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  return (
    <footer className="py-12 border-t border-white/5 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="font-gamer font-bold text-xl text-white mb-4">JUVENAL FRUITS STORE</div>
        <p className="text-gray-500 text-sm mb-8">A maior loja Blox Fruits do Brasil. Feito por jogadores para jogadores.</p>
        
        <div className="flex flex-col items-center gap-4">
          <div className="text-[10px] text-gray-700 font-bold uppercase tracking-widest">© 2024 - Todos os direitos reservados</div>
          <button 
            onClick={onAdminClick}
            className="text-[9px] text-gray-800 hover:text-red-900 transition-colors uppercase font-black tracking-tighter"
          >
            Acesso Restrito
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
