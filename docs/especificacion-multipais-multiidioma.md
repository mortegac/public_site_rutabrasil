# Especificación — Sitio multipaís y multiidioma (RutaBrasil.co)

> Documento de plan de acción. Define la estrategia para convertir rutabrasil.co
> en un sitio **multiidioma y multipaís** con locales en la URL (`DOMAIN/es-cl/`),
> detección automática del visitante con redirección al locale correcto, y
> gestión de contenido geolocalizado con **Prismic**.
>
> Estado: propuesta para aprobación. No implementar hasta confirmación.

---

## 1. Objetivo y alcance

- Servir el sitio en varios **idiomas** (español neutro, portugués, inglés) y
  adaptado a varios **países** de origen del viajero (Chile, Argentina, Uruguay,
  Perú, Colombia, México, Brasil, resto del mundo).
- Cada locale vive bajo un segmento de URL: `https://rutabrasil.co/es-cl/...`.
- Detectar de dónde nos visita el cliente y **redirigirlo** a su locale la primera
  vez, con posibilidad de cambiarlo manualmente (selector) y que la elección
  persista.
- El contenido editorial (home, blog, guías, "Vivir en Brasil", páginas de
  destino) se gestiona y traduce desde **Prismic** (contenido geolocalizado).
- El contenido transaccional (catálogo de destinos/actividades/precios y tasas de
  cambio) sigue en **AppSync/DynamoDB**; el locale solo cambia idioma de UI,
  moneda mostrada y formato de números/fechas.

### Fuera de alcance (v1)
- Traducción automática por máquina de todo el catálogo (se hará por fases).
- Checkout/pagos localizados (no hay pagos aún).

---

## 2. Estructura de locales en la URL

Patrón: **`/{idioma}-{país}/`** siguiendo el ejemplo de Ria (`/es-cl/`).

> Nota de nomenclatura: el ejemplo `es-cl` es, en el estándar BCP‑47,
> **idioma-país** (es = español, cl = Chile), no "país-idioma". Adoptamos ese
> orden porque es el de Ria y el de la mayoría de los sitios globales, y es el que
> esperan los motores de búsqueda en `hreflang`. En el documento se le llama
> "locale".

### Matriz de locales soportados (v1)

| Locale  | Idioma    | País destino de marketing | Moneda | Prismic lang |
|---------|-----------|---------------------------|--------|--------------|
| `es-cl` | Español   | Chile                     | CLP    | `es-cl`      |
| `es-ar` | Español   | Argentina                 | ARS    | `es-ar`      |
| `es-uy` | Español   | Uruguay                   | UYU    | `es-uy`      |
| `es-pe` | Español   | Perú                      | PEN    | `es-pe`      |
| `es-co` | Español   | Colombia                  | COP    | `es-co`      |
| `es-mx` | Español   | México                    | MXN    | `es-mx`      |
| `es-419`| Español   | Latinoamérica (genérico)  | USD    | `es-419`     |
| `pt-br` | Portugués | Brasil                    | BRL    | `pt-br`      |
| `en-us` | Inglés    | Internacional             | USD    | `en-us`      |

- **Locale por defecto / x-default:** `es-419` (español neutro para LatAm).
- Las variantes `es-*` comparten los mismos textos (español neutro) y **solo
  cambian la moneda y los formatos**; se modelan como "country variants" que
  heredan el idioma `es` y sobrescriben moneda/pequeños matices. Esto evita
  mantener 6 traducciones idénticas (ver §6, estrategia idioma vs. país).
- `pt-br` y `en-us` sí son traducciones completas de contenido.

### Reglas de URL
- Todas las rutas quedan prefijadas: `/es-cl`, `/es-cl/planner`, `/es-cl/destinos/rio-de-janeiro`, `/es-cl/blog/...`.
- La raíz `/` **nunca** sirve contenido: siempre redirige (307) al locale detectado.
- `/{locale}` inválido o no soportado → redirige al locale por defecto.

---

## 3. Detección del visitante y redirección

### Señales (en orden de prioridad)
1. **Cookie `NEXT_LOCALE`** — si el usuario ya eligió o fue redirigido antes,
   se respeta siempre (no se vuelve a redirigir). TTL 1 año.
2. **País por IP (geolocalización en el edge):**
   - En **Vercel**: cabecera `x-vercel-ip-country` (o `request.geo.country` en
     middleware). Gratis, sin servicio externo.
   - En **Cloudflare**: cabecera `cf-ipcountry`.
   - Fallback: servicio GeoIP (ipapi/MaxMind) solo si no se despliega en un edge
     que provea el país.
3. **Idioma del navegador:** cabecera `Accept-Language` (p. ej. `pt-BR,pt;q=0.9`).
4. **Default:** `es-419`.

### Algoritmo de resolución (middleware)
```
locale = cookie.NEXT_LOCALE
if (!locale) {
  país   = geo(x-vercel-ip-country)         // CL, AR, BR, ...
  idioma = primaryLanguage(Accept-Language) // es, pt, en
  locale = mapToSupported(país, idioma)     // ver tabla de mapeo
}
if (requestPathNoLocale) redirect 307 → /{locale}{path}
setCookie(NEXT_LOCALE = locale)
```

### Tabla de mapeo país→locale (resumen)
- CL→`es-cl`, AR→`es-ar`, UY→`es-uy`, PE→`es-pe`, CO→`es-co`, MX→`es-mx`,
  BR→`pt-br`, US/CA/GB/…→`en-us`, cualquier otro país hispano→`es-419`,
  resto→`en-us`.
- Si el país es hispano pero el `Accept-Language` es `en`, se respeta país
  (moneda) y se puede ofrecer el idioma en el selector; v1: prioriza país.

### Implementación en Next.js (App Router)
- `middleware.ts` en la raíz con `matcher` que excluye assets y `/api`:
  ```ts
  export const config = {
    matcher: ["/((?!_next|api|.*\\..*).*)"],
  };
  ```
- El middleware **redirige** (no rewrite) a la URL con locale para que la barra de
  direcciones muestre el locale (como Ria) y el SEO sea limpio.
- Importante con `cacheComponents: true` (Next 16): la detección por geo/headers
  es dinámica; el middleware corre por request y las páginas bajo `[lang]` se
  generan con `generateStaticParams` por locale (contenido cacheable) + datos
  dinámicos (tasas) con `revalidate`.

### Selector de país/idioma (ya existe base en Navbar)
- Dropdown en el header con bandera + "Idioma / País".
- Al elegir: setea cookie `NEXT_LOCALE`, navega a la misma ruta en el nuevo locale
  y recarga el contenido.
- Reutiliza `rb-nav-language` / `rb-country` ya presentes en el Navbar, migrándolos
  a la cookie `NEXT_LOCALE`.

---

## 4. Routing y estructura de código (Next.js App Router)

```
middleware.ts                      # geo-detección + redirección + cookie
app/
  [lang]/
    layout.tsx                     # provee locale, <html lang>, hreflang, dict
    page.tsx                       # home
    planner/…                      # (ver nota planner.html)
    destinos/[slug]/page.tsx
    blog/[slug]/page.tsx
    vivir-en-brasil/page.tsx
    partners/page.tsx
  sitemap.ts                       # genera entradas por locale
lib/
  i18n/
    config.ts                      # LOCALES, DEFAULT_LOCALE, mapeo país→locale
    dictionaries/                  # textos de UI por idioma (es, pt, en)
    getDictionary.ts               # carga perezosa del diccionario del locale
    locale.ts                      # helpers: parse, validate, moneda por locale
  prismic.ts                       # cliente Prismic + resolución de lang
```

- `generateStaticParams` en `[lang]` devuelve los 9 locales → prerender por locale.
- **Textos de UI** (botones, labels, navbar, footer): diccionarios JSON por idioma
  (`es`, `pt`, `en`) — las variantes `es-*` usan el diccionario `es`.
- **Contenido editorial**: desde Prismic por `lang` del locale (§5).
- El **planner** (`public/planner.html`, vanilla JS) se internacionaliza en una
  fase aparte: o se migra a una ruta React `/[lang]/planner`, o el HTML lee el
  locale desde la cookie/URL y carga su diccionario + moneda. Recomendado: envolver
  el planner en `/[lang]/planner` y pasarle `?locale=` para su moneda/idioma.

---

## 5. Gestión de contenido geolocalizado con Prismic

### Por qué Prismic
- Soporta **locales** nativos (`es-cl`, `pt-br`, …) y entrega `alternate_languages`
  por documento, con **fallback** al locale maestro.
- Permite a marketing editar home, blog, guías y páginas por país sin tocar código.

### Configuración
- Crear repo Prismic y añadir los locales de la matriz (`npx prismic locale add pt-br`, etc.).
- **Locale maestro:** `es-419` (o `es-cl` si se prefiere un país ancla).
- Custom Types a modelar:
  - `home` (singleton por locale), `page` (vivir-en-brasil, partners, genéricas),
    `blog_post` (reemplaza `lib/posts.ts`), `destination_editorial` (contenido
    editorial que complementa el catálogo de la API: intro, galería, tips),
    `settings`/`navigation` (menú, footer, textos globales).

### Query por locale (API)
- Cliente `@prismicio/client` + `@prismicio/next`.
- Mapear `locale` de la URL → `lang` de Prismic (idénticos en la matriz).
- `client.getByUID("blog_post", uid, { lang })`; `lang: "*"` para listar todas;
  usar `alternate_languages` para construir `hreflang` y el selector.
- **Fallback:** si un documento no está traducido a un locale, mostrar el del
  locale maestro y marcar `hreflang` solo para los realmente traducidos.

### Migración de contenido actual
1. `lib/posts.ts` (6+ posts) → Custom Type `blog_post` en Prismic (empezar en `es`,
   luego `pt-br`/`en-us`).
2. Textos de secciones home (Hero, Soluciones, Pricing, banners) → `home`/`settings`.
3. Editorial de destinos (intro/tips) → `destination_editorial` enlazado por `slug`
   con el catálogo de la API (la API sigue dando lugares/actividades/precios).
4. El catálogo transaccional (destinos/actividades/precios/tasas) **no** va a
   Prismic; se traduce por fases en la base (campos por idioma) si se requiere.

---

## 6. Idioma vs. país: moneda, formato y contenido

- **Idioma** define los textos (es/pt/en) y los diccionarios de UI + contenido Prismic.
- **País** define la **moneda** mostrada y los **formatos** (número, fecha):
  - Reutilizar lo ya construido: `ExchangeRate` (GSI `ratesByMoneda`) y el patrón
    del planner/dashboard que ya convierte BRL → moneda local con la última tasa.
  - `localeToCurrency(locale)` → CLP/ARS/…; `Intl.NumberFormat(localeBCP47)` para
    formato.
- Las páginas de destino y el planner muestran **siempre BRL** + conversión a la
  moneda del locale (ya implementado), ahora derivando la moneda del locale de la
  URL en vez de solo del selector.

---

## 7. SEO y metadatos

- `<html lang="{idioma}">` por locale.
- **`hreflang`**: en `<head>`, un `alternate` por cada locale traducido de la
  página + `x-default` apuntando a `es-419`. Generado desde `alternate_languages`
  de Prismic (contenido) y desde la matriz (rutas fijas).
- **Canonical** por locale.
- **Sitemap**: `app/sitemap.ts` emite una entrada por `{locale} × ruta`
  (destinos, blog, páginas estáticas) con `alternates.languages`.
- **OpenGraph**: `og:locale` y `og:locale:alternate`.
- `robots.txt`: permitir todos los locales; evitar duplicados vía canonical.

---

## 8. Analítica

- Propagar el locale en eventos y UTM (coherente con la estrategia de Instagram:
  `utm_source=instagram&...`), añadiendo `locale` como dimensión.
- Medir: locale detectado vs. elegido, tasa de cambio manual de locale, conversión
  por país (viajes creados por locale).
- No enviar datos personales en parámetros (regla ya vigente).

---

## 9. Fases de implementación

### Fase 0 — Preparación (bajo riesgo)
- Crear `lib/i18n/config.ts` (LOCALES, DEFAULT_LOCALE, mapeos) y helpers.
- Diccionarios base `es`, `pt`, `en` con los textos de UI actuales.
- **Entregable:** utilidades i18n + diccionarios. Sin cambio visible.

### Fase 1 — Routing con `[lang]` + middleware de redirección
- Mover rutas bajo `app/[lang]/`.
- `middleware.ts` con geo (Vercel/Cloudflare) + Accept-Language + cookie.
- Selector de idioma/país en Navbar escribiendo `NEXT_LOCALE`.
- `hreflang`, canonical, `<html lang>` y sitemap por locale.
- **Entregable:** `/es-cl/…` funcionando con redirección automática y manual.

### Fase 2 — Prismic para contenido editorial
- Repo Prismic + custom types + locales.
- Cliente `@prismicio/client` y migración de blog + home + páginas.
- Fallback al locale maestro + `alternate_languages` → hreflang/selector.
- **Entregable:** contenido editable y traducible por marketing.

### Fase 3 — Planner e idioma de catálogo
- Internacionalizar el planner (`/[lang]/planner`): diccionario + moneda por locale.
- (Opcional) traducir campos del catálogo por idioma en la base para `pt-br`/`en-us`.
- **Entregable:** planner multiidioma con moneda por país.

### Fase 4 — Pulido y SEO avanzado
- Revisión de hreflang/x-default, performance del middleware, pruebas E2E por
  locale, QA de formatos de moneda/fecha.

---

## 10. Dependencias

- Hosting con geo en el edge (**Vercel** recomendado: `x-vercel-ip-country`
  gratuito) o **Cloudflare** (`cf-ipcountry`). Si no, servicio GeoIP.
- Cuenta **Prismic** + paquetes `@prismicio/client`, `@prismicio/next`,
  `@prismicio/react`, slice machine (opcional).
- Next.js 16 App Router (ya en uso).

---

## 11. Riesgos y mitigaciones

| Riesgo | Nivel | Mitigación |
|---|---|---|
| Redirección por geo molesta a usuarios/bots | MEDIO | No redirigir si hay cookie; no redirigir a crawlers (respetar bots) ; `x-default` y hreflang correctos |
| `cacheComponents` (Next 16) + headers dinámicos | MEDIO | Middleware dinámico + páginas estáticas por locale con `revalidate`; probar build |
| Geo-IP del edge inexacto | BAJO | Siempre selector manual + cookie que prevalece |
| Mantener 6 variantes `es-*` | MEDIO | Compartir diccionario `es`; variar solo moneda/formato |
| Migración de `lib/posts.ts`/`lib/destinations.ts` a Prismic | MEDIO | Migrar por fases; mantener fallback a datos locales hasta completar |
| El planner es HTML vanilla | MEDIO | Envolver en ruta `/[lang]/planner` y pasar locale; o migrar a React por fases |
| Duplicados SEO por múltiples locales | MEDIO | canonical + hreflang + x-default + sitemap con alternates |

---

## 12. Complejidad estimada

- Fase 0: **Baja** (0.5–1 día)
- Fase 1: **Media-Alta** (3–5 días) — routing + middleware + SEO
- Fase 2: **Alta** (4–7 días) — Prismic + migración de contenido
- Fase 3: **Media** (2–4 días) — planner + catálogo
- Fase 4: **Media** (2–3 días) — QA/SEO

> Total orientativo: ~2–4 semanas de trabajo según cuánto contenido se migre a
> Prismic en v1.

---

## 13. Decisiones abiertas (para confirmar antes de implementar)

1. ¿Hosting final en **Vercel** (geo gratis) o Cloudflare? Define la técnica de geo.
2. ¿Locale maestro `es-419` o `es-cl`?
3. ¿v1 traduce solo UI + editorial (Prismic) dejando el catálogo en español, o
   también se traduce el catálogo a `pt-br`/`en-us`?
4. ¿El planner se migra a React en v1 o se adapta el HTML actual?
5. ¿Qué locales entran en v1 (sugerido: `es-cl`, `es-ar`, `pt-br`, `en-us`) y
   cuáles quedan para v2?
