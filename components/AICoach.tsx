
import React, { useState, useRef, useEffect } from 'react';
import { Student } from '../types';
import { getAICoachStream } from '../geminiService';
import { 
  ChevronLeft, Send, Bot, User, Sparkles, 
  Loader2, Zap, MessageSquare, Flame, Droplets,
  ShieldCheck, RefreshCcw
} from 'lucide-react';

interface AICoachProps {
  student: Student;
  onBack: () => void;
}

interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export const AICoach: React.FC<AICoachProps> = ({ student, onBack }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem(`ai_coach_chat_${student.id}`);
    return saved ? JSON.parse(saved) : [
      { 
        role: 'model', 
        parts: [{ text: `E aí, ${student.name.split(' ')[0]}! Visse que calor tá fazendo hoje? Sou o **Coach Capibaribe**, seu mentor virtual. Como posso te ajudar a bater suas metas de ${student.goal.toLowerCase()} hoje? 🐊🔥` }] 
      }
    ];
  });
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem(`ai_coach_chat_${student.id}`, JSON.stringify(messages));
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, student.id]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const history = [...messages, userMessage];
      const result = await getAICoachStream(student, history);
      
      let fullResponse = '';
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: '' }] }]);

      for await (const chunk of result.stream) {
        fullResponse += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          const lastMsg = newMessages[newMessages.length - 1];
          if (lastMsg.role === 'model') {
            lastMsg.parts[0].text = fullResponse;
          }
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Erro Coach AI:", error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        parts: [{ text: "Oxe, deu um revertério aqui na minha conexão. Tenta de novo num instante, visse?" }] 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const suggestions = [
    { label: "Dica pro calor", text: "Me dá uma dica de como treinar com segurança nesse calor de Recife?", icon: <Droplets size={14} className="text-cyan-500" /> },
    { label: "Motivação", text: "Tô meio sem energia hoje, me dá uma motivação nível Recife Pro!", icon: <Zap size={14} className="text-orange-500" /> },
    { label: "Dica Nutricional", text: "O que seria um bom pré-treino leve para o clima de Pernambuco?", icon: <Flame size={14} className="text-rose-500" /> }
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] animate-in fade-in duration-500 space-y-4">
      {/* Header */}
      <div className="bg-white p-4 rounded-[2rem] border shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 text-slate-500 hover:bg-slate-50 rounded-full">
            <ChevronLeft size={24} />
          </button>
          <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-cyan-400 shadow-lg border border-white/10 relative">
            <Bot size={28} />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-800 uppercase tracking-tighter">Coach Capibaribe</h4>
            <div className="flex items-center gap-1">
              <Sparkles size={10} className="text-orange-500" />
              <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Mentor AI Pro</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => { if(window.confirm("Deseja limpar o histórico?")) setMessages([]); }}
          className="p-3 text-slate-300 hover:text-rose-500 transition-colors"
        >
          <RefreshCcw size={18} />
        </button>
      </div>

      {/* Chat History */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50/50 rounded-[2.5rem] border-2 border-dashed border-slate-200 no-scrollbar"
      >
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${m.role === 'user' ? 'bg-orange-500 text-white' : 'bg-slate-900 text-cyan-400'}`}>
                {m.role === 'user' ? <User size={16} /> : <Bot size={18} />}
              </div>
              <div className={`p-5 rounded-3xl text-xs font-medium leading-relaxed ${
                m.role === 'user' 
                  ? 'bg-orange-500 text-white rounded-tr-none shadow-lg shadow-orange-100' 
                  : 'bg-white text-slate-700 rounded-tl-none border border-slate-100 shadow-sm'
              }`}>
                {m.parts[0].text ? (
                  <div className="prose prose-slate prose-xs max-w-none prose-p:my-1">
                    {m.parts[0].text.split('\n').map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                ) : (
                  <Loader2 className="animate-spin text-cyan-500" size={16} />
                )}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
           <div className="flex justify-start">
             <div className="flex gap-3 animate-pulse">
                <div className="w-8 h-8 rounded-xl bg-slate-200"></div>
                <div className="h-10 w-20 bg-slate-100 rounded-3xl"></div>
             </div>
           </div>
        )}
      </div>

      {/* Suggestions */}
      {!isTyping && messages.length < 10 && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar px-2">
          {suggestions.map((s, i) => (
            <button 
              key={i} 
              onClick={() => handleSend(s.text)}
              className="shrink-0 bg-white border border-slate-100 px-4 py-2.5 rounded-2xl flex items-center gap-2 shadow-sm active:scale-95 transition-all"
            >
              {s.icon}
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-tight">{s.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSend(input); }} 
        className="bg-white p-3 rounded-[2.5rem] border shadow-2xl flex gap-2 items-center"
      >
        <div className="flex-1 relative">
          <input 
            type="text" 
            value={input} 
            onChange={e => setInput(e.target.value)}
            disabled={isTyping}
            placeholder="Diga aí, Coach..."
            className="w-full bg-slate-50 border-none rounded-[2rem] px-6 py-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
          />
        </div>
        <button 
          type="submit" 
          disabled={!input.trim() || isTyping}
          className="bg-slate-900 text-white p-4 rounded-full shadow-xl active:scale-90 transition-all disabled:opacity-50"
        >
          {isTyping ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
        </button>
      </form>
      
      <div className="flex items-center justify-center gap-2 opacity-30 pb-2">
        <ShieldCheck size={10} />
        <span className="text-[8px] font-black uppercase tracking-widest">Respostas geradas por IA Pro</span>
      </div>
    </div>
  );
};
