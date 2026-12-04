import { defineConfig, type HtmlTagDescriptor, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Política de segurança de conteúdo do site estático.
 * - Scripts apenas do próprio domínio (sem inline, sem eval).
 * - Mapa: tiles/glyphs do OpenFreeMap e worker do MapLibre via blob:.
 * - 'unsafe-inline' em estilos é exigido pelas animações (Motion) e pelo MapLibre.
 * Aplicada só no build: o servidor de desenvolvimento injeta scripts inline.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self' https://tiles.openfreemap.org",
  "worker-src 'self' blob:",
  "child-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

function hardenedHtml(): Plugin {
  let base = "/";
  return {
    name: "visite-reboucas:hardened-html",
    apply: "build",
    configResolved(config) { base = config.base; },
    transformIndexHtml: {
      order: "post",
      handler(_html, ctx) {
        const tags: HtmlTagDescriptor[] = [
          {
            tag: "meta",
            attrs: { "http-equiv": "Content-Security-Policy", content: csp },
            injectTo: "head-prepend",
          },
        ];
        // Pré-carrega a Fraunces (latin) usada no título do hero.
        const font = Object.keys(ctx.bundle ?? {}).find((file) =>
          /fraunces-latin-full-normal.*\.woff2$/.test(file),
        );
        if (font)
          tags.push({
            tag: "link",
            attrs: {
              rel: "preload",
              as: "font",
              type: "font/woff2",
              href: `${base}${font}`,
              crossorigin: "",
            },
            injectTo: "head",
          });
        return tags;
      },
    },
  };
}

/** Public assets are referenced by absolute paths throughout the existing site.
 * Rebase those literals only for subdirectory builds (e.g. GitHub Pages).
 */
function publicAssetBase(): Plugin {
  let base = "/";
  return {
    name: "visite-reboucas:public-asset-base",
    apply: "build",
    configResolved(config) { base = config.base; },
    renderChunk(code) {
      if (base === "/") return null;
      return { code: code.replace(/(["'`\s,(])\/(images|videos|vendor|guia|presentation|sale)\//g, `$1${base}$2/`), map: null };
    },
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const url = process.env.DEPLOY_SITE_URL;
        return url ? html.replaceAll("https://visite-reboucas-mvp.mateusottobr.chatgpt.site/", url.replace(/\/?$/, "/")) : html;
      },
    },
  };
}

export default defineConfig({
  base: process.env.DEPLOY_BASE_PATH || "/",
  plugins: [react(), tailwindcss(), hardenedHtml(), publicAssetBase()],
  build: {
    sourcemap: false,
    // Mantém o MapLibre fora do bundle inicial (carregado sob demanda).
    chunkSizeWarningLimit: 1200,
  },
});
