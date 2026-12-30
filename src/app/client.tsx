import { createBrowserLocation } from '@joinbud/router';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { browserHost } from '@/app/history';
import { openSite } from '@/app/site';
import '@/styles/styles.css';
import '@/styles/home.css';
import '@/styles/reading.css';
import '@/styles/verticals.css';
import '@/styles/engineering.css';
import '@/styles/technology-showcase.css';
import '@/styles/upcoming.css';
import '@/styles/product-preview.css';
import '@/styles/finopser-preview.css';
import '@/styles/planner-preview.css';
import '@/styles/document-previews.css';
import '@/styles/division-art.css';
import '@/styles/careers.css';
import '@/styles/contact.css';
import '@/styles/city-art.css';
import '@/styles/projects.css';
import '@/styles/processor.css';
import '@/styles/auris-demo.css';
import '@/styles/joinbud-demo.css';
import '@/styles/unified-demo.css';
import '@/styles/bidancer-demo.css';
import '@/styles/joinbud-art.css';
import '@/styles/unified-art.css';
import '@/styles/dark.css';

const container = document.getElementById('root');
if (!container) throw new Error('Missing root element');

// Registered before the router's own popstate listener, which renders before later ones run.
let returnTo: number | undefined;
window.addEventListener('popstate', () => { returnTo = history.state?.readFrom; });

const location = createBrowserLocation(browserHost(window), 'knoxpo');
const { app, navigation } = await openSite(import.meta.env.BASE_URL, location.current().href, location);

if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);

// A deploy removes the old lazy chunks from an open tab; reload to pick up the new build.
window.addEventListener('vite:preloadError', () => window.location.reload());
// RouterProvider restores scroll between pages. Leave reloads and returns to the browser.
window.addEventListener('pagehide', () => { history.scrollRestoration = 'auto'; });
window.addEventListener('pageshow', (event) => { if (event.persisted) history.scrollRestoration = 'manual'; });

// A #fragment link jumps before JoinBud can note where the reader was, so Back needs its own note.
document.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a[href^="#"]')) history.replaceState({ ...history.state, readFrom: window.scrollY }, '');
}, true);
navigation.subscribe(() => {
  const top = returnTo;
  returnTo = undefined;
  if (top !== undefined) requestAnimationFrame(() => window.scrollTo({ top, behavior: 'instant' }));
});
