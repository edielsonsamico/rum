
import React, { useState } from 'react';
import { Student, PlanTier } from '../types';
import { ChevronLeft, QrCode, CreditCard, ShieldCheck, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';

interface PaymentFlowProps {
  student: Student;
  planTier: PlanTier;
  price: number;
  onSuccess: () => void;
  onCancel: () => void;
}

export const PaymentFlow: React.FC<PaymentFlowProps> = ({ student, planTier, price, onSuccess, onCancel }) => {
  const [method, setMethod] = useState<'pix' | 'card' | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'selection' | 'processing' | 'success'>('selection');

  const handlePay = () => {
    setLoading(true);
    setStep('processing');
    
    // Simular processamento de pagamento
    setTimeout(() => {
      setLoading(false);
      setStep('success');
      setTimeout(() => {
        onSuccess();
      }, 2000);
    }, 2500);
  };

  if (step === 'success') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center animate-in zoom-in-95 duration-500">
        <div className="w-24 h-24 bg-emerald-500 text-white rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-emerald-200">
          <CheckCircle2 size={48} strokeWidth={3} />
        </div>
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tighter">PAGAMENTO APROVADO!</h2>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Plano {planTier} ativado com sucesso.</p>
        </div>
        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex items-center gap-3">
          <Sparkles size={20} className="text-emerald-500" />
          <span className="text-[10px] font-black text-emerald-700 uppercase">Recursos Premium Liberados</span>
        </div>
      </div>
    );
  }

  if (step === 'processing') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
        <Loader2 className="animate-spin text-orange-500" size={64} />
        <div>
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-widest">Validando Transação...</h2>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Não feche o app durante o processo.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center gap-3">
        <button onClick={onCancel} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-slate-800">Pagamento Recife Pro</h2>
      </div>

      <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute right-[-10%] top-[-10%] opacity-10 rotate-12"><CreditCard size={150} /></div>
        <div className="relative z-10">
          <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/5">Upgrade de Conta</span>
          <h3 className="text-3xl font-black mt-4 tracking-tighter leading-none">Plano {planTier}</h3>
          <div className="flex items-end gap-1 mt-2">
            <span className="text-sm font-bold opacity-60 mb-1">R$</span>
            <span className="text-4xl font-black">{price}</span>
            <span className="text-xs font-bold opacity-60 mb-1">/mês</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Escolha o Método</h4>
        
        <button 
          onClick={() => setMethod('pix')}
          className={`w-full p-6 rounded-[2rem] border-2 transition-all flex items-center justify-between ${
            method === 'pix' ? 'border-orange-500 bg-orange-50' : 'border-slate-100 bg-white'
          }`}
        >
          <div className="flex items-center gap-4">
             <div className={`p-3 rounded-2xl ${method === 'pix' ? 'bg-orange-500 text-white' : 'bg-slate-50 text-slate-400'}`}>
                <QrCode size={24} />
             </div>
             <div className="text-left">
                <p className="font-black text-slate-800 uppercase text-xs tracking-tight">Pagar com PIX</p>
                <p className="text-[10px] text-emerald-500 font-bold uppercase">Liberação Instantânea</p>
             </div>
          </div>
          {method === 'pix' && <div className="w-4 h-4 rounded-full bg-orange-500 ring-4 ring-orange-100"></div>}
        </button>

        <button 
          onClick={() => setMethod('card')}
          className={`w-full p-6 rounded-[2rem] border-2 transition-all flex items-center justify-between ${
            method === 'card' ? 'border-orange-500 bg-orange-50' : 'border-slate-100 bg-white'
          }`}
        >
          <div className="flex items-center gap-4">
             <div className={`p-3 rounded-2xl ${method === 'card' ? 'bg-orange-500 text-white' : 'bg-slate-50 text-slate-400'}`}>
                <CreditCard size={24} />
             </div>
             <div className="text-left">
                <p className="font-black text-slate-800 uppercase text-xs tracking-tight">Cartão de Crédito</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Até 12x sem juros</p>
             </div>
          </div>
          {method === 'card' && <div className="w-4 h-4 rounded-full bg-orange-500 ring-4 ring-orange-100"></div>}
        </button>
      </div>

      {method === 'pix' && (
        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl flex flex-col items-center text-center space-y-4 animate-in slide-in-from-top-4 duration-500">
           <div className="w-40 h-40 bg-slate-50 rounded-[2rem] p-4 border-2 border-slate-100 flex items-center justify-center">
              <QrCode size={100} className="text-slate-900" />
           </div>
           <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-relaxed">Escaneie o código acima ou copie o link para pagar</p>
              <button className="mt-3 text-[10px] font-black text-orange-500 border-2 border-orange-500 px-6 py-2 rounded-xl active:scale-90 transition-all uppercase">Copiar Código PIX</button>
           </div>
        </div>
      )}

      {method === 'card' && (
        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl space-y-4 animate-in slide-in-from-top-4 duration-500">
           <div className="space-y-4">
              <div className="space-y-1">
                 <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Número do Cartão</label>
                 <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                   <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Validade</label>
                   <input type="text" placeholder="MM/AA" className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm focus:outline-none" />
                </div>
                <div className="space-y-1">
                   <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">CVV</label>
                   <input type="text" placeholder="123" className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm focus:outline-none" />
                </div>
              </div>
           </div>
        </div>
      )}

      {method && (
        <button 
          onClick={handlePay}
          className="w-full bg-orange-500 text-white font-black py-5 rounded-[2.5rem] shadow-2xl shadow-orange-200 flex items-center justify-center gap-3 active:scale-95 transition-all uppercase tracking-widest text-sm border-t-4 border-orange-400"
        >
          <ShieldCheck size={20} /> Confirmar Pagamento
        </button>
      )}
    </div>
  );
};
