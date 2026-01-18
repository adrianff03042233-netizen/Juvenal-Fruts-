
import React, { useState } from 'react';

interface AdminPanelProps {
  isOnline: boolean;
  onToggle: (val: boolean) => void;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ isOnline, onToggle, onClose }) => {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState(false);

  const ADMIN_PASSWORD = '123';

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
      <div className="w-full max-w-sm glass-card rounded-3xl p-8 border-lime-600/20 relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        {!isAuthenticated ? (
          <div className="text-center">
            <h2 className="text-xl font-gamer font-black text-white mb-8 uppercase tracking-tighter">Root Access</h2>
            <form onSubmit={handleAuth} className="space-y-4">
              <input 
                type="password" 
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-white/5 border ${error ? 'border-red-600 animate-shake' : 'border-white/10'} rounded-xl px-4 py-4 text-center outline-none focus:border-lime-500 transition-all font-gamer text-white text-lg tracking-widest`}
                placeholder="TOKEN"
              />
              <button type="submit" className="w-full bg-lime-600 text-black py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-lime-400 transition-all">
                Acessar Terminal
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="inline-block px-3 py-1 bg-lime-500/10 text-lime-500 text-[8px] font-black rounded border border-lime-500/20 mb-2 uppercase">AUTENTICADO</div>
              <h2 className="text-xl font-gamer font-black text-white uppercase">Terminal Juvena</h2>
            </div>
            
            <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Status da Loja</span>
                <span className={`text-[10px] font-black uppercase ${isOnline ? 'text-lime-500' : 'text-red-500'}`}>
                  {isOnline ? 'Ativo' : 'Pausado'}
                </span>
              </div>
              <button 
                onClick={() => onToggle(!isOnline)}
                className={`w-full py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                  isOnline ? 'bg-red-600/10 border-red-600/20 text-red-500 hover:bg-red-600/20' : 'bg-lime-600/10 border-lime-600/20 text-lime-500 hover:bg-lime-600/20'
                }`}
              >
                {isOnline ? 'Desativar Vendas' : 'Ativar Vendas'}
              </button>
            </div>

            <button onClick={onClose} className="w-full text-gray-500 hover:text-white text-[10px] font-black uppercase tracking-widest py-2 transition-colors">Encerrar Sessão</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
