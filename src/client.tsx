import { createRoot, hydrateRoot } from 'react-dom/client';
import { Site } from './site';
import { findPage } from './routes';
import './styles.css';
import './home.css';
import './reading.css';
import './verticals.css';

const container = document.getElementById('root');
if (!container) throw new Error('Missing root element');

const base = import.meta.env.BASE_URL;
const page = container.dataset.page === '404' ? undefined : await findPage(location.pathname, base);
const app = <Site base={base} page={page} />;

if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
