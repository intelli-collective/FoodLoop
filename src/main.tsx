import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './ui/base.css'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
