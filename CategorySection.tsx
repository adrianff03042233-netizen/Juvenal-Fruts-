
import React from 'react';
import { Category } from '../types';

interface CategorySectionProps {
  category: Category;
  onClick: () => void;
}

const CategorySection: React.FC<CategorySectionProps> = ({ category, onClick }) => {
  // Estilos de iluminação sutil (glow) baseados na cor tema da categoria
  const glowStyles = {
    boxShadow: `0 0 20px -10px ${category.themeColor}88`,
    borderColor: `${category.themeColor}22`,
    backgroundColor: '#000000', // Fundo preto absoluto
  };

  const hoverGlowStyles = {
    boxShadow: `0 0 35px -5px ${category.themeColor}aa`,
    borderColor: `${category.themeColor}44`,
    backgroundColor: '#000000',
  };

  return (
    <div 
      onClick={onClick} 
      className="relative group cursor-pointer overflow-hidden rounded-[2rem] aspect-[16/7] border transition-all duration-500 hover:scale-[1.01]"
      style={glowStyles}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = hoverGlowStyles.boxShadow;
        e.currentTarget.style.borderColor = hoverGlowStyles.borderColor;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = glowStyles.boxShadow;
        e.currentTarget.style.borderColor = glowStyles.borderColor;
      }}
    >
      {/* Conteúdo Centralizado */}
      <div className="absolute inset-0 p-8 flex flex-col justify-center z-20 ml-4">
        <div className="flex items-center gap-6 mb-4">
          <div 
            className="w-16 h-16 rounded-2xl bg-[#050505] flex items-center justify-center text-3xl border border-white/5 shadow-inner group-hover:scale-110 transition-transform" 
            style={{ borderColor: `${category.themeColor}33` }}
          >
            {category.icon}
          </div>
          <div>
            <h3 className="text-2xl font-gamer font-bold text-white uppercase tracking-tighter group-hover:text-white transition-colors">
              {category.name}
            </h3>
            <div className="h-1 w-10 rounded-full mt-2 opacity-50" style={{ backgroundColor: category.themeColor }}></div>
          </div>
        </div>
        <p className="text-gray-500 text-sm font-medium leading-relaxed max-w-[80%] group-hover:text-gray-300 transition-colors">
          {category.description}
        </p>
      </div>

      {/* Brilho interno de borda lateral (Efeito Neon) */}
      <div 
        className="absolute top-0 left-0 w-[3px] h-full opacity-30 group-hover:opacity-100 transition-opacity"
        style={{ 
          backgroundColor: category.themeColor, 
          boxShadow: `0 0 15px ${category.themeColor}` 
        }}
      ></div>

      {/* Gradiente sutil interno para profundidade */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity"
        style={{ 
          background: `radial-gradient(circle at 0% 50%, ${category.themeColor}33 0%, transparent 70%)` 
        }}
      ></div>
    </div>
  );
};

export default CategorySection;
