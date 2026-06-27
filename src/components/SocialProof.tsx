import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';

export const SocialProof: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="depoimentos" className="py-20 md:py-28 bg-brand-alt/15 border-b border-border/40 relative">
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="text-[10px] font-bold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full border border-primary/20">Prova Social</span>
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight text-txt-primary mt-4 mb-4">
            Aprovado por Líderes do Mercado
          </h2>
          <p className="text-xs font-light text-txt-secondary max-w-md mx-auto leading-relaxed">
            Confira o depoimento de marcas que já integraram nossa arquitetura de conversão às suas operações comerciais.
          </p>
        </div>

        {/* Dynamic Testimonial Display Box */}
        <div className="mx-auto max-w-3xl relative glass-card bg-brand-card/90 border border-border/50 rounded-2xl p-8 md:p-12 shadow-lg mb-16 overflow-hidden group">
          
          {/* Decorative watermark quote mark */}
          <div className="absolute -top-4 -left-4 text-primary/10 pointer-events-none select-none">
            <Quote className="h-32 w-32 fill-current" />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center">
            
            {/* Stars */}
            <div className="flex gap-1.5 mb-6">
              {[...Array(TESTIMONIALS[activeSlide].rating)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>

            {/* Testimonial Content */}
            <p className="text-base md:text-lg font-light text-txt-secondary italic leading-relaxed mb-8 max-w-xl">
              "{TESTIMONIALS[activeSlide].content}"
            </p>

            {/* User Avatar vector style */}
            <div className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm border border-primary/25 shadow-inner select-none">
              {TESTIMONIALS[activeSlide].avatarText}
              <div className="absolute inset-0 rounded-full border border-primary/10 animate-pulse-slow"></div>
            </div>

            {/* User Details */}
            <h4 className="font-heading text-base font-bold text-txt-primary leading-none">
              {TESTIMONIALS[activeSlide].name}
            </h4>
            <p className="text-[9px] font-bold text-txt-muted uppercase tracking-wider mt-1.5 font-sans">
              {TESTIMONIALS[activeSlide].role} &mdash; <span className="text-primary">{TESTIMONIALS[activeSlide].company}</span>
            </p>

            {/* Dot Indicators */}
            <div className="flex gap-2 mt-6">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2 w-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeSlide === index ? 'w-4 bg-primary' : 'bg-border/60 hover:bg-primary/50'
                  }`}
                  aria-label={`Ir para depoimento ${index + 1}`}
                />
              ))}
            </div>

          </div>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 md:-left-16 z-20">
            <button
              onClick={handlePrev}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-brand-card text-txt-primary hover:border-primary hover:text-primary transition-all active:scale-90 shadow-sm cursor-pointer"
              aria-label="Depoimento Anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-4 md:-right-16 z-20">
            <button
              onClick={handleNext}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-brand-card text-txt-primary hover:border-primary hover:text-primary transition-all active:scale-90 shadow-sm cursor-pointer"
              aria-label="Próximo Depoimento"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Slide Progress indicator bar at the bottom */}
          <div className="absolute bottom-0 left-0 w-full h-[3px] bg-border/30">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out" 
              style={{ width: `${((activeSlide + 1) / TESTIMONIALS.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Partners Logos (Sleek minimalist representation) */}
        <div className="border-t border-border/40 pt-12">
          <p className="text-center text-[9px] font-bold text-txt-muted uppercase tracking-widest mb-8">
            Marcas Parceiras que Operam com Nossos Sistemas
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 opacity-50 dark:opacity-30">
            <div className="px-4 py-2 border border-border/40 rounded-xl bg-brand-card/45">
              <span className="font-heading text-xs font-extrabold tracking-widest text-txt-primary">NEXUS INC</span>
            </div>
            <div className="px-4 py-2 border border-border/40 rounded-xl bg-brand-card/45">
              <span className="font-heading text-xs font-extrabold tracking-widest text-txt-primary">AURA DESIGN</span>
            </div>
            <div className="px-4 py-2 border border-border/40 rounded-xl bg-brand-card/45">
              <span className="font-heading text-xs font-extrabold tracking-widest text-txt-primary">VERTERE</span>
            </div>
            <div className="px-4 py-2 border border-border/40 rounded-xl bg-brand-card/45">
              <span className="font-heading text-xs font-extrabold tracking-widest text-txt-primary">KAIZEN CORP</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
