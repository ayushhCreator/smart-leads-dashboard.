import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Import theme store to initialize theme on first load
import './store/themeStore'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element not found')

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
