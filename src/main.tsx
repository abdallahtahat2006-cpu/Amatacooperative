import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { isSuspensionEnabled } from './config/suspension'

const rootElement = document.getElementById('root')!

async function bootstrapApplication() {
  if (isSuspensionEnabled()) {
    const { SuspensionPage } = await import('./pages/SuspensionPage')
    createRoot(rootElement).render(
      <StrictMode>
        <SuspensionPage />
      </StrictMode>,
    )
    return
  }

  const { default: App } = await import('./App')
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

bootstrapApplication()
