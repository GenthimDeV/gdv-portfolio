import { es, type Dictionary } from './es';
import { en } from './en';

export type { Dictionary };
export type Locale = 'es' | 'en';
export const locales: Locale[] = ['es', 'en'];
export const texts: Record<Locale, Dictionary> = { es, en };
export const other = (lang: Locale): Locale => (lang === 'es' ? 'en' : 'es');
