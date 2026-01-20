import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import Axios_Test1 from './Axios_Test1.jsx'
import Axios_Test2 from './Axios_Test2.jsx'

createRoot(document.getElementById('root')).render(
    // <App />
    // <Axios_Test1 />/
    <Axios_Test2 />
)
