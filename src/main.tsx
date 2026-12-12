import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/passion-one/latin-700.css'
import '@fontsource/fraunces/latin-900-italic.css'
import '@fontsource-variable/gabarito/index.css'
import './index.css'
import './mostra.css'
import App from './App'

const raiz = document.getElementById('root')!
if (raiz.firstElementChild) hydrateRoot(raiz, <App />)
else createRoot(raiz).render(<App />)
import './oficina.css'

import './edicao.css'

import './canal.css'
import './cinema.css'
