import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n';
import surco from '../assets/surco.webp';
import surcoPhone from '../assets/surco-movil.webp';
import comanda from '../assets/comanda.webp';
import comandaPhone from '../assets/comanda-movil.webp';
import faroEs from '../assets/faro-es.webp';
import faroEsPhone from '../assets/faro-es-movil.webp';
import faroEn from '../assets/faro-en.webp';
import faroEnPhone from '../assets/faro-en-movil.webp';
import letterG from '../assets/letra-g.webp';
import letterD from '../assets/letra-d.webp';
import letterV from '../assets/letra-v.webp';
import meshG from '../assets/malla-g.webp';
import meshD from '../assets/malla-d.webp';
import meshV from '../assets/malla-v.webp';
import aloneG from '../assets/sola-g.webp';
import aloneD from '../assets/sola-d.webp';
import aloneV from '../assets/sola-v.webp';

type Shots = { desktop: ImageMetadata; phone: ImageMetadata };
export interface Snippet {
  /** Archivo de src/code con el fragmento. */
  code: string;
  lang: 'ts' | 'python' | 'sql';
  /** Ruta del archivo original en su repositorio. */
  path: string;
}
export interface Project {
  key: 'surco' | 'comanda' | 'faro';
  slug: string;
  name: string;
  demo: string;
  repo: string;
  /** `walk` es el fondo del recorrido paso a paso. */
  colors: { ground: string; ink: string; walk: string; walkInk: string };
  /** Dónde está la prueba que imita la carrera, y cuánta gente corre. */
  race?: { people: number; path: string };
  letter: ImageMetadata;
  mesh: ImageMetadata;
  alone: ImageMetadata;
  shots: Record<Locale, Shots>;
  stack: string[];
  /** Mismo orden que `problems` en los textos. El primero sale también en la portada. */
  snippets: [Snippet, Snippet, Snippet];
}

const same = (s: Shots) => ({ es: s, en: s });

export const projects: Project[] = [
  {
    key: 'surco',
    slug: 'surco',
    name: 'Surco',
    demo: 'https://gdv-surco.pages.dev',
    repo: 'https://github.com/GenthimDeV/surco',
    colors: { ground: '#0b5a43', ink: '#e9f4ee', walk: '#084634', walkInk: '#e9f4ee' },
    race: { people: 25, path: 'tests/compra.test.ts' },
    letter: letterG,
    mesh: meshG,
    alone: aloneG,
    shots: same({ desktop: surco, phone: surcoPhone }),
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Tailwind CSS', 'Vitest'],
    snippets: [
      { code: 'surco-copia', lang: 'ts', path: 'src/datos/compra.ts' },
      { code: 'surco-permisos', lang: 'sql', path: 'migraciones/0001_permisos.sql' },
      { code: 'surco-pago', lang: 'ts', path: 'src/datos/compra.ts' },
    ],
  },
  {
    key: 'comanda',
    slug: 'comanda',
    name: 'Comanda',
    demo: 'https://gdv-comanda.pages.dev',
    repo: 'https://github.com/GenthimDeV/comanda',
    colors: { ground: '#8d2417', ink: '#f7ecd8', walk: '#651509', walkInk: '#f7ecd8' },
    race: { people: 8, path: 'sala/tests/test_servicios.py' },
    letter: letterD,
    mesh: meshD,
    alone: aloneD,
    shots: same({ desktop: comanda, phone: comandaPhone }),
    stack: ['Python', 'Django', 'PostgreSQL', 'HTMX', 'pytest'],
    snippets: [
      { code: 'comanda-reserva', lang: 'python', path: 'sala/models.py' },
      { code: 'comanda-despensa', lang: 'python', path: 'sala/servicios.py' },
      { code: 'comanda-papeles', lang: 'python', path: 'sala/papeles.py' },
    ],
  },
  {
    key: 'faro',
    slug: 'cafe-faro',
    name: 'Café Faro',
    demo: 'https://cafe-faro.pages.dev',
    repo: 'https://github.com/GenthimDeV/Cafe-Faro',
    colors: { ground: '#f0a01a', ink: '#1d191f', walk: '#0b1c2c', walkInk: '#fdf0d4' },
    letter: letterV,
    mesh: meshV,
    alone: aloneV,
    shots: {
      es: { desktop: faroEs, phone: faroEsPhone },
      en: { desktop: faroEn, phone: faroEnPhone },
    },
    stack: ['Astro', 'TypeScript', 'CSS'],
    snippets: [
      { code: 'faro-haz', lang: 'ts', path: 'src/scripts/beam.ts' },
      { code: 'faro-textos', lang: 'ts', path: 'src/i18n/es.ts' },
      { code: 'faro-mes', lang: 'ts', path: 'src/data/month.ts' },
    ],
  },
];
export const fileUrl = (p: Project, path: string) => `${p.repo}/blob/main/${path}`;
/** Café Faro es la única demo que también está en inglés. */
export const demoUrl = (p: Project, lang: Locale) => (p.key === 'faro' ? `${p.demo}/${lang}/` : p.demo);
/** Ancla del recorrido de cada proyecto en la portada. */
export const walkId = (p: Project) => `${p.slug}-paso-a-paso`;
