import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./css/index.css";
import App from './jsx/App'
import { BrowserRouter } from "react-router-dom";

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>,
)
