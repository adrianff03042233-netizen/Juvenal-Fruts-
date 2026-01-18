
import React, { useState, useMemo, useEffect } from 'react';
import { CATEGORIES, PRODUCTS } from './constants';
import { Category, Product, Ticket, OrderStatus } from './types';
import Navbar from './components/Navbar';
import CategorySection from './components/CategorySection';
import ProductGrid from './components/ProductGrid';
import TicketHistory from './components/TicketHistory';
import SearchBar from './components/SearchBar';
import Footer from './components/Footer';
import HowItWorks from './components/HowItWorks';
import SecurityInfo from './components/SecurityInfo';
import PurchaseModal from './components/PurchaseModal';
import AdminPanel from './components/AdminPanel';

const App: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>(() => {
    try {
      const saved = localStorage.getItem('juvenal_tickets');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [isDeliveryOnline, setIsDeliveryOnline] = useState<boolean>(true);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [view, setView] = useState<'home' | 'tickets' | 'info'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const officialLogo = "https://cdn-icons-png.flaticon.com/512/3252/3252873.png"; 

  useEffect(() => {
    localStorage.setItem('juvenal_tickets', JSON.stringify(tickets));
  }, [tickets]);

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;
    if (activeCategory) result = result.filter(p => p.categoryId === activeCategory);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
    }
    return result;
  }, [activeCategory, searchQuery]);

  const handlePurchase = (product: Product) => {
    const newTicket: Ticket = {
      id: `TK-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
      productId: product.id,
      productName: product.name,
      purchaseDate: new Date().toLocaleString('pt-BR'),
      status: OrderStatus.OPEN
    };
    setTickets(prev => [newTicket, ...prev]);
    setSelectedProduct(product);
  };

  const isFiltering = !!activeCategory || !!searchQuery;

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-15px) rotate(1deg); } }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .glow-juvena { filter: drop-shadow(0 0 15px rgba(132, 204, 22, 0.4)); }
      `}</style>

      <Navbar 
        onTicketsClick={() => setView('tickets')}
        onHomeClick={() => { setView('home'); setActiveCategory(null); setSearchQuery(''); }}
        onInfoClick={() => setView('info')}
        isOnline={isDeliveryOnline}
        mascotUrl={officialLogo}
      />

      <main className="flex-grow pt-32 pb-20 px-4 max-w-7xl mx-auto w-full relative z-10">
        {view === 'home' && (
          <div className="animate-fadeIn">
            <section className={`flex flex-col lg:flex-row items-center justify-center gap-12 mb-20 transition-all duration-500 ${isFiltering ? 'hidden' : 'flex'}`}>
              <div className="relative text-center lg:text-left order-2 lg:order-1">
                <h1 className="text-6xl md:text-8xl font-gamer font-black mb-4 tracking-tighter uppercase leading-none">
                  <span className="gradient-text">JUVENA</span><br/><span className="text-white">FRUITS</span>
                </h1>
                <p className="text-gray-400 max-w-md mx-auto lg:mx-0 text-base mb-10 font-medium">
                  Domine o jogo com os melhores itens. Segurança Juvena garantida em cada transação.
                </p>
                <SearchBar value={searchQuery} onChange={setSearchQuery} />
              </div>
              <div className="relative group order-1 lg:order-2">
                <div className="absolute inset-0 bg-lime-500/5 blur-[120px] rounded-full group-hover:bg-lime-500/10 transition-all"></div>
                <img 
                  src={officialLogo} 
                  alt="Juvena Logo" 
                  className="w-72 md:w-80 lg:w-[400px] object-contain relative z-10 animate-float glow-juvena" 
                  onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/616/616569.png"; }}
                />
              </div>
            </section>

            {isFiltering && (
              <div className="mb-12 flex flex-col sm:flex-row items-center gap-4">
                <button 
                  onClick={() => { setActiveCategory(null); setSearchQuery(''); }}
                  className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors border border-white/10"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
                </button>
                <div className="flex-grow">
                   <SearchBar value={searchQuery} onChange={setSearchQuery} />
                </div>
              </div>
            )}

            {!activeCategory && !searchQuery ? (
              <div className="space-y-12">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <h2 className="text-xl font-gamer font-black text-white uppercase tracking-widest">Catálogo Premium</h2>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-lime-500 animate-pulse"></span>
                    <span className="text-[10px] text-lime-500 font-bold uppercase tracking-[0.2em]">Estoque Online</span>
                  </div>
                </div>
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
                  {CATEGORIES.map(category => (
                    <CategorySection key={category.id} category={category} onClick={() => setActiveCategory(category.id)} />
                  ))}
                </section>
              </div>
            ) : (
              <ProductGrid 
                products={filteredProducts} 
                onPurchase={handlePurchase} 
                isStoreOnline={isDeliveryOnline}
                onClearFilters={() => { setActiveCategory(null); setSearchQuery(''); }}
              />
            )}
          </div>
        )}

        {view === 'tickets' && (
          <div className="animate-fadeIn">
            <TicketHistory tickets={tickets} />
          </div>
        )}

        {view === 'info' && (
          <div className="space-y-20 animate-fadeIn">
            <HowItWorks />
            <SecurityInfo mascotUrl={officialLogo} />
          </div>
        )}
      </main>

      <Footer onAdminClick={() => setIsAdminOpen(true)} />

      {selectedProduct && <PurchaseModal product={selectedProduct} onClose={() => setSelectedProduct(null)} mascotUrl={officialLogo} />}
      {isAdminOpen && <AdminPanel isOnline={isDeliveryOnline} onToggle={setIsDeliveryOnline} onClose={() => setIsAdminOpen(false)} />}
    </div>
  );
};

export default App;
