import { createInjector } from '@joinbud/di';
import { RouterOutlet, RouterProvider } from '@joinbud/react/router';
import { createNavigation, type LocationAdapter, type NavigationSnapshot, type RouteDefinition } from '@joinbud/router';
import { useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import { Opening } from '@/art/assembly';
import { Footer } from '@/components/layout/footer';
import { divisionOf, Header } from '@/components/layout/header';
import { createMatcher, documentTitle, pages, type Page } from '@/data/routes';
import { Home } from '@/pages/home';
import { NotFound } from '@/pages/not-found';
import { articleBody, StandardPage } from '@/pages/standard-page';

// Which page each route renders. Keep the heavier illustrations and examples out of the main bundle.
async function pageContent(base: string, page?: Page) {
  if (!page) return <NotFound base={base}/>;

  if ('preview' in page) {
    const { ProductPreview } = await import('@/pages/product-preview');
    return <ProductPreview product={page} base={base}/>;
  }

  if ('parent' in page) {
    const { AiOverview, AiServicePage } = await import('@/pages/ai');
    return 'run' in page ? <AiServicePage base={base} service={page}/> : <AiOverview base={base}/>;
  }

  switch (page.id) {
    case 'home':
      return <Home base={base}/>;
    case 'careers': {
      const { Careers } = await import('@/pages/careers');
      return <Careers base={base}/>;
    }
    case 'contact': {
      const { Contact } = await import('@/pages/contact');
      return <Contact base={base}/>;
    }
    case 'auris':
    case 'joinbud':
    case 'unified-db':
    case 'bidancer': {
      const { ProjectPage } = await import('@/pages/project-pages');
      return <ProjectPage base={base} project={page}/>;
    }
    case 'engineering':
    case 'research':
    case 'ventures': {
      const { Engineering, Research, Ventures } = await import('@/pages/division-pages');
      const Division = { engineering: Engineering, research: Research, ventures: Ventures }[page.id];
      return <Division base={base}/>;
    }
    case 'embedded-validation':
    case 'one-knoxpo':
      return <StandardPage base={base} page={page} article={await articleBody(page, base)}/>;
    default:
      return <StandardPage base={base} page={page}/>;
  }
}

type Snapshot = NavigationSnapshot<readonly RouteDefinition[]> | undefined;

function pageOf(snapshot: Snapshot) {
  const id = snapshot?.plan.matches[0]?.route.id;
  return pages.find((page) => page.id === id);
}

function title(snapshot: NavigationSnapshot<readonly RouteDefinition[]>) {
  return documentTitle(pageOf(snapshot));
}

type Navigation = ReturnType<typeof createNavigation<readonly RouteDefinition[]>>;

function Layout({ base, navigation }: { base: string; navigation: Navigation }) {
  const read = () => pageOf(navigation.current());
  const page = useSyncExternalStore(navigation.subscribe, read, read);
  // Animate the menu in only when it differs from the previous page's, not on every page change.
  const menu = divisionOf(page)?.icon ?? 'main';
  const shown = useRef<{ page?: string; menu: string; fresh: boolean }>(undefined);
  if (!shown.current || shown.current.page !== page?.id) {
    shown.current = { page: page?.id, menu, fresh: shown.current?.menu !== menu };
  }
  // Arrive on a new page at once; CSS keeps smooth scrolling for jumps within a page.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    const frame = requestAnimationFrame(() => { root.style.scrollBehavior = ''; });
    return () => cancelAnimationFrame(frame);
  }, [page?.id]);
  return (
    <>
      <Opening page={page?.id}/>
      <a className="skip" href="#main">Skip to content</a>
      {/* A new page gets a fresh header: menus close and the logo traces again. */}
      <Header key={page?.id} base={base} page={page} fresh={shown.current.fresh} />
      <main id="main" data-page={page?.id}>
        <RouterOutlet/>
      </main>
      <Footer base={base} />
    </>
  );
}

// One navigation per browser tab, or per statically rendered page (no location).
export async function openSite(base: string, url: string, location?: LocationAdapter) {
  const injector = createInjector();
  if (location) injector.activate();
  const matcher = createMatcher(base, (page) => pageContent(base, page));
  const navigation: Navigation = createNavigation(matcher, { injector, location });
  const result = await navigation.navigate(url, { history: 'none' });
  if (result.status !== 'committed') throw new Error('Could not open ' + url + ': ' + result.status);
  return {
    page: pageOf(result.snapshot),
    navigation,
    app: (
      <RouterProvider navigation={navigation} location={location} title={title}>
        <Layout base={base} navigation={navigation}/>
      </RouterProvider>
    ),
    close() {
      navigation.dispose();
      injector.dispose();
    },
  };
}
