import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { type Product } from '../data/mockData';

interface ProductCardProps {
  product: Product;
  onSelect: (productName: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  // Helper to render premium vector SVGs instead of raw cheap emojis
  const renderProductVector = (id: string) => {
    switch (id) {
      // === SaaS / Tech ===
      case 'tech-1': // Orion CRM Enterprise
        return (
          <svg className="w-20 h-20 text-primary" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="15" y="15" width="70" height="70" rx="8" strokeWidth="2" />
            <path d="M25 70 L38 52 L55 60 L75 35" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <circle cx="75" cy="35" r="3" fill="currentColor" />
            <line x1="25" y1="45" x2="45" y2="45" strokeDasharray="3,3" />
            <line x1="55" y1="35" x2="70" y2="35" strokeDasharray="3,3" />
          </svg>
        );
      case 'tech-2': // Automação WhatsApp Direct
        return (
          <svg className="w-20 h-20 text-primary" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M25 65 C25 45 40 30 60 30 C75 30 85 40 85 55 C85 70 70 80 55 80 L25 80 Z" strokeWidth="2" />
            <circle cx="48" cy="55" r="2.5" fill="currentColor" />
            <circle cx="60" cy="55" r="2.5" fill="currentColor" />
            <circle cx="72" cy="55" r="2.5" fill="currentColor" />
            <path d="M15 45 Q20 30 35 25" strokeLinecap="round" strokeWidth="1.5" />
            <circle cx="15" cy="45" r="2" fill="currentColor" />
          </svg>
        );
      case 'tech-3': // Template LP Replicável React
        return (
          <svg className="w-20 h-20 text-primary" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="15" y="20" width="70" height="60" rx="6" strokeWidth="2" />
            <line x1="15" y1="35" x2="85" y2="35" strokeWidth="1.5" />
            <circle cx="25" cy="27" r="2" fill="currentColor" />
            <circle cx="33" cy="27" r="2" fill="currentColor" />
            <circle cx="41" cy="27" r="2" fill="currentColor" />
            <path d="M35 50 L27 57 L35 64 M65 50 L73 57 L65 64" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        );
      case 'tech-4': // Integração API Hub
        return (
          <svg className="w-20 h-20 text-primary" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="25" y="25" width="20" height="20" rx="4" strokeWidth="2" />
            <rect x="55" y="55" width="20" height="20" rx="4" strokeWidth="2" />
            <path d="M45 35 Q50 35 55 45 T65 55" strokeWidth="2" strokeLinecap="round" />
            <path d="M35 45 Q35 50 45 55 T55 65" strokeWidth="2" strokeLinecap="round" />
            <circle cx="50" cy="50" r="3" fill="currentColor" className="animate-pulse" />
          </svg>
        );

      // === Imobiliária ===
      case 'imob-1': // Apartamento Vista Parque Jardins
        return (
          <svg className="w-20 h-20 text-primary" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M20 90 L20 15 Q20 10 25 10 L75 10 Q80 10 80 15 L80 90 Z" strokeWidth="2" />
            <line x1="30" y1="25" x2="70" y2="25" />
            <line x1="30" y1="40" x2="70" y2="40" />
            <line x1="30" y1="55" x2="70" y2="55" />
            <line x1="30" y1="70" x2="70" y2="70" />
            <path d="M5 90 L95 90" strokeWidth="2" />
          </svg>
        );
      case 'imob-2': // Cobertura Duplex Leblon
        return (
          <svg className="w-20 h-20 text-primary" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M15 90 L15 50 L55 50 L55 35 L85 35 L85 90 Z" strokeWidth="2" />
            <circle cx="35" cy="25" r="8" strokeWidth="1.5" />
            <path d="M15 70 L85 70" strokeWidth="1.5" />
            <path d="M15 80 H85" strokeWidth="1.5" />
          </svg>
        );
      case 'imob-3': // Mansão Suspensa Alphaville
        return (
          <svg className="w-20 h-20 text-primary" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M15 75 L30 45 L50 45 L65 75 Z" strokeWidth="2" />
            <rect x="25" y="75" width="50" height="15" strokeWidth="2" />
            <rect x="35" y="55" width="10" height="20" strokeWidth="1.5" />
            <circle cx="57" cy="55" r="4" strokeWidth="1.5" />
          </svg>
        );
      case 'imob-4': // Apartamento Executive Itaim
        return (
          <svg className="w-20 h-20 text-primary" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="25" y="15" width="50" height="75" rx="4" strokeWidth="2" />
            <rect x="35" y="27" width="10" height="10" rx="1" strokeWidth="1.5" />
            <rect x="55" y="27" width="10" height="10" rx="1" strokeWidth="1.5" />
            <rect x="35" y="47" width="10" height="10" rx="1" strokeWidth="1.5" />
            <rect x="55" y="47" width="10" height="10" rx="1" strokeWidth="1.5" />
            <rect x="35" y="67" width="30" height="23" rx="1" strokeWidth="1.5" />
          </svg>
        );

      // === Estética ===
      case 'est-1': // Harmonização Facial Natural
        return (
          <svg className="w-20 h-20 text-primary" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M30 40 Q50 30 70 40 C75 50 72 60 65 70 Q55 80 50 85" strokeWidth="2" />
            <path d="M45 45 C43 55 45 65 48 70" strokeWidth="1.5" strokeDasharray="3,3" />
            <path d="M80 20 L83 25 L88 26 L83 29 L80 34 L77 29 L72 26 L77 25 Z" fill="currentColor" className="animate-pulse" />
          </svg>
        );
      case 'est-2': // Depilação a Laser Soprano Titanium
        return (
          <svg className="w-20 h-20 text-primary" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M55 10 L30 50 H50 L45 90 L70 50 H50 Z" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="50" cy="50" r="15" strokeWidth="1.5" strokeDasharray="3,3" />
          </svg>
        );
      case 'est-3': // Protocolo Lipo Sem Cortes
        return (
          <svg className="w-20 h-20 text-primary" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M50 15 C50 15 70 40 70 55 C70 66 61 75 50 75 C39 75 30 66 30 55 C30 40 50 15 50 15 Z" strokeWidth="2" />
            <path d="M20 85 C40 80 60 80 80 85" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'est-4': // Peeling de Diamante + Hidratação
        return (
          <svg className="w-20 h-20 text-primary" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M50 15 L75 35 L50 85 L25 35 Z" strokeWidth="2" />
            <line x1="25" y1="35" x2="75" y2="35" />
            <line x1="50" y1="15" x2="50" y2="85" />
            <path d="M38 35 L50 85 L62 35" strokeWidth="1.5" />
          </svg>
        );

      default:
        return <span className="text-6xl">{product.imageSymbol}</span>;
    }
  };

  return (
    <div className="glass-card group relative flex flex-col w-full rounded-2xl border border-border/50 bg-brand-card overflow-hidden transition-all duration-400 hover:-translate-y-1.5 hover:border-primary hover:shadow-lg">
      
      {/* Dynamic Top accent line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></div>

      {/* Image container: responsive proportions */}
      <div className="relative w-full aspect-square sm:aspect-[4/3] md:aspect-square overflow-hidden bg-brand-alt/40 border-b border-border/40 flex items-center justify-center select-none">
        
        {/* Dynamic Badge */}
        {product.badge && (
          <span className="absolute top-4 right-4 z-10 rounded-xl border border-primary/20 bg-brand-card/90 backdrop-blur-md px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-primary shadow-sm">
            {product.badge}
          </span>
        )}

        {/* Dynamic Vector Artwork */}
        <div className="transform group-hover:scale-108 transition-transform duration-500 relative z-10 flex items-center justify-center w-full h-full">
          {renderProductVector(product.id)}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 md:p-6">
        
        {/* Rating if present */}
        {product.rating && (
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < (product.rating || 0) ? 'fill-primary text-primary' : 'text-border'
                }`}
              />
            ))}
          </div>
        )}

        {/* Product Title */}
        <h3 className="font-heading text-base font-bold text-txt-primary tracking-tight mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Product Description */}
        <p className="text-xs text-txt-secondary leading-relaxed font-light mb-6 flex-1 line-clamp-3">
          {product.description}
        </p>

        {/* Price & CTA Section */}
        <div className="flex items-center justify-between border-t border-border/40 pt-4 mt-auto">
          <div className="flex flex-col">
            {/* Discount Anchor */}
            {product.originalPrice && (
              <span className="text-[10px] text-txt-muted line-through">
                {product.originalPrice}
              </span>
            )}
            <span className="font-heading text-sm font-extrabold text-txt-primary">
              {product.price}
            </span>
          </div>

          <button
            onClick={() => onSelect(product.name)}
            className="relative overflow-hidden flex items-center justify-center h-10 px-4 rounded-xl bg-txt-primary text-brand-bg text-xs font-bold uppercase tracking-wider gap-2 hover:bg-primary hover:text-white transition-all active:scale-95 shadow-sm group/btn cursor-pointer"
            title="Selecionar Solução"
          >
            <span className="relative z-10 flex items-center gap-2">
              <ShoppingCart className="h-3.5 w-3.5" />
              <span>Selecionar</span>
            </span>
            <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-white/20 -skew-x-12 group-hover/btn:animate-shine"></div>
          </button>
        </div>

      </div>
    </div>
  );
};
