import { Component, type ErrorInfo, type ReactNode } from 'react';
import type { Locale } from '../../data/types';

interface ChunkErrorBoundaryProps {
  locale: Locale;
  resetKey: string;
  children: ReactNode;
}

interface ChunkErrorBoundaryState {
  hasError: boolean;
}

const RELOAD_KEY = 'mh_chunk_reload_once';

function isChunkLoadError(error: Error): boolean {
  const msg = error?.message ?? '';
  return (
    error.name === 'ChunkLoadError' ||
    /Failed to fetch dynamically imported module/i.test(msg) ||
    /Importing a module script failed/i.test(msg) ||
    /error loading dynamically imported module/i.test(msg)
  );
}

/**
 * Guards lazy-loaded route chunks against stale-hash 404s after a new GitHub Pages deploy:
 * - On first chunk load failure in the session, automatically reloads once to pick up the fresh manifest.
 * - If still failing (e.g. offline), renders a clean retry button instead of a blank white screen.
 */
export class ChunkErrorBoundary extends Component<
  ChunkErrorBoundaryProps,
  ChunkErrorBoundaryState
> {
  state: ChunkErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ChunkErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    if (isChunkLoadError(error)) {
      try {
        if (window.sessionStorage.getItem(RELOAD_KEY) !== '1') {
          window.sessionStorage.setItem(RELOAD_KEY, '1');
          window.location.reload();
        }
      } catch {
        // Fallback UI handles reload manually if sessionStorage is blocked
      }
    }
  }

  componentDidUpdate(prevProps: ChunkErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isVi = this.props.locale === 'vi';
    return (
      <div className="flex min-h-[72svh] flex-col items-center justify-center bg-parchment px-6 py-24 text-center text-arabica">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
          {isVi ? 'Phiên bản mới vừa được cập nhật' : 'A new version is available'}
        </h2>
        <p className="mt-2.5 max-w-[42ch] font-sans text-[14.5px] leading-[1.6] text-umber">
          {isVi
            ? 'Vui lòng tải lại trang để hiển thị đầy đủ nội dung mới nhất.'
            : 'Please refresh the page to load the latest content.'}
        </p>
        <button
          type="button"
          onClick={() => {
            try {
              window.sessionStorage.removeItem(RELOAD_KEY);
            } catch {
              // Ignore
            }
            window.location.reload();
          }}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-arabica px-6 font-sans text-[12.5px] font-semibold uppercase tracking-[0.12em] text-alabaster transition-colors hover:bg-brand-red cursor-pointer"
        >
          {isVi ? 'Tải lại trang' : 'Reload page'}
        </button>
      </div>
    );
  }
}
