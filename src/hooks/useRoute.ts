import { useCallback, useEffect, useState } from 'react';
import type { Locale } from '../data/types';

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

const ROUTE_LOCALE_PATH: Record<AppRoute, Record<Locale, string>> = {
  '/': { vi: '/', en: '/' },
  '/luu-tru': { vi: '/luu-tru', en: '/stay' },
  '/trai-nghiem': { vi: '/trai-nghiem', en: '/experiences' },
  '/kham-pha': { vi: '/kham-pha', en: '/explore' },
  '/ve-chung-toi': { vi: '/ve-chung-toi', en: '/about' },
  '/lien-he': { vi: '/lien-he', en: '/contact' },
};

const EN_TO_INTERNAL: Record<string, AppRoute> = {
  '/stay': '/luu-tru',
  '/experiences': '/trai-nghiem',
  '/explore': '/kham-pha',
  '/about': '/ve-chung-toi',
  '/contact': '/lien-he',
};

// Normalized base path without trailing slash ('' on root domain, '/mountainhill' on GitHub Pages)
const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function stripBase(pathname: string): string {
  let rest = pathname || '/';
  // Strip BASE_PATH repeatedly so accidentally prefixed paths self-heal cleanly
  while (BASE_PATH && (rest === BASE_PATH || rest.startsWith(`${BASE_PATH}/`))) {
    rest = rest.slice(BASE_PATH.length) || '/';
  }
  return rest.startsWith('/') ? rest : `/${rest}`;
}

function parsePath(raw: string): RouteState {
  const clean = (raw.split('?')[0] || '/').replace(/\/+$/, '') || '/';
  if (clean.startsWith('/kham-pha/')) {
    const slug = clean.slice('/kham-pha/'.length);
    if (slug) return { route: '/kham-pha', slug };
  }
  if (clean.startsWith('/explore/')) {
    const slug = clean.slice('/explore/'.length);
    if (slug) return { route: '/kham-pha', slug };
  }
  if (clean in EN_TO_INTERNAL) {
    return { route: EN_TO_INTERNAL[clean], slug: null };
  }
  const path = clean as AppRoute;
  return { route: VALID_ROUTES.has(path) ? path : '/', slug: null };
}

function parseLocation(): RouteState {
  if (typeof window === 'undefined') return { route: '/', slug: null };
  // Support legacy `#/...` bookmarks gracefully
  if (window.location.hash.startsWith('#/')) {
    return parsePath(stripBase(window.location.hash.slice(1)));
  }
  return parsePath(stripBase(window.location.pathname));
}

export function localizedAppPath(appPath: string, locale: Locale = 'en'): string {
  const raw = appPath.startsWith('#/') ? appPath.slice(1) : appPath;
  const clean = stripBase(raw).replace(/\/+$/, '') || '/';
  if (clean.startsWith('/kham-pha/')) {
    const slug = clean.slice('/kham-pha/'.length);
    return locale === 'en' ? `/explore/${slug}` : `/kham-pha/${slug}`;
  }
  if (clean.startsWith('/explore/')) {
    const slug = clean.slice('/explore/'.length);
    return locale === 'en' ? `/explore/${slug}` : `/kham-pha/${slug}`;
  }
  const internal = EN_TO_INTERNAL[clean] ?? (clean as AppRoute);
  if (VALID_ROUTES.has(internal)) {
    return ROUTE_LOCALE_PATH[internal][locale];
  }
  return clean;
}

export function toAppUrl(appPath: string, locale: Locale = 'en'): string {
  const localized = localizedAppPath(appPath, locale);
  return `${BASE_PATH}${localized}` || '/';
}

export function useRoute(locale: Locale = 'en') {
  const [state, setState] = useState<RouteState>(parseLocation);

  // Keep browser address bar aligned with the active locale (e.g. /explore <-> /kham-pha)
  useEffect(() => {
    const targetPath = state.slug
      ? `${state.route}/${state.slug}`
      : state.route;
    const expectedUrl = toAppUrl(targetPath, locale);
    if (window.location.pathname !== expectedUrl || window.location.hash.startsWith('#/')) {
      window.history.replaceState(null, '', expectedUrl);
    }
  }, [locale, state.route, state.slug]);

  const navigate = useCallback(
    (next: AppRoute | string) => {
      // Internal route link (`#/trai-nghiem`, `/trai-nghiem`, `/experiences`, `/mountainhill/experiences`)
      if (next.startsWith('#/') || next.startsWith('/')) {
        const targetPath = stripBase(next.startsWith('#/') ? next.slice(1) : next);
        const fullUrl = toAppUrl(targetPath, locale);
        if (window.location.pathname !== fullUrl || window.location.hash) {
          window.history.pushState(null, '', fullUrl);
        }
        setState(parsePath(targetPath));
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }

      // In-page anchor (e.g. `#rooms`) — ensure we're on home first
      if (parseLocation().route !== '/') {
        window.history.pushState(null, '', toAppUrl('/', locale));
        setState({ route: '/', slug: null });
        window.setTimeout(() => {
          document.querySelector(next)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        return;
      }
      document.querySelector(next)?.scrollIntoView({ behavior: 'smooth' });
    },
    [locale]
  );

  useEffect(() => {
    const onPopState = () => {
      setState(parseLocation());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    // Intercept all internal clicks (`href="/..."` or legacy `href="#/..."`)
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href]');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;

      if (rawHref.startsWith('#/')) {
        e.preventDefault();
        navigate(rawHref.slice(1));
        return;
      }

      if (
        rawHref.startsWith('/') &&
        !rawHref.startsWith('//') &&
        (!BASE_PATH || rawHref.startsWith(`${BASE_PATH}/`) || rawHref === BASE_PATH)
      ) {
        const internal = stripBase(rawHref);
        const parsed = parsePath(internal);
        if (VALID_ROUTES.has(parsed.route) && (internal === '/' || parsed.route !== '/')) {
          e.preventDefault();
          navigate(internal);
        }
      }
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onClick);
    };
  }, [navigate]);

  return { ...state, navigate };
}
