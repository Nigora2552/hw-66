import {createRoot} from 'react-dom/client'
import App from './App.tsx'
import {ToastContainer} from "react-toastify";
import {BrowserRouter} from "react-router-dom"

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <ToastContainer/>
        <App/>
    </BrowserRouter>
)
