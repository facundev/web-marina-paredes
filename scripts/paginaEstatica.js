import { createServer } from 'vite'

// El mismo HTML de React sirve para leer la página sin JS y para hidratarla.
export function paginaEstatica() {
  return {
    name: 'pagina-estatica',
    transformIndexHtml: {
      // Vite todavía puede procesar los src y srcset del HTML resultante.
      order: 'pre',
      async handler(html, { server }) {
        const vite = server ?? await createServer({
          configFile: false,
          server: { middlewareMode: true, hmr: false, watch: null },
          optimizeDeps: { noDiscovery: true },
        })

        try {
          const { render } = await vite.ssrLoadModule('/src/render.jsx')
          return html.replace('<!--pagina-->', render)
        } finally {
          if (!server) await vite.close()
        }
      },
    },
  }
}
