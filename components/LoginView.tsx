
import React, { useState } from 'react';
import { Bot, User, ShieldCheck, Zap, Sparkles, ChevronRight, Mail, Lock } from 'lucide-react';

interface LoginViewProps {
  onLogin: (role: 'trainer' | 'student', email: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [role, setRole] = useState<'trainer' | 'student'>('trainer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      alert("⚠️ Preencha suas credenciais de acesso, visse?");
      return;
    }
    onLogin(role, email);
  };

  return (
    <div className="fixed inset-0 z-[300] bg-slate-950 flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-orange-600 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-cyan-600 rounded-full blur-[120px] opacity-20"></div>

      <div className="relative z-10 w-full max-w-md space-y-10">
        {/* Logo Section */}
        <div className="text-center space-y-2">
          <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(255,255,255,0.2)] mb-6">
             <Zap size={40} className="text-slate-950 fill-slate-950" />
          </div>
          <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-none">
            Recife <span className="text-orange-500">Trainer</span> Pro
          </h1>
          <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">The Capibaribe Engine v3.5</p>
        </div>

        {/* Role Selector */}
        <div className="flex bg-white/5 p-1.5 rounded-[2rem] border border-white/10 backdrop-blur-xl">
           <button 
            onClick={() => setRole('trainer')}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-[1.6rem] text-[10px] font-black uppercase tracking-widest transition-all ${role === 'trainer' ? 'bg-white text-slate-950 shadow-xl' : 'text-white/40'}`}
           >
             <Bot size={14} /> Sou Coach
           </button>
           <button 
            onClick={() => setRole('student')}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-[1.6rem] text-[10px] font-black uppercase tracking-widest transition-all ${role === 'student' ? 'bg-white text-slate-950 shadow-xl' : 'text-white/40'}`}
           >
             <User size={14} /> Sou Aluno
           </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-4 bg-white/5 p-8 rounded-[2.5rem] border border-white/10 backdrop-blur-md">
            <div className="space-y-2">
               <label className="text-[9px] font-black text-white/30 uppercase tracking-widest ml-1">E-mail de Acesso</label>
               <div className="relative">
                 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                 <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="exemplo@gmail.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                 />
               </div>
            </div>
            <div className="space-y-2">
               <label className="text-[9px] font-black text-white/30 uppercase tracking-widest ml-1">Senha Secreta</label>
               <div className="relative">
                 <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                 <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                 />
               </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-orange-500 text-white font-black py-6 rounded-[2.5rem] shadow-[0_20px_40px_rgba(249,115,22,0.3)] flex items-center justify-center gap-3 uppercase tracking-widest text-xs active:scale-95 transition-all border-t-2 border-white/20"
          >
            Entrar na Arena <ChevronRight size={18} />
          </button>
        </form>

        <div className="pt-4 space-y-4 text-center">
          <div className="flex items-center gap-2 px-4">
            <div className="h-px flex-1 bg-white/10"></div>
            <span className="text-[8px] font-black text-white/20 uppercase tracking-[0.2em]">Acesso Administrativo</span>
            <div className="h-px flex-1 bg-white/10"></div>
          </div>
          
          <div className="px-4">
            <button 
              onClick={() => {
                setRole('trainer');
                setEmail('mestre@demo.com');
                setPassword('123456');
              }}
              className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all"
            >
              Demo Coach
            </button>
          </div>
        </div>

        <div className="text-center text-white/20 text-[10px] space-y-2">
           <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">
             {role === 'trainer' 
               ? 'Gerencie seus alunos e squads com IA' 
               : 'Acesse seus treinos e suba de nível'}
           </p>
        </div>
      </div>
      
      <div className="absolute bottom-8 flex items-center gap-2 opacity-20">
         <ShieldCheck size={14} className="text-white" />
         <span className="text-[8px] font-black text-white uppercase tracking-[0.3em]">Criptografia Recife End-to-End</span>
      </div>
    </div>
  );
};
