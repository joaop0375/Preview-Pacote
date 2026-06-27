export interface Product {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  description: string;
  category: string;
  badge?: string;
  rating?: number;
  imageSymbol: string; // Used to display premium icons instead of broken images
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatarText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface NicheConfig {
  id: string;
  name: string;
  logo: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroCTA: string;
  statLabel1: string;
  statVal1: string;
  statLabel2: string;
  statVal2: string;
  statLabel3: string;
  statVal3: string;
  primaryRGB: string;      /* Space separated RGB values for dynamic config */
  primaryHoverRGB: string;
  products: Product[];
  categories: string[];
  catalogTitle?: string;
  catalogSubtitle?: string;
}

// -------------------------------------------------------------
// BANCO DE DADOS DE NICHOS PARA TEMPLATE WHITE-LABEL
// -------------------------------------------------------------
export const NICHES: Record<string, NicheConfig> = {
  tecnologia: {
    id: "tecnologia",
    name: "SaaS / Tech",
    logo: "OrionTech",
    heroTitle: "Sistemas Inteligentes que Impulsionam sua Operação.",
    heroSubtitle: "Acelere a eficiência com automação comercial premium.",
    heroDescription: "Desenvolvemos arquiteturas de sistemas integrados, CRMs dedicados e fluxos de automação de alto nível para marcas inovadoras de tecnologia.",
    heroCTA: "Explorar Sistemas",
    statLabel1: "Eficiência Operacional",
    statVal1: "94%",
    statLabel2: "Uptime do Core",
    statVal2: "99.99%",
    statLabel3: "Crescimento Médio",
    statVal3: "3.5x",
    primaryRGB: "99 102 241", // Indigo
    primaryHoverRGB: "79 70 229",
    categories: ["Todos", "Sistemas", "Automações", "Design"],
    products: [
      {
        id: "tech-1",
        name: "Orion CRM Enterprise",
        price: "R$ 189,00",
        originalPrice: "R$ 249,00",
        description: "Funil de vendas avançado, relatórios automatizados de performance e integração direta nativa via webhook API.",
        category: "Sistemas",
        badge: "Mais Vendido",
        rating: 5,
        imageSymbol: "📊"
      },
      {
        id: "tech-2",
        name: "Automação WhatsApp Direct",
        price: "R$ 99,00",
        description: "Disparador dinâmico de conversas qualificadas com roteamento inteligente e templates automatizados.",
        category: "Automações",
        badge: "Novo",
        rating: 5,
        imageSymbol: "💬"
      },
      {
        id: "tech-3",
        name: "Template LP Replicável React",
        price: "R$ 1.800,00",
        originalPrice: "R$ 2.400,00",
        description: "Código fonte completo de landing page responsiva estruturada em React, TypeScript e Tailwind CSS.",
        category: "Design",
        badge: "Destaque",
        rating: 5,
        imageSymbol: "💻"
      },
      {
        id: "tech-4",
        name: "Integração API Hub",
        price: "R$ 450,00",
        description: "Módulo de sincronização em segundo plano para conectar qualquer front-end a ERPs e CRMs de mercado.",
        category: "Sistemas",
        rating: 4,
        imageSymbol: "🔗"
      }
    ]
  },
  imobiliaria: {
    id: "imobiliaria",
    name: "Imóveis de Luxo",
    logo: "OrionRealEstate",
    heroTitle: "Patrimônio e Exclusividade em Cada Detalhe.",
    heroSubtitle: "A curadoria dos melhores endereços de alto padrão.",
    heroDescription: "Acesse nosso catálogo exclusivo de residências suspensas, coberturas e mansões projetadas pelos principais nomes da arquitetura.",
    heroCTA: "Explorar Portfólio",
    statLabel1: "Endereços Exclusivos",
    statVal1: "150+",
    statLabel2: "Investimento Sob Gestão",
    statVal2: "R$ 1.2B+",
    statLabel3: "Garantia Jurídica",
    statVal3: "100%",
    primaryRGB: "140 115 85", // Bronze Gold
    primaryHoverRGB: "110 89 65",
    categories: ["Todos", "Coberturas", "Mansões", "Apartamentos"],
    products: [
      {
        id: "imob-1",
        name: "Apartamento Vista Parque Jardins",
        price: "R$ 1.890.000,00",
        originalPrice: "R$ 2.100.000,00",
        description: "3 suítes amplas, varanda gourmet integrada, acabamento em mármore travertino e 3 vagas livres.",
        category: "Apartamentos",
        badge: "Exclusivo",
        rating: 5,
        imageSymbol: "🏢"
      },
      {
        id: "imob-2",
        name: "Cobertura Duplex Leblon",
        price: "R$ 4.200.000,00",
        description: "Vista definitiva para o mar, piscina privativa com deck de ipê, 4 suítes e automação de iluminação.",
        category: "Coberturas",
        badge: "Oportunidade",
        rating: 5,
        imageSymbol: "🌅"
      },
      {
        id: "imob-3",
        name: "Mansão Suspensa Alphaville",
        price: "R$ 3.100.000,00",
        originalPrice: "R$ 3.400.000,00",
        description: "Projeto minimalista integrado à natureza, 5 suítes, adega climatizada para 200 garrafas e spa privativo.",
        category: "Mansões",
        badge: "Novo",
        rating: 5,
        imageSymbol: "🏡"
      },
      {
        id: "imob-4",
        name: "Apartamento Executive Itaim",
        price: "R$ 1.250.000,00",
        description: "2 suítes, totalmente mobiliado e decorado por arquiteto renomado. Ideal para investidores de locação.",
        category: "Apartamentos",
        rating: 4,
        imageSymbol: "🏨"
      }
    ]
  },
  estetica: {
    id: "estetica",
    name: "Clínica de Estética",
    logo: "OrionBella",
    heroTitle: "Sua Essência e Beleza em Harmonia.",
    heroSubtitle: "Protocolos dermatológicos de alta precisão.",
    heroDescription: "Oferecemos os tratamentos estéticos mais avançados do mercado internacional conduzidos por especialistas com certificação médica.",
    heroCTA: "Ver Tratamentos",
    statLabel1: "Clientes Satisfeitas",
    statVal1: "12k+",
    statLabel2: "Procedimentos Seguros",
    statLabel3: "Equipe Médica CRM",
    statVal3: "100%",
    statVal2: "100%",
    primaryRGB: "219 39 119", // Pink
    primaryHoverRGB: "190 24 93",
    categories: ["Todos", "Facial", "Corporal", "Laser"],
    products: [
      {
        id: "est-1",
        name: "Harmonização Facial Natural",
        price: "R$ 1.600,00",
        originalPrice: "R$ 2.200,00",
        description: "Preenchimento de malar, mento e mandíbula com ácido hialurônico para um contorno jovem e natural.",
        category: "Facial",
        badge: "Mais Procurado",
        rating: 5,
        imageSymbol: "✨"
      },
      {
        id: "est-2",
        name: "Depilação a Laser Soprano Titanium",
        price: "R$ 190,00",
        description: "Sessão individual para áreas completas. Tecnologia indolor aplicável em todos os fototipos.",
        category: "Laser",
        badge: "Promoção",
        rating: 5,
        imageSymbol: "⚡"
      },
      {
        id: "est-3",
        name: "Protocolo Lipo Sem Cortes",
        price: "R$ 890,00",
        originalPrice: "R$ 1.200,00",
        description: "Associação de criolipólise e ultrassom focado para redução de gordura localizada persistente.",
        category: "Corporal",
        badge: "Novo",
        rating: 5,
        imageSymbol: "💧"
      },
      {
        id: "est-4",
        name: "Peeling de Diamante + Hidratação",
        price: "R$ 250,00",
        description: "Microdermoabrasão suave com aplicação de máscara calmante de ácido hialurônico e colágeno.",
        category: "Facial",
        rating: 4,
        imageSymbol: "🌸"
      }
    ]
  }
};

// -------------------------------------------------------------
// DEPOIMENTOS (Prova Social)
// -------------------------------------------------------------
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Ana Vasconcellos",
    role: "Diretora de Marketing",
    company: "Studio V",
    content: "O catálogo digital revolucionou nosso atendimento. O lead clica no produto de interesse e já chega no WhatsApp com todas as especificações prontas, facilitando 90% o fechamento do nosso vendedor.",
    rating: 5,
    avatarText: "AV"
  },
  {
    id: "test-2",
    name: "Guilherme Siqueira",
    role: "Founder",
    company: "TechPulse",
    content: "Como desenvolvedor, fiquei impressionado com a estrutura do código. A modularização em React e Tailwind CSS facilita muito a clonagem do projeto para novos clientes com identidades visuais diferentes.",
    rating: 5,
    avatarText: "GS"
  },
  {
    id: "test-3",
    name: "Juliana Andrade",
    role: "Gerente Operacional",
    company: "Jardin Residencial",
    content: "Usamos para apresentar nossos imóveis de luxo nas reuniões de captação. O design sofisticado passa muita credibilidade e a alternância instantânea de tema (claro/escuro) sempre impressiona os clientes.",
    rating: 5,
    avatarText: "JA"
  }
];

// -------------------------------------------------------------
// PERGUNTAS FREQUENTES (FAQ)
// -------------------------------------------------------------
export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Como funciona a integração com o CRM e WhatsApp?",
    answer: "O formulário dispara uma requisição POST HTTPS invisível em segundo plano para a URL de webhook configurada (ex: n8n, HubSpot, Make). Após o envio (com timeout de segurança de 1.5s), o usuário é imediatamente redirecionado ao WhatsApp com a mensagem pré-formatada contendo os dados e o produto selecionado."
  },
  {
    id: "faq-2",
    question: "É fácil alterar as cores e fontes para o nicho de outro cliente?",
    answer: "Extremamente simples. As cores e a tipografia estão atreladas a variáveis globais CSS localizadas no arquivo `src/index.css` e mapeadas no `tailwind.config.js`. Para mudar o branding inteiro do site, basta alterar os valores RGB dessas variáveis no CSS."
  },
  {
    id: "faq-3",
    question: "O código é otimizado para celulares (Mobile-First)?",
    answer: "Sim. Todo o design visual, espaçamentos, áreas de toque dos botões e a rolagem horizontal/vertical do catálogo foram desenvolvidos sob a filosofia Mobile-First, garantindo uma navegação impecável e sem engasgos em smartphones."
  },
  {
    id: "faq-4",
    question: "Posso utilizar este template para venda comercial ilimitada?",
    answer: "Sim, o projeto é estruturado de forma White-Label. Isso significa que você pode utilizá-lo como base para construir e vender sites catálogo ou LPs exclusivas para quantos clientes desejar, alterando apenas os dados de produtos e de identidade visual."
  }
];
