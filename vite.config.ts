import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const SUSPENSION_CONFIG_FILE = path.resolve(import.meta.dirname, 'src/config/suspension.ts')

function isSuspensionActive(mode: string): boolean {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const envValue = env.VITE_SUSPENDED?.trim().toLowerCase()
  if (envValue === 'true') return true
  if (envValue === 'false') return false

  try {
    const content = fs.readFileSync(SUSPENSION_CONFIG_FILE, 'utf8')
    const match = content.match(/export const SUSPENDED:\s*boolean\s*=\s*(true|false)\s*;/)
    return match?.[1] === 'true'
  } catch {
    return false
  }
}

const OPERIX_SUSPENDED_HEAD = `
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/png" href="/operix/operix-logo.png" />
    <link rel="apple-touch-icon" href="/operix/operix-logo.png" />
    <meta name="theme-color" content="#1F3A93" />
    <meta name="robots" content="noindex, nofollow" />

    <title>Website Temporarily Suspended — Operix Web Studio</title>
    <meta name="description" content="Access to this website has been temporarily suspended by its service provider, Operix Web Studio." />

    <meta property="og:type" content="website" />
    <meta property="og:title" content="Website Temporarily Suspended — Operix Web Studio" />
    <meta property="og:description" content="Access to this website has been temporarily suspended by its service provider, Operix Web Studio." />

    <!-- Google Fonts: Plus Jakarta Sans & Inter -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
`

function operixSuspensionHtmlPlugin(mode: string): Plugin {
  return {
    name: 'operix-suspension-html',
    configureServer(server) {
      server.watcher.add(SUSPENSION_CONFIG_FILE)
      server.watcher.on('change', (file) => {
        if (path.resolve(file) === SUSPENSION_CONFIG_FILE) {
          server.ws.send({ type: 'full-reload' })
        }
      })
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        if (!isSuspensionActive(mode)) {
          return html
        }

        return html
          .replace(/<html[^>]*>/i, '<html lang="en" dir="ltr">')
          .replace(/<head>[\s\S]*?<\/head>/i, `<head>${OPERIX_SUSPENDED_HEAD}  </head>`)
          .replace(
            /<body[^>]*>/i,
            '<body class="bg-white text-[#1F3A93] font-sans antialiased selection:bg-[#1F3A93] selection:text-white">'
          )
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), operixSuspensionHtmlPlugin(mode)],
  preview: {
    allowedHosts: true,
    host: true,
  },
  server: {
    allowedHosts: true,
    host: true,
  },
}))
