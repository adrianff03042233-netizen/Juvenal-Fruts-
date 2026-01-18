
import React from 'react';
import { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  onPurchase: (product: Product) => void;
  isStoreOnline?: boolean;
  onClearFilters?: () => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onPurchase, isStoreOnline = true, onClearFilters }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
        <div className="text-4xl mb-4">🔍</div>
        <p className="text-gray-500 text-sm font-medium mb-6">Nenhum item encontrado.</p>
        <button 
          onClick={onClearFilters}
          className="bg-lime-600/10 hover:bg-lime-600/20 text-lime-500 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest border border-lime-600/20 transition-all"
        >
          Limpar Filtros
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {products.map(product => (
        <div 
          key={product.id} 
          className="glass-card rounded-2xl p-5 group hover:border-lime-600/40 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-[9px] font-black text-gray-500 bg-white/5 px-2 py-1 rounded">#{product.id}</span>
              <div className={`w-1.5 h-1.5 rounded-full ${isStoreOnline ? 'bg-lime-500 shadow-[0_0_8px_#84cc16]' : 'bg-gray-600'}`}></div>
            </div>
            <h3 className="text-base font-gamer font-bold text-white mb-6 group-hover:text-lime-500 transition-colors">
              {product.name}
            </h3>
          </div>

          <div className="pt-4 border-t border-white/5 flex items-center justify-between">
            <span className="text-lg font-black text-white">{product.price}</span>
            <button 
              onClick={() => isStoreOnline && onPurchase(product)} 
              disabled={!isStoreOnline}
              className={`text-[9px] font-black py-2.5 px-4 rounded-lg uppercase tracking-widest transition-all ${
                isStoreOnline 
                  ? 'bg-lime-600 hover:bg-lime-700 text-black font-black' 
                  : 'bg-white/5 text-gray-600 cursor-not-allowed'
              }`}
            >
              {isStoreOnline ? 'Adquirir' : 'Pausado'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
