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

function parseHash(): RouteState {
  if (typeof window === 'undefined') return { route: '/', slug: null };
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/' || !raw.startsWith('/')) return { route: '/', slug: null };
  const clean = raw.split('?')[0];
  if (clean.startsWith('/kham-pha/')) {
    const slug = clean.slice('/kham-pha/'.length).replace(/\/+$/, '');
    if (slug) return { route: '/kham-pha', slug };
  }
  const path = clean as AppRoute;
  return { route: VALID_ROUTES.has(path) ? path : '/', slug: null };
}

export function useRoute() {
  const [state, setState] = useState<RouteState>(parseHash);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setState(next);
      // Scroll straight to top on route/article page switches (ignore pure in-page anchors)
      if (window.location.hash.startsWith('#/') || !window.location.hash) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute | string) => {
    if (next.startsWith('#/')) {
      window.location.hash = next.slice(1);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    if (next.startsWith('/')) {
      window.location.hash = next;
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    // In-page anchor (e.g. #rooms) — ensure we're on home first
    if (parseHash().route !== '/') {
      window.location.hash = '/';
      window.setTimeout(() => {
        document.querySelector(next)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.querySelector(next)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return { route: state.route, slug: state.slug, navigate };
}
