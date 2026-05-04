
import React from 'react';
import { motion } from 'motion/react';
import { 
  Dumbbell, 
  Sparkles, 
  CloudSun, 
  Users, 
  Bot, 
  Smartphone, 
  MapPin, 
  ArrowRight,
  Zap,
  ShieldCheck,
  Layout as LayoutIcon
} from 'lucide-react';

interface PresentationViewProps {
  onStart: () => void;
}

export const PresentationView: React.FC<PresentationViewProps> = ({ onStart }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen overflow-x-hidden pt-4 pb-24">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative h-[80vh] flex flex-col items-center justify-center text-center p-6 mb-12 overflow-hidden rounded-[3rem] bg-gradient-to-br from-orange-500 via-rose-500 to-cyan-600 shadow-2xl mx-2"
      >
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -mr-32 -mt-32 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-300/30 rounded-full blur-3xl -ml-24 -mb-24 animate-pulse duration-[5s]"></div>
        </div>

        <motion.div 
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-white text-xs font-bold uppercase tracking-widest backdrop-blur-md mb-6 border border-white/30">
            <Sparkles size={14} className="text-yellow-300" />
            IA Fitness Made in Recife
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-white leading-[0.85] tracking-tighter uppercase italic mb-6">
            RECIFE<br />
            <span className="text-cyan-200">TRAINER</span><br />
            PRO
          </h1>
          
          <p className="max-w-md text-white/90 font-medium text-lg mb-10 leading-snug px-4">
            O primeiro ecossistema fitness que entende o mormaço, a chuva de vento e a alma do atleta pernambucano.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStart}
            className="group relative inline-flex items-center gap-3 bg-white text-orange-600 px-8 py-5 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl transition-all hover:bg-cyan-50"
          >
            Entrar no Jogo
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </motion.section>

      <div className="max-w-4xl mx-auto px-6">
        {/* Core Pillars */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20"
        >
          <motion.div variants={itemVariants} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-6">
                <Bot size={28} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-4 italic">IA de Contexto Local</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Nossa IA ajusta o treino baseado no clima real de Recife. Tá chovendo no Cais? Mudamos pra academia ou sala de casa na hora.
              </p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-cyan-100 rounded-2xl flex items-center justify-center text-cyan-600 mb-6">
                <Users size={28} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-4 italic">Gestão Tropical</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Professores gerenciam alunos, equipes e pagamentos em uma interface rápida como um frevo, pensada para o uso móvel.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Local Features Section */}
        <div className="mb-20">
          <h2 className="text-xs font-bold text-orange-500 uppercase tracking-[0.3em] mb-4 text-center">Protocolos de Arena</h2>
          <h3 className="text-4xl font-black text-slate-900 uppercase tracking-tighter text-center mb-12 italic">TREINE EM QUALQUER LUGAR</h3>

          <div className="space-y-4">
            {[
              { icon: <MapPin />, title: "Cais da Aurora", desc: "Treinos focados em resistência e agilidade ao ar livre.", color: "text-blue-500" },
              { icon: <CloudSun />, title: "Orla de Boa Viagem", desc: "Ajuste automático para o calor do meio-dia pernambucano.", color: "text-orange-500" },
              { icon: <Smartphone />, title: "Home Office", desc: "Exercícios com o peso do corpo para quando o trânsito parar Recife.", color: "text-purple-500" }
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-l-slate-200 hover:border-l-orange-500 transition-all flex items-center gap-6"
              >
                <div className={`${f.color} opacity-80 shrink-0`}>
                  {React.cloneElement(f.icon as React.ReactElement, { size: 32 })}
                </div>
                <div>
                  <h4 className="font-black text-slate-900 uppercase tracking-tight italic">{f.title}</h4>
                  <p className="text-sm text-slate-500 font-medium">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* App Ecosystem Overlay */}
        <section className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden mb-12">
           <div className="absolute top-0 right-0 p-8 opacity-20 transform rotate-12">
             <Bot size={120} className="text-cyan-400" />
           </div>
           
           <div className="relative z-10">
             <h3 className="text-3xl font-black uppercase tracking-tighter italic mb-8">
               A CAIXA DE FERRAMENTAS<br />DO <span className="text-orange-500 uppercase leading-none">PROFESSOR MODERNO</span>
             </h3>
             
             <div className="grid grid-cols-2 gap-6">
               <div className="space-y-1">
                 <div className="flex items-center gap-2 text-cyan-400 mb-2">
                   <Zap size={16} />
                   <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Smart Generator</span>
                 </div>
                 <p className="text-sm text-slate-400 font-medium">Treinos via IA em 30 segundos.</p>
               </div>
               
               <div className="space-y-1">
                 <div className="flex items-center gap-2 text-orange-400 mb-2">
                   <ShieldCheck size={16} />
                   <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Finanças</span>
                 </div>
                 <p className="text-sm text-slate-400 font-medium">Controle de planos e mensalidades.</p>
               </div>

               <div className="space-y-1">
                 <div className="flex items-center gap-2 text-lime-400 mb-2">
                   <LayoutIcon size={16} />
                   <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Agenda</span>
                 </div>
                 <p className="text-sm text-slate-400 font-medium">Gestão de horários e presenças.</p>
               </div>

               <div className="space-y-1">
                 <div className="flex items-center gap-2 text-rose-400 mb-2">
                   <Dumbbell size={16} />
                   <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Evolução</span>
                 </div>
                 <p className="text-sm text-slate-400 font-medium">Gráficos de progresso do aluno.</p>
               </div>
             </div>

             <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10">
               <div className="flex items-center gap-2 mb-4">
                 <Bot className="text-cyan-400" size={20} />
                 <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Motor de Inteligência</span>
               </div>
               <p className="text-xs text-slate-300 leading-relaxed font-medium">
                 Impulsionado pelo <span className="text-white font-bold underline decoration-cyan-500">Google Gemini AI</span>, o Recife Trainer Pro processa variáveis climáticas, nível do aluno e equipamentos disponíveis para gerar treinos biomecanicamente seguros e contextuais.
               </p>
             </div>

             <button 
                onClick={onStart}
                className="mt-12 w-full bg-orange-600 hover:bg-orange-500 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 uppercase text-xs tracking-widest shadow-2xl transition-all"
             >
               Começar Agora
               <ArrowRight size={18} />
             </button>
           </div>
        </section>

        {/* Footer */}
        <div className="text-center pb-8">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] mb-2">Recife Trainer Pro © 2026</p>
          <p className="text-[8px] text-slate-400 uppercase tracking-widest font-medium">Tecnologia, Suor e Frevo.</p>
        </div>
      </div>
    </div>
  );
};
