import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/mockData';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-brand-bg border-b border-border/40 relative">
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="text-[10px] font-bold tracking-widest text-primary uppercase bg-primary/10 px-3 py-1 rounded-full border border-primary/20">Dúvidas Técnicas</span>
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight text-txt-primary mt-4 mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-xs font-light text-txt-secondary max-w-md mx-auto leading-relaxed">
            Esclareça as principais dúvidas sobre nossa arquitetura e veja como funciona a integração do site catálogo.
          </p>
        </div>

        {/* Accordion List */}
        <div className="mx-auto max-w-3xl flex flex-col">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            
            return (
              <div
                key={item.id}
                className={`border-b border-border/50 py-1 transition-all duration-300 ${
                  isOpen ? 'border-l-2 border-l-primary pl-4' : 'border-l-0 pl-0'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="flex w-full items-center justify-between py-6 text-left font-heading text-sm md:text-base font-bold text-txt-primary hover:text-primary transition-colors focus:outline-none cursor-pointer group"
                >
                  <span>{item.question}</span>
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full border border-border/80 text-primary bg-brand-card shadow-sm transition-transform duration-300 group-hover:border-primary ${
                    isOpen ? 'rotate-180 bg-primary/10 border-primary' : 'rotate-0'
                  }`}>
                    {isOpen ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                  </span>
                </button>

                {/* Smooth Expandable Panel */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <p className="text-xs text-txt-secondary leading-relaxed font-light">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
