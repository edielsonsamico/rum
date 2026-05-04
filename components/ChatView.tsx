
import React, { useState } from 'react';
import { Student } from '../types';
import { ChevronLeft, Send, User, CheckCheck } from 'lucide-react';

interface ChatViewProps {
  student: Student;
  onBack: () => void;
}

export const ChatView: React.FC<ChatViewProps> = ({ student, onBack }) => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'student', text: 'Oi prof! Senti um pouco de cansaço no treino de hoje na Jaqueira.', time: '10:30' },
    { id: 2, sender: 'me', text: 'Normal pelo calor de hoje. Bebeu os 2L de água recomendados?', time: '10:35' },
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), sender: 'me', text: input, time: 'Agora' }]);
    setInput('');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-in fade-in duration-500">
      <div className="bg-white p-4 rounded-t-3xl border-b flex items-center gap-3">
        <button onClick={onBack} className="p-2 text-slate-500 hover:bg-slate-50 rounded-full">
          <ChevronLeft size={24} />
        </button>
        <div className="w-10 h-10 bg-slate-100 rounded-full overflow-hidden">
          {student.photoUrl ? <img src={student.photoUrl} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-slate-300"><User size={20} /></div>}
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-800">{student.name}</h4>
          <span className="text-[9px] text-emerald-500 font-black uppercase tracking-widest">Online Agora</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl text-xs shadow-sm ${m.sender === 'me' ? 'bg-slate-900 text-white rounded-tr-none' : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'}`}>
              <p>{m.text}</p>
              <div className={`flex items-center justify-end gap-1 mt-1 opacity-50 text-[8px] font-bold ${m.sender === 'me' ? 'text-white' : 'text-slate-400'}`}>
                {m.time} {m.sender === 'me' && <CheckCheck size={10} />}
              </div>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="bg-white p-4 rounded-b-3xl border-t flex gap-2">
        <input 
          type="text" value={input} onChange={e => setInput(e.target.value)}
          placeholder="Digite sua mensagem para Recife Trainer..."
          className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none"
        />
        <button type="submit" className="bg-orange-500 text-white p-3 rounded-2xl shadow-lg shadow-orange-100 active:scale-90 transition-all">
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};
