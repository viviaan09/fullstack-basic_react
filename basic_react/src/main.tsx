import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import BasicComponent from './BasicComponent'
import StateCounter from './components/StateCounter';

// import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/*<App /> */}
    <BasicComponent/>
    <StateCounter/>
  </StrictMode>,
)