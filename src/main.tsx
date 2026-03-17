import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { EventsProvider } from './context/EventsContext.tsx'
import App from './App.tsx'
import { ToastProvider } from './components/ui/Toast.tsx'
import './styles/globals.css'
import './styles/layout.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <EventsProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </EventsProvider>
    </BrowserRouter>
  </StrictMode>,
)
