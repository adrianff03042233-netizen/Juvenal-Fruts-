
import React from 'react';

const HowItWorks: React.FC = () => {
  return (
    <section className="py-20">
      <h2 className="text-3xl font-gamer font-bold text-center uppercase mb-12">Como Funciona</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="p-8 bg-white/5 rounded-3xl border border-white/5">
          <div className="text-4xl mb-4">🛒</div>
          <h3 className="text-xl font-bold text-white mb-2">Escolha</h3>
          <p className="text-gray-400 text-sm">Navegue e escolha o item desejado no catálogo.</p>
        </div>
        <div className="p-8 bg-white/5 rounded-3xl border border-white/5">
          <div className="text-4xl mb-4">💬</div>
          <h3 className="text-xl font-bold text-white mb-2">Discord</h3>
          <p className="text-gray-400 text-sm">Clique em comprar e abra um ticket em nosso servidor oficial.</p>
        </div>
        <div className="p-8 bg-white/5 rounded-3xl border border-white/5">
          <div className="text-4xl mb-4">⚡</div>
          <h3 className="text-xl font-bold text-white mb-2">Entrega</h3>
          <p className="text-gray-400 text-sm">Conclua o pagamento e receba seu item instantaneamente.</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
