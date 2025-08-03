# Hotel Genesis Wine

Este é um projeto React com Vite que apresenta uma plataforma interativa para o Hotel Genesis Wine.

## Tecnologias Utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Three.js
- React Router

## Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Construir para produção
npm run build

# Visualizar build de produção localmente
npm run preview
```

## Deploy

### Deploy na Netlify

1. Crie uma conta na [Netlify](https://www.netlify.com/)
2. Conecte seu repositório GitHub, GitLab ou Bitbucket
3. Selecione o repositório deste projeto
4. Configure as opções de build:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Clique em "Deploy site"

Alternativamente, você pode usar a CLI da Netlify:

```bash
# Instalar Netlify CLI globalmente
npm install -g netlify-cli

# Login na sua conta Netlify
netlify login

# Inicializar site Netlify no diretório atual
netlify init

# Deploy do site
netlify deploy --prod
```

### Deploy na Vercel

1. Crie uma conta na [Vercel](https://vercel.com/)
2. Instale a CLI da Vercel:
   ```bash
   npm install -g vercel
   ```
3. Faça login na sua conta Vercel:
   ```bash
   vercel login
   ```
4. Deploy do projeto:
   ```bash
   vercel
   ```
5. Para fazer deploy em produção:
   ```bash
   vercel --prod
   ```

Alternativamente, você pode conectar seu repositório GitHub, GitLab ou Bitbucket diretamente na plataforma da Vercel e configurar o deploy automático.

## Estrutura do Projeto

- `src/components/` - Componentes React
- `src/assets/` - Recursos estáticos
- `src/hooks/` - Custom hooks
- `src/utils/` - Funções utilitárias
- `src/App.tsx` - Componente principal
- `src/main.tsx` - Ponto de entrada da aplicação