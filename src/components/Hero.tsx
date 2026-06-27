import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { NicheConfig } from '../data/mockData';

interface HeroProps {
  currentNiche: NicheConfig;
}

export const Hero: React.FC<HeroProps> = ({ currentNiche }) => {
  // Helper to render interactive visual mockups per niche
  const renderNicheVisual = () => {
    switch (currentNiche.id) {
      case 'tecnologia':
        return (
          <div className="w-full flex flex-col gap-4 animate-float">
            {/* Active Dashboard Widget */}
            <div className="glass-card rounded-2xl p-5 border border-border/50 relative overflow-hidden">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[10px] font-bold text-txt-secondary uppercase tracking-wider">Status: Operando</span>
                </div>
                <span className="text-[9px] bg-primary/10 text-primary font-extrabold px-2.5 py-0.5 rounded-md border border-primary/20">Real-time</span>
              </div>
              <h4 className="text-xs font-semibold text-txt-primary mb-1">Crescimento de Leads da Operação</h4>
              <p className="text-[22px] font-extrabold text-txt-primary flex items-baseline gap-1">
                3.541 <span className="text-xs text-emerald-500 font-bold">+28%</span>
              </p>
              
              {/* Dynamic Graph SVG */}
              <div className="h-28 w-full mt-4">
                <svg className="w-full h-full" viewBox="0 0 100 35" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(var(--primary))" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="rgb(var(--primary))" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 30 Q15 25 30 18 T60 12 T90 5 T100 2 L100 35 L0 35 Z"
                    fill="url(#chartGlow)"
                  />
                  <path
                    d="M0 30 Q15 25 30 18 T60 12 T90 5 T100 2"
                    fill="none"
                    stroke="rgb(var(--primary))"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  {/* Pulsing dot at chart endpoint */}
                  <circle cx="100" cy="2" r="1.5" fill="rgb(var(--primary))" />
                  <circle cx="100" cy="2" r="4" fill="rgb(var(--primary))" opacity="0.4" className="animate-ping" />
                </svg>
              </div>
            </div>
            
            {/* Automation log queue widget */}
            <div className="glass-card rounded-2xl p-4 border border-border/50">
              <div className="flex justify-between items-center text-[9px] text-txt-muted uppercase font-bold tracking-wider mb-2 border-b border-border/40 pb-2">
                <span>Fila de Automação</span>
                <span>Destino</span>
              </div>
              <div className="space-y-2 text-[10.5px]">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-primary font-bold">📥</span>
                    <span className="text-txt-primary font-medium">Novo Lead Qualificado</span>
                  </div>
                  <span className="text-txt-muted font-mono text-[9px]">HubSpot CRM</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">💬</span>
                    <span className="text-txt-primary font-medium">Template Disparado</span>
                  </div>
                  <span className="text-txt-muted font-mono text-[9px]">WhatsApp API</span>
                </div>
                <div className="flex justify-between items-center opacity-60">
                  <div className="flex items-center gap-2">
                    <span className="text-indigo-400 font-bold">🔗</span>
                    <span className="text-txt-primary font-medium">Sincronização Webhook</span>
                  </div>
                  <span className="text-txt-muted font-mono text-[9px]">ActiveCampaign</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'imobiliaria':
        return (
          <div className="w-full relative flex flex-col items-center justify-center min-h-[380px] animate-float">
            {/* Background Card */}
            <div className="absolute top-2 w-[85%] aspect-[4/3] rounded-2xl bg-brand-card/65 border border-border/50 shadow-md scale-95 origin-bottom opacity-70 translate-y-[-24px] pointer-events-none transition-all">
              <div className="w-full h-full p-4 flex flex-col justify-end">
                <div className="h-3 w-16 bg-border/60 rounded mb-2"></div>
                <div className="h-2 w-24 bg-border/40 rounded"></div>
              </div>
            </div>
            
            {/* Foreground Active Luxury Property Card */}
            <div className="w-full glass-card rounded-2xl overflow-hidden border border-border/50 shadow-xl relative z-10 group">
              {/* Mock Luxury Building vector graphics header */}
              <div className="relative aspect-[16/10] bg-brand-alt/60 flex items-center justify-center overflow-hidden border-b border-border/40">
                <svg className="w-full h-full p-8 text-txt-muted opacity-40 dark:opacity-20" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
                  {/* Conceptual geometric architecture shape */}
                  <path d="M10 90 L10 20 L50 20 L50 90 Z M50 90 L50 40 L90 40 L90 90 Z" />
                  <line x1="20" y1="30" x2="40" y2="30" />
                  <line x1="20" y1="45" x2="40" y2="45" />
                  <line x1="20" y1="60" x2="40" y2="60" />
                  <line x1="20" y1="75" x2="40" y2="75" />
                  <line x1="60" y1="50" x2="80" y2="50" />
                  <line x1="60" y1="65" x2="80" y2="65" />
                  <line x1="60" y1="80" x2="80" y2="80" />
                </svg>
                <span className="absolute top-4 left-4 rounded-full bg-txt-primary/95 text-brand-bg text-[9px] font-extrabold uppercase tracking-wider px-3 py-1 shadow">
                  Premium
                </span>
                <span className="absolute bottom-4 right-4 rounded-lg bg-brand-card/90 text-primary text-[10px] font-bold px-2.5 py-1 border border-border/40">
                  Alphaville, SP
                </span>
              </div>
              
              {/* Property Details */}
              <div className="p-5">
                <h4 className="font-heading text-base font-semibold text-txt-primary mb-1">Mansão Suspensa Sunset</h4>
                <p className="text-xs text-txt-secondary leading-relaxed font-light mb-4">Design minimalista integrado à natureza, pé direito duplo e piscina aquecida.</p>
                
                {/* Attributes Row */}
                <div className="flex gap-4 text-[9px] text-txt-muted uppercase font-bold tracking-wider mb-4 border-b border-border/40 pb-3">
                  <span>📐 340m²</span>
                  <span>🛏️ 4 Suítes</span>
                  <span>🚗 4 Vagas</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="font-heading text-lg font-bold text-txt-primary">R$ 3.100.000</span>
                  <span className="text-[10px] text-primary font-bold underline cursor-pointer hover:text-primary-hover transition-colors">Agendar Visita</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'estetica':
      default:
        return (
          <div className="w-full glass-card rounded-2xl p-6 border border-border/50 shadow-xl flex flex-col justify-between min-h-[360px] animate-float relative overflow-hidden">
            {/* Background lines decorative */}
            <div className="absolute top-0 right-0 w-36 h-36 rounded-full bg-primary/10 blur-3xl"></div>
            
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-[9px] font-bold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full border border-primary/20">Bella Protocolos</span>
              <span className="text-[10px] text-txt-muted">Certificação Médica</span>
            </div>
            
            {/* Minimal Aesthetic Vector Art */}
            <div className="my-auto py-4 flex flex-col items-center justify-center relative">
              <svg className="w-40 h-40 text-primary/30" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
                {/* Concept of cosmetic treatment face lines */}
                <path d="M30 30 Q50 20 70 30 Q75 40 70 50 Q60 65 50 85" strokeLinecap="round" />
                <path d="M50 20 C45 35 45 45 50 85" strokeLinecap="round" strokeDasharray="3,3" />
                {/* Glowing treatment points */}
                <circle cx="50" cy="35" r="2.5" fill="currentColor" className="animate-pulse" />
                <circle cx="62" cy="45" r="2.5" fill="currentColor" className="animate-pulse" />
                <circle cx="48" cy="60" r="2.5" fill="currentColor" className="animate-pulse" />
              </svg>
              
              {/* Floating Badge Indicator 1 */}
              <div className="absolute top-6 -left-2 glass-panel border border-border/50 rounded-xl px-3 py-1.5 text-[10px] font-semibold text-txt-primary flex items-center gap-1.5 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-primary animate-ping"></span>
                Ácido Hialurônico
              </div>
              
              {/* Floating Badge Indicator 2 */}
              <div className="absolute bottom-6 -right-2 glass-panel border border-border/50 rounded-xl px-3 py-1.5 text-[10px] font-semibold text-txt-primary flex items-center gap-1.5 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                Protocolo Facial Slim
              </div>
            </div>
            
            {/* Footer Info */}
            <div className="border-t border-border/40 pt-4 mt-4 flex justify-between items-center text-xs font-semibold text-txt-secondary">
              <span>100% Seguro</span>
              <span className="text-primary italic">Resultados Naturais</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section className="relative overflow-hidden bg-brand-alt/45 py-20 md:py-32 border-b border-border/40">
      {/* Decorative subtle background mesh - Ambient Blobs */}
      <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 z-0">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/15 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* HERO CONTENT */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary mb-6">
              <Sparkles className="h-3.5 w-3.5 text-primary animate-pulse" />
              <span>Solução White-Label Exclusiva</span>
            </div>

            {/* Headline H1 with premium dynamic gradient */}
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-txt-primary mb-6">
              {currentNiche.heroTitle.split(' ').map((word, i) => {
                const words = currentNiche.heroTitle.split(' ');
                if (i >= words.length - 2) {
                  return (
                    <span 
                      key={i} 
                      className="text-transparent bg-clip-text italic font-normal inline-block"
                      style={{
                        backgroundImage: `linear-gradient(to right, rgb(${currentNiche.primaryRGB}), rgb(${currentNiche.primaryHoverRGB}))`
                      }}
                    >
                      &nbsp;{word}
                    </span>
                  );
                }
                return <span key={i}> {word}</span>;
              })}
            </h1>

            {/* Sub-headline H2 */}
            <p className="text-base md:text-lg lg:text-xl font-light text-txt-secondary leading-relaxed mb-10 max-w-2xl">
              {currentNiche.heroSubtitle} {currentNiche.heroDescription}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-12">
              <a
                href="#catalogo"
                className="relative overflow-hidden flex items-center justify-center gap-2 rounded-xl bg-txt-primary px-8 py-4 text-sm font-semibold tracking-wider text-brand-bg uppercase hover:bg-primary hover:text-white transition-all shadow-lg hover:shadow-primary/25 active:scale-95 group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>{currentNiche.heroCTA}</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
                <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-white/20 -skew-x-12 group-hover:animate-shine"></div>
              </a>
              <a
                href="#contato"
                className="flex items-center justify-center rounded-xl border border-border bg-brand-card px-8 py-4 text-sm font-semibold tracking-wider text-txt-primary uppercase hover:border-primary hover:text-primary hover:bg-primary/5 transition-all active:scale-95"
              >
                Falar Conosco
              </a>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-8 w-full border-t border-border/60 pt-8">
              <div>
                <h4 className="font-heading text-2xl md:text-3xl font-semibold text-primary">{currentNiche.statVal1}</h4>
                <p className="text-[10px] font-bold text-txt-muted uppercase tracking-wider mt-1">{currentNiche.statLabel1}</p>
              </div>
              <div>
                <h4 className="font-heading text-2xl md:text-3xl font-semibold text-primary">{currentNiche.statVal2}</h4>
                <p className="text-[10px] font-bold text-txt-muted uppercase tracking-wider mt-1">{currentNiche.statLabel2}</p>
              </div>
              <div>
                <h4 className="font-heading text-2xl md:text-3xl font-semibold text-primary">{currentNiche.statVal3}</h4>
                <p className="text-[10px] font-bold text-txt-muted uppercase tracking-wider mt-1">{currentNiche.statLabel3}</p>
              </div>
            </div>

          </div>

          {/* HERO VISUAL (Dynamic Mockups based on niche) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full relative z-10">
            <div className="w-full max-w-[420px]">
              {renderNicheVisual()}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
