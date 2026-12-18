import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { AppProvider } from './state/store';
import PortaoAcesso from './components/acesso/Acesso';
import { TEMAS } from './components/acesso/tema';
import { obterCliente, supabaseConfigurado } from './services/supabase';
import './index.css';

const raiz = document.getElementById('root');
if (!raiz) throw new Error('Elemento #root não encontrado em index.html');

createRoot(raiz).render(
  <StrictMode>
    {supabaseConfigurado() ? (
      // Login unificado (ALCON · CCG · CPN): conta com login e senha, e-mail
      // confirmado, saída automática após 30 minutos sem uso.
      <PortaoAcesso supabase={obterCliente()} tema={TEMAS.cpn}>
        {(s) => (
          <AppProvider identidade={s.perfil} sairDoLogin={s.sair}>
            <App />
          </AppProvider>
        )}
      </PortaoAcesso>
    ) : (
      <AppProvider>
        <App />
      </AppProvider>
    )}
  </StrictMode>
);
