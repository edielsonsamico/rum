
import React from 'react';
import { Home, User, Dumbbell, Sparkles, CloudSun, Users, Bot, Calendar, LogOut } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeView: string;
  onViewChange: (view: any) => void;
  canAccessCoach?: boolean;
  userRole?: 'trainer' | 'student';
}

export const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange, canAccessCoach, userRole }) => {
  const isTrainer = userRole === 'trainer';

  return (
    <div className="flex flex-col min-h-screen pb-20">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-cyan-500 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="flex justify-between items-center max-w-4xl mx-auto">
          <div>
            <h1 className="text-xl font-bold tracking-tight">Recife Trainer Pro</h1>
            <p className="text-xs opacity-90">{isTrainer ? 'Painel do Mestre' : 'Minha Arena de Treino'}</p>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => onViewChange('presentation')}
              className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors flex items-center gap-1 px-3"
              title="Apresentação do Projeto"
            >
              <Sparkles size={18} />
              <span className="text-[10px] font-bold uppercase hidden sm:block">Apresentação</span>
            </button>
            <div className="bg-white/20 p-2 rounded-full">
              <CloudSun size={24} />
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 p-4 max-w-4xl mx-auto w-full">
        {children}
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-2 flex justify-around items-center z-50 shadow-lg lg:max-w-4xl lg:mx-auto lg:rounded-t-2xl">
        <button 
          onClick={() => onViewChange(isTrainer ? 'dashboard' : 'profile')}
          className={`flex flex-col items-center p-2 transition-colors ${activeView === 'dashboard' || activeView === 'profile' ? 'text-orange-500' : 'text-slate-400'}`}
        >
          <Home size={24} />
          <span className="text-[10px] mt-1 font-medium">{isTrainer ? 'Início' : 'Meu Perfil'}</span>
        </button>

        {isTrainer && (
          <>
            <button 
              onClick={() => onViewChange('master-schedule')}
              className={`flex flex-col items-center p-2 transition-colors ${activeView === 'master-schedule' ? 'text-orange-500' : 'text-slate-400'}`}
            >
              <Calendar size={24} />
              <span className="text-[10px] mt-1 font-medium">Agenda</span>
            </button>
            <button 
              onClick={() => onViewChange('teams')}
              className={`flex flex-col items-center p-2 transition-colors ${activeView === 'teams' ? 'text-orange-500' : 'text-slate-400'}`}
            >
              <Users size={24} />
              <span className="text-[10px] mt-1 font-medium">Equipes</span>
            </button>
          </>
        )}

        <button 
          onClick={() => onViewChange('ai-coach')}
          disabled={!canAccessCoach}
          className={`flex flex-col items-center p-2 transition-colors ${activeView === 'ai-coach' ? 'text-orange-500' : (canAccessCoach ? 'text-slate-400' : 'text-slate-200 cursor-not-allowed')}`}
        >
          <div className="relative">
            <Bot size={24} />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
          </div>
          <span className="text-[10px] mt-1 font-medium">Coach AI</span>
        </button>

        {isTrainer ? (
          <button 
            onClick={() => onViewChange('trainer-profile')}
            className={`flex flex-col items-center p-2 transition-colors ${activeView === 'trainer-profile' ? 'text-orange-500' : 'text-slate-400'}`}
          >
            <User size={24} />
            <span className="text-[10px] mt-1 font-medium">Admin</span>
          </button>
        ) : (
          <button 
            onClick={() => window.location.reload()} // Logout rápido para o aluno
            className="flex flex-col items-center p-2 text-rose-400"
          >
            <LogOut size={24} />
            <span className="text-[10px] mt-1 font-medium">Sair</span>
          </button>
        )}
      </nav>
    </div>
  );
};
