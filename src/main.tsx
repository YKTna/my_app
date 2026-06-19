import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Provider } from 'react-redux'
import { store } from './store/store.tsx'

const root = document.getElementById('root');

if (root) {
    createRoot(root).render(
      <Provider store={store}>
        <App />
      </Provider>,
    );
} else {
  console.error("Элемент с id 'root' не найден");
}
