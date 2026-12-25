# GenthimDeV

La web de Diago Rodriguez, programador web en La Habana. Las tres letras del logo, **G, D y V**, están habitadas: en cada una vive un proyecto.

**En línea:** <https://gdv-portfolio.pages.dev>, en español y en [inglés](https://gdv-portfolio.pages.dev/en/)

![La portada, con un proyecto en cada letra](docs/portada.jpg)

## Los proyectos

| Letra | Proyecto | Qué es |
|---|---|---|
| **G** | [Surco](https://github.com/GenthimDeV/surco) | Tienda de vinilos de varios vendedores. Next.js y PostgreSQL. |
| **D** | [Comanda](https://github.com/GenthimDeV/comanda) | Sistema para restaurantes. Django, HTMX y PostgreSQL. |
| **V** | [Café Faro](https://github.com/GenthimDeV/Cafe-Faro) | Landing de una marca de café. Astro. |

Las tres marcas son inventadas.

## Qué se puede hacer

- **Tocar una letra:** la pantalla toma el color de su proyecto y las otras dos se apagan.
- **Ver por fuera o por dentro:** un interruptor cambia toda la página entre lo que se ve y el código que hay detrás.
- **Seguir cada proyecto paso a paso:** un pedido de Surco, una comanda de Comanda y la luz de Café Faro, con su código. Y ponerlos a prueba: 25 personas a por la última copia, 8 grupos a por la misma mesa, o mover el haz a mano.
- **Buscar:** con el botón, con `/` o con `Ctrl K`. No distingue tildes.
- **Perderse:** la página de error tiene las letras por el suelo.

![Los proyectos por dentro](docs/por-dentro.jpg)

## Cómo está hecha

- **Astro 6 y TypeScript estricto.** Salida estática, sin framework de interfaz ni librerías de animación.
- **Las letras** son el trazado del logo, extruido y renderizado en Blender. Se guardan como imágenes en AVIF y WebP, así que no se carga ningún motor 3D. La malla no se pide hasta el final.
- **Nada se ve a medias.** Mientras llegan las imágenes se ve un borrón de cada una, y las tres letras se cambian a la vez por las buenas. El texto sale de una vez con su tipografía, que va dentro de la página, solo con las letras que se usan.
- **El código que se enseña** está en `src/code`, sacado de cada repositorio y partido en líneas cortas. Se colorea al compilar, sin JavaScript.
- **Los dos idiomas** comparten forma: si falta un texto en inglés, no compila.
- **Nada se mueve solo.** Todo movimiento responde a un toque, y con `prefers-reduced-motion` no hay ninguno.

```
src/
├── code/         fragmentos de los tres proyectos
├── components/   una sección por archivo, con sus estilos y su comportamiento
├── data/         proyectos, enlaces y contacto
├── i18n/         textos en español e inglés
└── pages/        / y /en/, una página por proyecto y el error 404
```

## Ponerla en marcha

Hace falta Node 22 y pnpm.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm check     # tipos
pnpm build     # genera dist/
```

Cloudflare Pages publica la rama `main`.
