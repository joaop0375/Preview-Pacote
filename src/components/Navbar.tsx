import React, { useState } from 'react';
import { Sun, Moon, Sparkles, ChevronDown, Menu, X } from 'lucide-react';
import { NICHES, type NicheConfig } from '../data/mockData';

interface NavbarProps {
  currentNiche: NicheConfig;
  setNiche: (nicheKey: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentNiche,
  setNiche,
  darkMode,
  toggleDarkMode,
}) => {
  const [nicheDropdownOpen, setNicheDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-brand-bg/75 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* LOGO */}
        <a href="#" className="font-heading text-2xl font-semibold tracking-tight text-txt-primary flex items-center gap-3 group">
          <div className="relative flex items-center justify-center h-9 w-9 rounded-xl bg-primary text-white font-extrabold shadow-md shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
            O
            <div className="absolute inset-0 rounded-xl border border-white/20 animate-pulse-slow"></div>
          </div>
          <span className="tracking-tight">
            Orion
            <span className="text-primary font-normal italic ml-0.5">
              {currentNiche.id === 'tecnologia' ? 'Tech' : currentNiche.id === 'imobiliaria' ? 'Estate' : 'Bella'}
            </span>
          </span>
        </a>

        {/* CENTER LINKS (DESKTOP) */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#diferenciais" className="relative py-1 text-sm font-medium text-txt-secondary hover:text-primary transition-colors group">
            Diferenciais
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#catalogo" className="relative py-1 text-sm font-medium text-txt-secondary hover:text-primary transition-colors group">
            Catálogo
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#depoimentos" className="relative py-1 text-sm font-medium text-txt-secondary hover:text-primary transition-colors group">
            Depoimentos
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#faq" className="relative py-1 text-sm font-medium text-txt-secondary hover:text-primary transition-colors group">
            Perguntas
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        {/* RIGHT ACTIONS (DESKTOP) */}
        <div className="hidden md:flex items-center gap-4">
          {/* NICHE SELECTOR DROPDOWN (Commercial Sales Tool) */}
          <div className="relative">
            <button
              onClick={() => setNicheDropdownOpen(!nicheDropdownOpen)}
              className="flex items-center gap-2 rounded-xl border border-border/80 bg-brand-card px-4 py-2 text-xs font-semibold text-txt-secondary hover:border-primary hover:text-primary transition-all shadow-sm cursor-pointer"
            >
              <Sparkles className="h-3 w-3 text-primary animate-pulse" />
              Nicho: {currentNiche.name}
              <ChevronDown className="h-3 w-3 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>

            {nicheDropdownOpen && (
              <div className="absolute right-0 mt-3 w-64 origin-top-right rounded-xl border border-border/60 bg-brand-card/95 backdrop-blur-md p-2 shadow-xl ring-1 ring-black/5 z-50 animate-fade-in-up">
                <div className="px-3 py-1.5 border-b border-border/30 text-[9px] font-bold text-txt-muted uppercase tracking-wider">
                  Mudar Nicho de Demonstração
                </div>
                <div className="space-y-1 mt-1.5">
                  {Object.values(NICHES).map((n) => {
                    const getIcon = (id: string) => {
                      if (id === 'tecnologia') return '💻';
                      if (id === 'imobiliaria') return '🏡';
                      return '✨';
                    };
                    const getDesc = (id: string) => {
                      if (id === 'tecnologia') return 'SaaS, Software & Automações';
                      if (id === 'imobiliaria') return 'Apartamentos & Mansões de Luxo';
                      return 'Protocolos Faciais & Corporais';
                    };
                    return (
                      <button
                        key={n.id}
                        onClick={() => {
                          setNiche(n.id);
                          setNicheDropdownOpen(false);
                        }}
                        className={`flex items-center gap-3 w-full rounded-lg px-3 py-2 text-left hover:bg-primary/10 hover:text-primary transition-all cursor-pointer ${
                          currentNiche.id === n.id ? 'bg-primary/5 font-bold text-primary border border-primary/20' : 'text-txt-secondary border border-transparent'
                        }`}
                      >
                        <span className="text-base">{getIcon(n.id)}</span>
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold leading-none">{n.name}</span>
                          <span className="text-[9px] text-txt-muted font-normal mt-0.5">{getDesc(n.id)}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* THEME TOGGLE BUTTON */}
          <button
            onClick={toggleDarkMode}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border/80 bg-brand-card text-txt-primary hover:border-primary hover:text-primary hover:scale-105 transition-all shadow-sm cursor-pointer"
            aria-label="Alternar Tema"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* CTA PRIMARY */}
          <a
            href="#contato"
            className="relative overflow-hidden rounded-xl bg-txt-primary px-5 py-2.5 text-xs font-bold tracking-wider text-brand-bg uppercase hover:bg-primary hover:text-white transition-all shadow-md hover:shadow-primary/20 active:scale-95 group"
          >
            <span className="relative z-10">Iniciar Projeto</span>
            <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-white/20 -skew-x-12 group-hover:animate-shine"></div>
          </a>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleDarkMode}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-brand-card text-txt-primary"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-brand-card text-txt-primary"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU PANEL */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/60 bg-brand-bg/95 backdrop-blur-md px-6 py-6 flex flex-col gap-4 shadow-inner animate-fade-in-up">
          <a
            href="#diferenciais"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-txt-secondary py-2 border-b border-border/30"
          >
            Diferenciais
          </a>
          <a
            href="#catalogo"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-txt-secondary py-2 border-b border-border/30"
          >
            Catálogo
          </a>
          <a
            href="#depoimentos"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-txt-secondary py-2 border-b border-border/30"
          >
            Depoimentos
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-medium text-txt-secondary py-2 border-b border-border/30"
          >
            Perguntas
          </a>
          
          {/* MOBILE NICHE SELECTOR */}
          <div className="flex flex-col gap-2 mt-2">
            <span className="text-[9px] font-bold text-txt-muted uppercase tracking-wider">Alterar Nicho Mostruário</span>
            <div className="grid grid-cols-3 gap-2">
              {Object.values(NICHES).map((n) => (
                <button
                  key={n.id}
                  onClick={() => {
                    setNiche(n.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-lg border py-2 text-[10px] font-semibold text-center transition-all ${
                    currentNiche.id === n.id
                      ? 'border-primary bg-primary/10 text-primary font-bold'
                      : 'border-border bg-brand-card text-txt-secondary'
                  }`}
                >
                  {n.name.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>
          
          <a
            href="#contato"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 text-center rounded-xl bg-txt-primary py-3 text-xs font-bold tracking-wider text-brand-bg uppercase hover:bg-primary hover:text-white transition-all shadow-md"
          >
            Iniciar Projeto
          </a>
        </div>
      )}
    </nav>
  );
};
