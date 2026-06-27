import React, { useState } from 'react';
import type { NicheConfig } from '../data/mockData';
import { ProductCard } from './ProductCard';

interface CatalogProps {
  currentNiche: NicheConfig;
  onSelectProduct: (productName: string) => void;
}

export const Catalog: React.FC<CatalogProps> = ({ currentNiche, onSelectProduct }) => {
  const [activeCategory, setActiveCategory] = useState('Todos');

  // Filter products based on active category selection
  const filteredProducts = activeCategory === 'Todos'
    ? currentNiche.products
    : currentNiche.products.filter(p => p.category === activeCategory);

  return (
    <section id="catalogo" className="py-20 md:py-24 bg-brand-bg border-b border-border">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-medium tracking-tight text-txt-primary mb-4">
            {currentNiche.catalogTitle || "Portfólio de Ofertas"}
          </h2>
          <p className="text-sm font-light text-txt-secondary max-w-lg mx-auto leading-relaxed">
            {currentNiche.catalogSubtitle || "Navegue pelas soluções estruturadas e escolha a ideal para o seu ecossistema comercial."}
          </p>
        </div>

        {/* Categories Horizontal Filters (Mobile Scrollable) */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none -mx-6 px-6 md:mx-0 md:px-0">
          <div className="flex bg-brand-alt/45 p-1.5 rounded-2xl border border-border/40 gap-1.5">
            {currentNiche.categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-txt-primary text-brand-bg shadow-md scale-105'
                    : 'text-txt-secondary hover:text-primary hover:bg-brand-card/45'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-border rounded-theme bg-brand-card">
            <span className="text-4xl mb-4">📂</span>
            <h3 className="font-heading text-base font-semibold text-txt-primary mb-1">Nenhuma solução encontrada</h3>
            <p className="text-xs text-txt-muted">Tente escolher outra categoria de filtro no topo.</p>
          </div>
        )}

      </div>
    </section>
  );
};
