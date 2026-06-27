import React, { useState } from 'react';
import { ArrowRight, Instagram, Linkedin, Twitter } from 'lucide-react';
import type { NicheConfig } from '../data/mockData';

interface FooterProps {
  currentNiche: NicheConfig;
}

export const Footer: React.FC<FooterProps> = ({ currentNiche }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Simulate API subscription
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setSubmitted(false);
    }, 2000);
  };

  return (
    <footer className="bg-brand-card border-t border-border py-16 text-txt-secondary">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-border">
          
          {/* Brand Info */}
          <div className="md:col-span-5 flex flex-col items-start">
            <a href="#" className="font-heading text-2xl font-semibold tracking-tight text-txt-primary mb-4">
              <span>Orion</span>
              <span className="text-primary font-normal italic">
                {currentNiche.id === 'tecnologia' ? 'Tech' : currentNiche.id === 'imobiliaria' ? 'Estate' : 'Bella'}
              </span>
            </a>
            <p className="text-xs text-txt-muted max-w-xs leading-relaxed font-light mb-6">
              Template white-label premium de alta performance, estruturado sob os mais rígidos padrões de UI/UX e conversão digital.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="text-txt-muted hover:text-primary transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="text-txt-muted hover:text-primary transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="text-txt-muted hover:text-primary transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-bold text-txt-primary uppercase tracking-widest mb-6">
              Navegação
            </h4>
            <ul className="space-y-4 text-xs font-semibold uppercase tracking-wider">
              <li>
                <a href="#diferenciais" className="hover:text-primary transition-colors">Diferenciais</a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-primary transition-colors">Catálogo</a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-primary transition-colors">Depoimentos</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary transition-colors">Dúvidas</a>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="md:col-span-4 flex flex-col items-start">
            <h4 className="text-[10px] font-bold text-txt-primary uppercase tracking-widest mb-6">
              Newsletter
            </h4>
            <p className="text-xs text-txt-muted leading-relaxed font-light mb-4">
              Assine para receber novidades sobre atualizações, novos templates e artigos de alta conversão.
            </p>
            
            <form onSubmit={handleSubscribe} className="relative w-full">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Insira seu e-mail de negócios"
                className="w-full rounded-theme border border-border bg-brand-bg px-4 py-3 text-xs text-txt-primary pr-12 focus:border-primary focus:bg-brand-card focus:outline-none transition-all"
                required
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-theme bg-txt-primary text-brand-bg hover:bg-primary hover:text-white transition-colors"
                aria-label="Assinar"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            
            {submitted && (
              <span className="text-[10px] text-emerald-500 font-bold mt-2 animate-pulse">
                Inscrição realizada com sucesso!
              </span>
            )}
          </div>

        </div>

        {/* Bottom copyright info */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[10px] text-txt-muted uppercase tracking-widest">
          <p>&copy; 2026 Orion Studio. Todos os direitos reservados.</p>
          <p className="mt-4 sm:mt-0">Design Minimalista & Conversão Acelerada</p>
        </div>

      </div>
    </footer>
  );
};
