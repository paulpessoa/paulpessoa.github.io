import { en } from './en';
import { pt } from './pt';
import { es } from './es';
import type { Dict, Lang } from './types';

export type { Dict, Lang };
export const langs: Lang[] = ['en', 'pt', 'es'];
export const dicts: Record<Lang, Dict> = { en, pt, es };
export const htmlLang: Record<Lang, string> = { en: 'en', pt: 'pt-BR', es: 'es' };
export const ogLocale: Record<Lang, string> = { en: 'en_US', pt: 'pt_BR', es: 'es_ES' };

/** English lives at the root; the other languages mirror every page under a prefix. */
export const path = (lang: Lang, sub = '') => `${lang === 'en' ? '' : `/${lang}`}/${sub ? `${sub}/` : ''}`;

export const staticLangs = () => langs.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { lang } }));
