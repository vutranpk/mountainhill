import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | '/'
  | '/luu-tru'
  | '/trai-nghiem'
  | '/kham-pha'
  | '/ve-chung-toi'
  | '/lien-he';

export interface RouteState {
  route: AppRoute;
  slug: string | null;
}

const VALID_ROUTES = new Set<AppRoute>([
  '/',
  '/luu-tru',
  '/trai-nghiem',
  '/kham-pha',
  '/ve-chung-toi',
  '/lien-he',
]);

// Normalized base path without trailing slash ('' on root domain, '/mountainhill' on GitHub Pages)
const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function stripBase(pathname: string): string {
  if (BASE_PATH && pathname.startsWith(BASE_PATH)) {
    const rest = pathname.slice(BASE_PATH.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return pathname || '/';
}

function parsePath(raw: string): RouteState {
  const clean = (raw.split('?')[0] || '/').replace(/\/+$/, '') || '/';
  if (clean.startsWith('/kham-pha/')) {
    const slug = clean.slice('/kham-pha/'.length);
    if (slug) return { route: '/kham-pha', slug };
  }
  const path = clean as AppRoute;
  return { route: VALID_ROUTES.has(path) ? path : '/', slug: null };
}

function parseLocation(): RouteState {
  if (typeof window === 'undefined') return { route: '/', slug: null };
  // Support legacy `#/...` bookmarks gracefully
  if (window.location.hash.startsWith('#/')) {
    return parsePath(window.location.hash.slice(1));
  }
  return parsePath(stripBase(window.location.pathname));
}

export function toAppUrl(appPath: string): string {
  const clean = appPath.startsWith('#/') ? appPath.slice(1) : appPath;
  const normalized = clean === '/' ? '/' : clean.replace(/\/+$/, '');
  return `${BASE_PATH}${normalized}` || '/';
}

function toFullUrl(appPath: string): string {
  return toAppUrl(appPath);
}

export function useRoute() {
  const [state, setState] = useState<RouteState>(parseLocation);

  // Normalize any legacy `#/...` entry URL into a clean History API URL on mount
  useEffect(() => {
    if (window.location.hash.startsWith('#/')) {
      const legacyPath = window.location.hash.slice(1).split('?')[0] || '/';
      window.history.replaceState(null, '', toFullUrl(legacyPath));
      setState(parsePath(legacyPath));
    }
  }, []);

  const navigate = useCallback((next: AppRoute | string) => {
    // Internal route link (`#/trai-nghiem` or `/trai-nghiem`)
    if (next.startsWith('#/') || next.startsWith('/')) {
      const targetPath = next.startsWith('#/') ? next.slice(1) : next;
      const fullUrl = toFullUrl(targetPath);
      if (window.location.pathname !== fullUrl || window.location.hash) {
        window.history.pushState(null, '', fullUrl);
      }
      setState(parsePath(targetPath));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    // In-page anchor (e.g. `#rooms`) — ensure we're on home first
    if (parseLocation().route !== '/') {
      window.history.pushState(null, '', toFullUrl('/'));
      setState({ route: '/', slug: null });
      window.setTimeout(() => {
        document.querySelector(next)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.querySelector(next)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setState(parseLocation());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    // Intercept all internal `<a href="#/...">` clicks so every link yields clean URLs without `#`
    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#/"]');
      if (!anchor || anchor.target === '_blank') return;
      const href = anchor.getAttribute('href');
      if (!href) return;
      e.preventDefault();
      navigate(href);
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onDocumentClick);
    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onDocumentClick);
    };
  }, [navigate]);

  return { route: state.route, slug: state.slug, navigate };
}
