
import React, { useState } from 'react';
import { User } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (user: User) => void;
  mascotUrl: string;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin, mascotUrl }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      id: Math.random().toString(36).substring(7),
      username: formData.username || formData.email.split('@')[0],
      email: formData.email
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md glass-card rounded-3xl p-8 relative border-white/5">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        <div className="text-center mb-8">
          <img 
            src={mascotUrl} 
            alt="Juvena" 
            className="w-20 h-20 mx-auto mb-4 object-contain"
            onError={(e) => { e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/616/616569.png"; }}
          />
          <h2 className="text-2xl font-gamer font-black text-white uppercase tracking-tighter">
            {isLogin ? 'Bem-vindo!' : 'Nova Conta'}
          </h2>
          <p className="text-lime-500 text-[10px] font-black uppercase tracking-widest mt-1">Conectando ao Terminal Juvena</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input 
              type="text" 
              placeholder="Nickname Gamer"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm outline-none focus:border-lime-500 transition-all text-white"
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />
          )}
          <input 
            type="email" 
            required
            placeholder="E-mail"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm outline-none focus:border-lime-500 transition-all text-white"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input 
            type="password" 
            required
            placeholder="Senha"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-sm outline-none focus:border-lime-500 transition-all text-white"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />

          <button type="submit" className="w-full bg-lime-500 hover:bg-lime-600 text-black font-black py-4 rounded-xl mt-4 transition-all uppercase text-xs tracking-widest shadow-xl">
            {isLogin ? 'Iniciar Sessão' : 'Criar Perfil'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button onClick={() => setIsLogin(!isLogin)} className="text-[10px] font-bold text-gray-500 hover:text-white uppercase tracking-widest transition-colors">
            {isLogin ? 'Novo por aqui? Junte-se ao time' : 'Já é da elite? Entre agora'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
