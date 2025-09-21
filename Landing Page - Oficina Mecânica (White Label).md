# Landing Page - Oficina Mecânica (White Label)

Uma landing page moderna e responsiva para oficinas mecânicas, desenvolvida com React, Tailwind CSS e shadcn/ui.

## 🚀 Características

- **Design Responsivo**: Funciona perfeitamente em desktop e mobile
- **White Label**: Conteúdo genérico que pode ser personalizado para qualquer oficina
- **Seções Completas**:
  - Hero com imagem da oficina e card de avaliações (4.9/5 estrelas)
  - Serviços especializados (injeção eletrônica, motor, elétrica, suspensão, freios)
  - Tipos de veículos atendidos (carros, caminhonetes, SUVs, utilitários)
  - Avaliações de clientes
  - Formulário de contato
  - Footer completo

## 🛠️ Tecnologias Utilizadas

- **React 19** - Framework JavaScript
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS utilitário
- **shadcn/ui** - Componentes UI modernos
- **Lucide React** - Ícones
- **Framer Motion** - Animações

## 📦 Instalação

1. Clone ou baixe os arquivos do projeto
2. Instale as dependências:

```bash
pnpm install
# ou
npm install
# ou
yarn install
```

3. Inicie o servidor de desenvolvimento:

```bash
pnpm run dev
# ou
npm run dev
# ou
yarn dev
```

4. Acesse `http://localhost:5173` no seu navegador

## 🏗️ Build para Produção

Para gerar os arquivos otimizados para produção:

```bash
pnpm run build
# ou
npm run build
# ou
yarn build
```

Os arquivos serão gerados na pasta `dist/`.

## 🚀 Deploy na Vercel

1. Faça upload dos arquivos para um repositório Git (GitHub, GitLab, etc.)
2. Conecte o repositório na Vercel
3. Configure o build command como `pnpm run build` (ou npm/yarn)
4. Configure o output directory como `dist`
5. Faça o deploy

## 📁 Estrutura do Projeto

```
oficina-landing/
├── public/
├── src/
│   ├── assets/
│   │   └── oficina-interior.jpg    # Imagem da oficina
│   ├── components/
│   │   └── ui/                     # Componentes shadcn/ui
│   ├── App.jsx                     # Componente principal
│   ├── App.css                     # Estilos principais
│   ├── main.jsx                    # Ponto de entrada
│   └── index.css                   # Estilos globais (vazio)
├── components.json                 # Configuração shadcn/ui
├── eslint.config.js               # Configuração ESLint
├── index.html                     # HTML principal
├── package.json                   # Dependências e scripts
├── vite.config.js                 # Configuração Vite
└── README.md                      # Este arquivo
```

## 🎨 Personalização

### Alterando Cores
Edite as variáveis CSS no arquivo `src/App.css` para personalizar as cores da marca.

### Alterando Conteúdo
- **Nome da empresa**: Substitua "AutoReparo" no arquivo `src/App.jsx`
- **Informações de contato**: Atualize telefone, endereço e horários
- **Serviços**: Modifique a array `services` no componente
- **Avaliações**: Personalize os depoimentos na seção de reviews

### Alterando Imagens
- Substitua `src/assets/oficina-interior.jpg` pela imagem da oficina
- Atualize a importação no `src/App.jsx` se necessário

## 📱 Responsividade

A landing page é totalmente responsiva e funciona em:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (até 767px)

## 🔧 Scripts Disponíveis

- `pnpm run dev` - Inicia servidor de desenvolvimento
- `pnpm run build` - Gera build de produção
- `pnpm run preview` - Visualiza build de produção
- `pnpm run lint` - Executa linting do código

## 📄 Licença

Este projeto é white label e pode ser usado livremente para fins comerciais.

## 🆘 Suporte

Para dúvidas sobre personalização ou problemas técnicos, consulte a documentação das tecnologias utilizadas:
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Vite](https://vitejs.dev/)

