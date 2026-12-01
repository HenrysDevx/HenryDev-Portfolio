import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';

/**
 * Descobre o caminho base a partir do repositório em que o build roda.
 *
 * - `usuario/usuario.github.io` (site de usuário) => servido em `/`
 * - `usuario/qualquer-repo`     (site de projeto) => servido em `/qualquer-repo/`
 *
 * O GitHub Actions expõe `GITHUB_REPOSITORY` como "dono/nome", então o mesmo
 * código publica corretamente nos dois tipos de repositório, sem edição manual.
 * Fora do CI (desenvolvimento local), a base é sempre `/`.
 */
function resolveBase(): string {
  const repository = process.env.GITHUB_REPOSITORY;
  if (!repository) return '/';

  const [owner, name] = repository.split('/');
  if (!owner || !name) return '/';

  return name.toLowerCase() === `${owner.toLowerCase()}.github.io` ? '/' : `/${name}/`;
}

/** Rotas da aplicação que ganham um arquivo próprio no build. */
const ROTAS = ['about', 'projects', 'experience', 'skills', 'contact'];

/**
 * O GitHub Pages não tem reescrita de URL: ele serve arquivos.
 *
 * Para cada rota publicamos `<rota>/index.html` com o conteúdo do `index.html`.
 * Assim abrir `/HenryDev-Portfolio/about` direto responde **200**, e não o 404
 * que uma SPA costuma devolver nesse caso — o que importa para buscadores e
 * para quem compartilha o link.
 *
 * O `404.html` continua existindo como rede de segurança: qualquer caminho fora
 * dessa lista carrega a aplicação, que mostra a própria página de 404.
 */
function spaRoutes() {
  return {
    name: 'spa-rotas-estaticas',
    closeBundle() {
      const dir = 'dist';
      const index = `${dir}/index.html`;
      if (!existsSync(index)) return;

      copyFileSync(index, `${dir}/404.html`);

      for (const rota of ROTAS) {
        mkdirSync(`${dir}/${rota}`, { recursive: true });
        copyFileSync(index, `${dir}/${rota}/index.html`);
      }
    },
  };
}

export default defineConfig({
  base: resolveBase(),
  plugins: [react(), spaRoutes()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
  server: { port: 5173, host: true },
  preview: { port: 4173, host: true },
});
