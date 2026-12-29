import { createRoot, hydrateRoot } from 'react-dom/client';
import { renderSite } from './site';
import { findPage } from './routes';
import './styles.css';
import './home.css';
import './reading.css';
import './verticals.css';
import './engineering.css';
import './technology-showcase.css';
import './upcoming.css';
import './product-preview.css';
import './finopser-preview.css';
import './planner-preview.css';
import './document-previews.css';
import './division-art.css';
import './careers.css';
import './contact.css';
import './city-art.css';
import './projects.css';
import './processor.css';
import './auris-demo.css';
import './joinbud-demo.css';
import './unified-demo.css';
import './bidancer-demo.css';
import './joinbud-art.css';
import './unified-art.css';
import './dark.css';

const container = document.getElementById('root');
if (!container) throw new Error('Missing root element');

const base = import.meta.env.BASE_URL;
const page = container.dataset.page === '404' ? undefined : await findPage(location.pathname, base);
const app = await renderSite({ base, page });

if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
