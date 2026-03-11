import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle';
import './assets/css/style.css';
import App from './App.jsx';
import store from './tools/store/configureStore.js'; 
import { Provider } from 'react-redux';
import { CartProvider } from 'react-use-cart';
import supabase from './utils/supabase.js';

store.subscribe(() => {
  console.log("Store yeniləndi:", store.getState());
});

const fetchData = async () => {
  const { data, error } = await supabase.from('Supgor').select('*');
  if (error) {
    console.error("Fetch xətası:", error);
  } else {
    store.dispatch({ type: "GET_PRODUCTS", payload: data });
  }
};

fetchData();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <Provider store={store}>
        <App />
      </Provider>
    </CartProvider>
  </StrictMode>
);