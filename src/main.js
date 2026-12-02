import './styles.css';
import { renderApp } from './app.js';
import { loadVersion } from './version.js';

const root = document.querySelector('#app');

if (root) {
  const app = renderApp(root);
  loadVersion(root).then(() => {
    // La versión se actualiza en el pie cuando el contenedor expone version.json.
    app.root.dataset.ready = 'true';
  });
}
