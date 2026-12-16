import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';

createRoot(document.getElementById('root')).render(
  <StrictMode>


   <BrowserRouter>
   <GoogleOAuthProvider clientId='279430961910-jetf80eun1s5gfm1q4kanqgbckg3hiq1.apps.googleusercontent.com'> <App /></GoogleOAuthProvider>
    </BrowserRouter>
  
  </StrictMode>,
)
