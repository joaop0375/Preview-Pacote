# Modelo Pacote LP Orion

Este projeto é um **Template White-Label de Landing Page e Catálogo Dinâmico**, projetado para ser facilmente adaptado para diferentes nichos e clientes. O template suporta alternância dinâmica de temas (cores, imagens, textos) e possui um catálogo de produtos integrado a um formulário de captação de leads.

## 🛠️ Tecnologias Utilizadas

- **Framework:** React 19 com TypeScript
- **Build Tool:** Vite
- **Estilização:** Tailwind CSS (v4) + CSS Vanilla (Variáveis CSS dinâmicas)
- **Ícones:** Lucide React
- **Integração de Backend:** Supabase (para captação de leads/CRM)

## 🏗️ Arquitetura do Projeto

O projeto é estruturado de forma modular e escalável.

```text
src/
├── assets/         # Imagens estáticas e recursos visuais
├── components/     # Componentes React reutilizáveis (Navbar, Hero, Catalog, etc.)
├── data/           # Dados mockados e configurações de nicho (mockData.ts)
├── lib/            # Configurações de bibliotecas externas (supabase.ts)
├── services/       # Lógica de integração e chamadas à API (leadsService.ts)
├── App.css         # Estilos específicos do App (se houver)
├── index.css       # Estilos globais e variáveis CSS (Tailwind)
├── App.tsx         # Componente raiz e gerenciamento de estado global
└── main.tsx        # Ponto de entrada da aplicação
```

### Gerenciamento de Estado (`App.tsx`)

O `App.tsx` atua como o controlador principal da aplicação, gerenciando:
1. **Modo Escuro (`darkMode`):** Alterna a classe `dark` no elemento raiz (`documentElement`) e salva a preferência no `localStorage`.
2. **Nicho Atual (`currentNiche`):** Carrega as configurações de conteúdo, cores e produtos do nicho selecionado a partir de `mockData.ts`.
3. **Produto Selecionado (`selectedProduct`):** Mantém o estado do produto que o usuário clicou no catálogo (`Catalog`) para pré-selecioná-lo no formulário de contato (`ContactForm`).

A cor primária do tema é injetada dinamicamente via variáveis CSS (`--primary`, `--primary-hover`) dependendo do nicho e do modo (claro/escuro).

## 🎨 Como Modificar e Adaptar para Novos Clientes

Como este é um projeto White-Label, adaptá-lo para um novo cliente requer apenas algumas edições de configuração, sem precisar reescrever a lógica.

### 1. Alterar o Conteúdo e Produtos

Todo o conteúdo estático (textos hero, estatísticas, categorias, produtos e nichos) está centralizado em `src/data/mockData.ts`.
Para criar um novo nicho ou modificar um existente, edite o objeto `NICHES`.

A interface principal de configuração é:
```typescript
export interface NicheConfig {
  id: string;
  name: string;
  logo: string;
  // ... Textos do Hero
  primaryRGB: string;      // Cor principal no formato RGB separado por espaço (ex: "99 102 241")
  primaryHoverRGB: string;
  products: Product[];
  categories: string[];
}
```

### 2. Estilização Global

As variáveis base do tema (fontes, cores de fundo, texto) estão definidas em `src/index.css`.
As classes do Tailwind (ex: `bg-brand-bg`, `text-txt-primary`) consomem essas variáveis, permitindo suporte unificado ao modo escuro e claro.

## 🔗 Integração com Banco de Dados / CRM (Supabase)

O template vem com integração nativa para captação de leads.

**Local:** `src/services/leadsService.ts`

Quando um usuário preenche o `ContactForm`, os dados são enviados para uma tabela `leads` no Supabase (se configurado). O sistema lida graciosamente caso o Supabase não esteja configurado, exibindo apenas um aviso no console.

**Configuração necessária (`.env`):**
Crie um arquivo `.env` na raiz do projeto com:
```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_anon_key_do_supabase
VITE_COMPANY_ID=id_da_empresa
VITE_USER_ID=id_do_usuario
```

**Comportamento do Formulário:**
Além de tentar salvar no banco de dados, o formulário redireciona o usuário para o WhatsApp com uma mensagem pré-formatada contendo os dados do formulário e o produto escolhido (ou executa uma chamada de Webhook, se configurada).

## 🚀 Como Executar o Projeto

Instale as dependências:
```bash
npm install
```

Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

Faça o build para produção:
```bash
npm run build
```

## 📝 Resumo Rápido para Refatorações Futuras

- **Adicionar uma nova seção:** Crie o componente em `src/components/`, importe e adicione no fluxo do `App.tsx`.
- **Mudar os dados da vitrine:** Vá direto para `src/data/mockData.ts`.
- **Alterar o fluxo de envio de formulário:** Modifique o arquivo `src/components/ContactForm.tsx` (para lógica de UI) e `src/services/leadsService.ts` (para lógica de banco de dados/API).
- **Alterar a lógica de cores:** As cores RGB dinâmicas são injetadas via `useEffect` no `App.tsx` e mapeadas no `index.css`.
