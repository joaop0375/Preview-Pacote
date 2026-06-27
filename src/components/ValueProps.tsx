import React from 'react';
import { Rocket, ShieldCheck, Headphones } from 'lucide-react';
import type { NicheConfig } from '../data/mockData';

interface ValuePropsProps {
  currentNiche: NicheConfig;
}

export const ValueProps: React.FC<ValuePropsProps> = ({ currentNiche }) => {
  // Select niche name to adapt wording
  const nicheLabel = currentNiche.name.toLowerCase();

  return (
    <section id="diferenciais" className="py-20 md:py-28 bg-brand-card/30 border-b border-border/40 relative">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Decorative Grid Mesh */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-5xl opacity-5 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--color-primary)_0%,_transparent_70%)] z-0"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 relative z-10">
          
          {/* PROP 1 */}
          <div className="glass-card flex flex-col items-start p-8 rounded-2xl border border-border/50 bg-brand-card/85 shadow-sm group">
            <div className="relative mb-6 flex h-14 w-14 items-center justify-center">
              {/* Spinning Orbital rings */}
              <div className="absolute inset-0 rounded-xl border border-primary/20 animate-orbit-slow group-hover:scale-110 transition-transform duration-300"></div>
              <div className="absolute inset-1.5 rounded-xl border border-dashed border-primary/35 animate-pulse-slow"></div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary shadow-inner">
                <Rocket className="h-5 w-5 transform group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <h3 className="font-heading text-lg font-bold text-txt-primary tracking-tight mb-3">
              Velocidade Máxima
            </h3>
            <p className="text-xs text-txt-secondary leading-relaxed font-light">
              Nossa estrutura ultra leve estruturada em React + Vite garante o carregamento inicial em menos de 1.2 segundos, retendo mais leads qualificados para marcas de {nicheLabel}.
            </p>
          </div>

          {/* PROP 2 */}
          <div className="glass-card flex flex-col items-start p-8 rounded-2xl border border-border/50 bg-brand-card/85 shadow-sm group">
            <div className="relative mb-6 flex h-14 w-14 items-center justify-center">
              {/* Spinning Orbital rings */}
              <div className="absolute inset-0 rounded-xl border border-primary/20 animate-orbit-slow group-hover:scale-110 transition-transform duration-300" style={{ animationDirection: 'reverse' }}></div>
              <div className="absolute inset-1.5 rounded-xl border border-dashed border-primary/35 animate-pulse-slow"></div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary shadow-inner">
                <Headphones className="h-5 w-5 transform group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <h3 className="font-heading text-lg font-bold text-txt-primary tracking-tight mb-3">
              Suporte Personalizado
            </h3>
            <p className="text-xs text-txt-secondary leading-relaxed font-light">
              Nosso funil orienta a jornada de compra diretamente ao seu vendedor no WhatsApp com dados prontos de leads de {nicheLabel}, reduzindo a fricção e acelerando o fechamento em 90%.
            </p>
          </div>

          {/* PROP 3 */}
          <div className="glass-card flex flex-col items-start p-8 rounded-2xl border border-border/50 bg-brand-card/85 shadow-sm group">
            <div className="relative mb-6 flex h-14 w-14 items-center justify-center">
              {/* Spinning Orbital rings */}
              <div className="absolute inset-0 rounded-xl border border-primary/20 animate-orbit-slow group-hover:scale-110 transition-transform duration-300"></div>
              <div className="absolute inset-1.5 rounded-xl border border-dashed border-primary/35 animate-pulse-slow"></div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary shadow-inner">
                <ShieldCheck className="h-5 w-5 transform group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <h3 className="font-heading text-lg font-bold text-txt-primary tracking-tight mb-3">
              Garantia & Retaguarda
            </h3>
            <p className="text-xs text-txt-secondary leading-relaxed font-light">
              Integração redundante com webhooks HTTPS (HubSpot, CRM próprio, n8n). Asseguramos que nenhum contato seja perdido, mantendo a retaguarda corporativa sob segurança total.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
