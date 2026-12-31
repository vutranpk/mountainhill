import { useEffect } from 'react';
import { JOURNAL_ARTICLES } from '../data/journal';
import type { Locale } from '../data/types';
import { localizedAppPath, type AppRoute } from './useRoute';

const SITE_ORIGIN = 'https://vutranpk.github.io/mountainhill';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-cover.jpg`;

interface SeoMeta {
  title: string;
  description: string;
  type: 'website' | 'article';
  path: string;
}

const ROUTE_SEO: Record<AppRoute, Record<Locale, Omit<SeoMeta, 'type' | 'path'>>> = {
  '/': {
    vi: {
      title: 'Khách sạn Phúc Sinh Mountain Hill | Nghỉ dưỡng Sơn La',
      description:
        'Khách sạn Phúc Sinh Mountain Hill tại Bản Mạt, xã Chiềng Mung, Sơn La: 15 phòng tiêu chuẩn (~33 m²) ban công hướng đồi xanh, K Coffee Mountain Hill, ẩm thực bản địa và tour From Farm to Cup.',
    },
    en: {
      title: 'Phuc Sinh Mountain Hill Hotel | Son La Hillside Stay',
      description:
        'Quiet hillside hotel in Chieng Mung, Son La: 15 standard keys (~33 m²) with green hillside balconies, K Coffee Mountain Hill, local dining, and From Farm to Cup tours.',
    },
  },
  '/luu-tru': {
    vi: {
      title: 'Lưu trú & Bảng giá phòng | Phúc Sinh Mountain Hill',
      description:
        '15 phòng tiêu chuẩn (~33 m²) tại Sơn La gồm 03 Standard Double và 12 Standard Twin, ban công hướng đồi. Giá đặt trực tiếp từ 850.000₫/đêm, Longstay từ 550.000₫/đêm.',
    },
    en: {
      title: 'Accommodations & Rates | Phuc Sinh Mountain Hill',
      description:
        '15 standard rooms (~33 m²) in Son La: 03 Standard Double and 12 Standard Twin with hillside balconies. Direct rates from 850,000₫/night, Longstay from 550,000₫/night.',
    },
  },
  '/trai-nghiem': {
    vi: {
      title: 'Trải nghiệm & Tour From Farm to Cup | Phúc Sinh Mountain Hill',
      description:
        'Khám phá tour cà phê From Farm to Cup (Basic, ½ ngày, 2N1Đ, 3N2Đ), K Coffee Mountain Hill, nhà máy chế biến ướt Arabica Sơn La, BBQ và lửa trại sân vườn.',
    },
    en: {
      title: 'Experiences & From Farm to Cup Tours | Phuc Sinh Mountain Hill',
      description:
        'Guided From Farm to Cup coffee tours (Basic, half day, 2D1N, 3D2N), K Coffee Mountain Hill, Arabica wet mill, local dining, and evening campfires.',
    },
  },
  '/kham-pha': {
    vi: {
      title: 'Khám phá Sơn La | Cẩm nang du lịch thực tế',
      description:
        'Kinh nghiệm thực chiến khi đi Sơn La: săn mây Tà Xùa & Chiềng Mung, chạy QL6 từ Hà Nội, mùa hoa cà phê tháng 5, vụ thu hoạch tháng 10 và ẩm thực bản địa.',
    },
    en: {
      title: 'Explore Son La | Field Guides & Local Notes',
      description:
        'Practical travel guides for Son La: cloud sea season, driving QL6 from Hanoi, May coffee blossoms, October harvest mornings, and local highland food.',
    },
  },
  '/ve-chung-toi': {
    vi: {
      title: 'Về chúng tôi | Phúc Sinh Mountain Hill',
      description:
        'Khách sạn Phúc Sinh Mountain Hill thuộc Công ty Cổ phần Phúc Sinh Sơn La tại Chiềng Mung. Kết nối nông nghiệp bền vững, du lịch trải nghiệm và văn hóa bản địa.',
    },
    en: {
      title: 'About Us | Phuc Sinh Mountain Hill',
      description:
        'Phuc Sinh Mountain Hill (Phuc Sinh Son La Corp) in Chieng Mung, uniting sustainable Arabica farming, educational travel, and local highland culture.',
    },
  },
  '/lien-he': {
    vi: {
      title: 'Liên hệ & Đường đi | Phúc Sinh Mountain Hill',
      description:
        'Đặt phòng trực tiếp và chỉ đường Google Maps tới Phúc Sinh Mountain Hill tại Bản Mạt, xã Chiềng Mung, Sơn La. Hotline Mr. Thịnh (+84.96) 2360 489.',
    },
    en: {
      title: 'Contact & Directions | Phuc Sinh Mountain Hill',
      description:
        'Direct room reservations and Google Maps directions to Phuc Sinh Mountain Hill in Mat Hamlet, Chieng Mung, Son La. Call (+84.96) 2360 489.',
    },
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertJsonLd(id: string, payload: Record<string, unknown> | null) {
  const existing = document.getElementById(id);
  if (!payload) {
    existing?.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

function toIsoDate(vnDate?: string): string | undefined {
  if (!vnDate) return undefined;
  const parts = vnDate.split('/');
  if (parts.length !== 3) return undefined;
  const [dd, mm, yyyy] = parts;
  return `${yyyy}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`;
}

export function useSeo(route: AppRoute, slug: string | null, locale: Locale) {
  useEffect(() => {
    document.documentElement.lang = locale;

    const article =
      route === '/kham-pha' && slug
        ? JOURNAL_ARTICLES.find((a) => a.slug === slug)
        : undefined;

    const rawPath = article ? `/kham-pha/${article.slug}` : route;
    const localized = localizedAppPath(rawPath, locale);
    const meta: SeoMeta = article
      ? {
          title: `${article.title[locale]} | Mountain Hill`,
          description: article.summary[locale],
          type: 'article',
          path: localized,
        }
      : {
          ...ROUTE_SEO[route][locale],
          type: 'website',
          path: localized,
        };

    const canonicalUrl = `${SITE_ORIGIN}${meta.path === '/' ? '/' : meta.path}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:type', meta.type);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE);
    upsertMeta('property', 'og:locale', locale === 'vi' ? 'vi_VN' : 'en_US');

    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE);

    if (article) {
      upsertJsonLd('dynamic-seo-jsonld', {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title[locale],
        description: article.summary[locale],
        datePublished: toIsoDate(article.publishedAt?.vi),
        inLanguage: locale === 'vi' ? 'vi-VN' : 'en-US',
        author: {
          '@type': 'Organization',
          name: 'Phúc Sinh Mountain Hill',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Phúc Sinh Mountain Hill',
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_ORIGIN}/favicon.svg`,
          },
        },
        mainEntityOfPage: canonicalUrl,
      });
    } else {
      upsertJsonLd('dynamic-seo-jsonld', null);
    }
  }, [route, slug, locale]);
}
