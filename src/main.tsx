import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import './index.css';
import { App } from './App';
import { ProductsProvider } from './store/ProductsProvider';
import { StoreProvider } from './store/StoreProvider';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <ProductsProvider>
          <App />
        </ProductsProvider>
      </StoreProvider>
    </BrowserRouter>
  </StrictMode>,
);
