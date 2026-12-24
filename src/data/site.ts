import type { Locale } from '../i18n';

export const site = {
  email: 'genthimdev@gmail.com',
  github: 'https://github.com/GenthimDeV',
  whatsapp: '5350126399',
  cv: { es: '/cv/GenthimDeV-CV-es.pdf', en: '/cv/GenthimDeV-CV-en.pdf' },
} as const;

export const home = (lang: Locale) => (lang === 'es' ? '/' : '/en/');
export const casePath = (lang: Locale, slug: string) => `${home(lang)}${slug}/`;
/** Abre WhatsApp con el primer mensaje ya escrito. */
export const chat = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
