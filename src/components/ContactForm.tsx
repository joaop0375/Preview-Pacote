import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import type { NicheConfig } from '../data/mockData';

interface ContactFormProps {
  currentNiche: NicheConfig;
  selectedProduct: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ currentNiche, selectedProduct }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [product, setProduct] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  // Pre-fill the product select field when user clicks "Select" in a product card
  useEffect(() => {
    if (selectedProduct) {
      setProduct(selectedProduct);
    }
  }, [selectedProduct]);

  // Steps active indicators logic
  const isStep1Done = !!name && phone.trim().length >= 8;
  const isStep2Done = !!product;
  const isStep3Done = status === 'success';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !phone || !product) {
      alert('Por favor, preencha todos os campos obrigatórios (*).');
      return;
    }

    setStatus('loading');

    // Config default values (can be customized via code configuration)
    const destinationPhone = "5561981269780";

    const messageTemplate = `Olá! Preenchi o formulário no site e gostaria de iniciar meu projeto.

*Nome:* ${name}
*WhatsApp:* ${phone}
*Solução Selecionada:* ${product}
*Anotações:* ${notes || "Nenhuma"}

*Origem:* Lead Qualificado Orion Catálogo 🚀`;

    const encodedMsg = encodeURIComponent(messageTemplate);
    const waUrl = `https://wa.me/${destinationPhone}?text=${encodedMsg}`;

    // Supabase Edge Function Webhook Integration
    const WEBHOOK_URL = 'https://davsrahhdgxncnbjefkc.supabase.co/functions/v1/website-form-webhook';

    const webhookPayload = {
      name: name,
      email: '', // O e-mail não é coletado neste formulário específico
      phone: phone,
      company_id: 8,
      funnel_id: 11, // Define o funil específico onde o lead deve aparecer
      user_id: '6586a7ab-7e0a-4549-866e-7ee2a6a76d92', // Atribui o lead ao usuário Gestor
      status: 'new', // Status inicial obrigatório para aparecer no funil
      source: `LP Orion (${currentNiche.name})`,
      notes: `Interesse em: ${product}. Anotações: ${notes || "Nenhuma"}`
    };

    try {
      // Dispara o webhook assincronamente (não bloqueia o redirecionamento do WhatsApp)
      fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(webhookPayload)
      }).catch(err => console.warn("Falha no disparo do webhook CRM (background):", err));
    } catch (err) {
      console.warn("Falha ao preparar requisição do webhook:", err);
    }

    // Success flow
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        window.location.href = waUrl;
        setName('');
        setPhone('');
        setProduct('');
        setNotes('');
        setStatus('idle');
      }, 800);
    }, 600);
  };

  return (
    <section id="contato" className="py-20 md:py-28 bg-brand-alt/25 border-b border-border/40 relative">
      {/* Decorative Blur Blob */}
      <div className="absolute top-1/2 left-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Information Side */}
          <div className="lg:col-span-6 flex flex-col justify-center h-full">
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight text-txt-primary mb-6">
              Inicie seu Projeto <br />
              <span className="text-primary italic font-normal">Conectado e Automatizado</span>
            </h2>
            <p className="text-sm font-light text-txt-secondary leading-relaxed mb-8 max-w-xl">
              Preencha os campos ao lado para registrar seu lead em nossa retaguarda corporativa de alta performance e abrir o canal de comunicação direto pelo WhatsApp.
            </p>

            {/* Visual Step Tracker List */}
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold border transition-all duration-300 ${isStep1Done ? 'bg-primary border-primary text-white shadow-md shadow-primary/25 scale-105' : 'border-border bg-brand-card text-txt-muted'
                  }`}>
                  {isStep1Done ? '✓' : '1'}
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold text-txt-primary leading-tight">Dados de Identificação</h4>
                  <p className="text-[11px] text-txt-secondary leading-relaxed font-light mt-1">Seu nome e WhatsApp para integrarmos na nossa base de atendimento.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold border transition-all duration-300 ${isStep2Done ? 'bg-primary border-primary text-white shadow-md shadow-primary/25 scale-105' : 'border-border bg-brand-card text-txt-muted'
                  }`}>
                  {isStep2Done ? '✓' : '2'}
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold text-txt-primary leading-tight">Escolha da Solução</h4>
                  <p className="text-[11px] text-txt-secondary leading-relaxed font-light mt-1">Selecione o serviço ou produto de interesse no catálogo digital.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold border transition-all duration-300 ${isStep3Done ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/25 scale-105' : 'border-border bg-brand-card text-txt-muted'
                  }`}>
                  {isStep3Done ? '✓' : '3'}
                </div>
                <div>
                  <h4 className="font-heading text-sm font-bold text-txt-primary leading-tight">Envio & Fechamento</h4>
                  <p className="text-[11px] text-txt-secondary leading-relaxed font-light mt-1">Encaminhamento automático e imediato para o WhatsApp comercial.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-6 w-full">
            <div className="glass-card rounded-2xl border border-border/50 bg-brand-card/90 p-8 md:p-10 shadow-lg relative overflow-hidden">
              {/* Card top border glowing accent */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary to-primary-hover"></div>

              <h3 className="font-heading text-xl font-bold text-txt-primary mb-1">
                Ficha de Interesse
              </h3>
              <p className="text-xs text-txt-muted mb-8">
                Preencha os dados e escolha a sua solução.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] font-bold text-txt-primary uppercase tracking-wider mb-2">
                    Seu Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Digite seu nome completo"
                    className="w-full rounded-xl border border-border/80 bg-brand-bg/50 px-4 py-3.5 text-xs text-txt-primary focus:border-primary focus:bg-brand-card focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-[10px] font-bold text-txt-primary uppercase tracking-wider mb-2">
                    WhatsApp de Contato *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(00) 90000-0000"
                    className="w-full rounded-xl border border-border/80 bg-brand-bg/50 px-4 py-3.5 text-xs text-txt-primary focus:border-primary focus:bg-brand-card focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="product" className="block text-[10px] font-bold text-txt-primary uppercase tracking-wider mb-2">
                    Solução de Interesse *
                  </label>
                  <select
                    id="product"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    className="w-full rounded-xl border border-border/80 bg-brand-bg/50 px-4 py-3.5 text-xs text-txt-primary focus:border-primary focus:bg-brand-card focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 cursor-pointer"
                    required
                  >
                    <option value="" disabled>Escolha a solução...</option>
                    {currentNiche.products.map(p => (
                      <option key={p.id} value={p.name}>{p.name} ({p.price})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-[10px] font-bold text-txt-primary uppercase tracking-wider mb-2">
                    Anotações Adicionais
                  </label>
                  <textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Descreva brevemente sua necessidade ou cenário..."
                    rows={3}
                    className="w-full rounded-xl border border-border/80 bg-brand-bg/50 px-4 py-3.5 text-xs text-txt-primary focus:border-primary focus:bg-brand-card focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status !== 'idle'}
                  className="relative overflow-hidden flex w-full items-center justify-center gap-2 rounded-xl bg-txt-primary py-4 text-xs font-bold uppercase tracking-widest text-brand-bg hover:bg-primary hover:text-white transition-all disabled:opacity-50 shadow-md hover:shadow-primary/25 cursor-pointer group"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {status === 'idle' && (
                      <>
                        <span>Solicitar Atendimento</span>
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                    {status === 'loading' && (
                      <>
                        <span className="h-3.5 w-3.5 border-2 border-brand-bg border-t-transparent rounded-full animate-spin"></span>
                        <span>Processando Lead...</span>
                      </>
                    )}
                    {status === 'success' && (
                      <>
                        <span>Enviado! Conectando...</span>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      </>
                    )}
                  </span>
                  <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-white/20 -skew-x-12 group-hover:animate-shine"></div>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
