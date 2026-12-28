import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { readdirSync } from 'node:fs'

/**
 * Aviso para quando o JavaScript nem chega a rodar (arquivo que não baixou, navegador antigo demais).
 * Fica dentro do HTML e em sintaxe antiga, para funcionar em qualquer aparelho. O React apaga o aviso ao montar.
 */
const aviso = `(function () {
  function avisar() {
    var r = document.getElementById('root')
    if (!r || r.firstChild) return
    r.innerHTML = '<div style="min-height:100vh;box-sizing:border-box;padding:30vh 24px 0;background:#2abdef;color:#012a57;font:18px/1.5 -apple-system,sans-serif;text-align:center"><h1 style="margin:0 0 12px;font-size:28px">A página não abriu</h1><p style="margin:0 0 20px">Confira a internet e tente de novo. Se continuar assim, atualize o sistema do aparelho.</p><a href="' + location.pathname + '" style="display:inline-block;padding:12px;color:inherit;font-weight:700">Recarregar</a> <a href="https://www.termas.com.br/" style="display:inline-block;padding:12px;color:inherit;font-weight:700">Ir ao site oficial do parque</a></div>'
  }
  window.addEventListener('error', function () { setTimeout(avisar, 300) }, true)
  setTimeout(avisar, 15000)
})()`

const avisoDeFalha: Plugin = {
  name: 'aviso-de-falha',
  transformIndexHtml: () => [
    { tag: 'script', children: aviso, injectTo: 'head-prepend' },
    { tag: 'noscript', children: 'Ative o JavaScript para ver esta página, ou visite www.termas.com.br.', injectTo: 'body' },
  ],
}

export default defineConfig({
  plugins: [react(), avisoDeFalha],
  build: {
    // iPhones e Macs desde 2020; o que não é sintaxe está em src/compat.ts
    target: ['es2020', 'safari14', 'ios14'],
    // a pasta era `assets`: alguns navegadores guardaram erros 404 dela por um ano
    assetsDir: 'arquivos',
    // cada .html da raiz é uma página
    rolldownOptions: { input: readdirSync('.').filter((f) => f.endsWith('.html')) },
  },
})
