# GRAVITON · Every concept has its pull

Juego diario de palabras con pistas, gravedad y órbitas. Es una web estática (HTML + JS, sin compilación) con un backend opcional en Supabase.

## Estructura

| Archivo | Qué contiene |
|---|---|
| `index.html` | Interfaz y estilos |
| `config.js` | **Lo único que hay que tocar para publicar**: fecha de lanzamiento, semilla, URL, claves de Supabase y patrocinio |
| `js/content.js` | Vocabulario principal, 42 misiones, 10 días especiales, lluvias de meteoros, niveles y juegos de palabras |
| `js/vocab-extra.js` | Vocabulario general en inglés (unas 1.700 palabras en total) |
| `js/game.js` | Motor: afinidad, calendario diario, puntuación, campana de Gauss, cuentas |
| `js/backend.js` | Modo sin conexión (localStorage) o modo online (Supabase) |
| `supabase/schema.sql` | Tablas, permisos (RLS) y funciones para Supabase |
| `../graviton-legacy-es/` | La versión anterior en español (fuera del repositorio) |

## Probarlo en local

```bash
python3 -m http.server 8765
```

Abre `http://localhost:8765`. Para ver cómo queda un día concreto: `http://localhost:8765/?date=2027-08-12` (Perseidas) o `?date=2026-12-25` (Navidad).

## Publicarlo

### 1. Web estática (gratis)
Cualquiera de estas opciones sirve. Sube la carpeta tal cual, sin pasos de compilación:
- **Netlify Drop**: arrastra la carpeta a app.netlify.com/drop. Es lo más rápido.
- **Cloudflare Pages** o **Vercel**: conéctalos a un repositorio de GitHub y se publica solo en cada cambio.
- **GitHub Pages**: Settings → Pages → rama `main`.

### 2. Dominio
Compra uno (por ejemplo `playgraviton.com`) y apúntalo al hosting desde su panel. Pon la URL en `SITE_URL` (`config.js`) para que aparezca en el texto de compartir.

> ⚠️ «Graviton» es también el nombre de los procesadores de AWS. Antes de invertir en la marca, revisa en la EUIPO/USPTO si la clase de videojuegos está libre.

### 3. Supabase (cuentas, campana global, ranking, feedback)
1. Crea un proyecto en supabase.com (elige una región de la UE, por el RGPD).
2. SQL Editor → pega `supabase/schema.sql` → Run.
3. Authentication → Providers: activa **Email** (enlace mágico) y, si quieres, **Google** (necesita un OAuth client de Google Cloud).
4. Authentication → URL Configuration: pon tu dominio en *Site URL* y en *Redirect URLs*.
5. Project Settings → API: copia la *Project URL* y la *anon public key* en `config.js`.

La anon key es pública por diseño: lo que protege los datos son las políticas RLS del esquema. Nunca pongas la *service_role key* en el front.

### 4. Antes de lanzar
- Fija `LAUNCH_DATE` al día de lanzamiento y **no cambies `SEED` después**: cambiaría el calendario de misiones.
- Cuando añadas misiones nuevas, el calendario futuro se recalcula. Si quieres que sea inmutable, genera la lista de los próximos 365 días y guárdala en un archivo.
- Revisa el texto de privacidad (modal *Privacy*) con un asesor legal. Sin anuncios ni cookies de seguimiento no hace falta banner de cookies; si algún día añades publicidad personalizada, sí necesitarás una CMP certificada.
- Sube el número de versión `?v=` en `index.html` en cada despliegue para que los navegadores no usen archivos antiguos.

## Ampliar el juego
- **Misión nueva**: añade un objeto a `PUZZLES` en `js/content.js` (objetivo, categoría, dificultad 1-7, 3 pistas, palabras cercanas y cuerpo celeste). Comprueba que todas las palabras cercanas existen en el vocabulario: la consola avisa si falta alguna.
- **Día especial**: añade una entrada a `SPECIALS` con la fecha `MM-DD`.
- **Patrocinio**: pon `SPONSOR.enabled: true` y el HTML del anuncio en `config.js`. Aparece como franja al final de la página, nunca durante la partida.
- **Más vocabulario y mejor afinidad**: el siguiente paso de calidad es precalcular, con un modelo de *embeddings*, el ranking de unas 20.000-50.000 palabras para cada objetivo y cargarlo como JSON en lugar del sistema de etiquetas actual.
