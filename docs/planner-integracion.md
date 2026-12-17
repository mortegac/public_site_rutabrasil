# Integración web pública ↔ RutaPlanner PWA (WEB-00 a WEB-06)

Especificación: `RutaPlanner_Especificacion_Integracion_Web_Publica_PWA.md`. Rama `feat/planner-integracion` (sin push ni deploy).

## Cómo activar / apagar
- Encendido por defecto. `NEXT_PUBLIC_PLANNER_PWA_HANDOFF=false` (o `0`) **en el build** lo apaga (rollback) (se inlinea): CTAs a la PWA, `/planner` = landing, formulario rápido nuevo.
- Apagado (por defecto, variable ausente): comportamiento previo intacto (`/plannerv2`, `/planner` sirve `public/planner.html`, formulario anterior).
- `NEXT_PUBLIC_PLANNER_ORIGIN` (opcional): origen de la PWA; default `https://planner.rutabrasil.co`. Solo https (http únicamente en localhost); con ruta, query o credenciales se ignora.
- `.env.local` (ignorado por git) tiene el flag en `true` para pruebas. Para prod: definirlo en el entorno de build y redeplegar; rollback = quitarlo y redeplegar.
- Orden de release: PWA compatible con `origen/destino/dias` primero, luego activar el flag.

## Inventario antes / después (WEB-00)
| Elemento | Antes | Después (flag on) |
|---|---|---|
| Navbar "Mi viaje" (desktop y móvil) | `/plannerv2` | `https://planner.rutabrasil.co/` misma pestaña |
| Hero CTA | `/plannerv2` | PWA `/crear` |
| Formulario home | `/plannerv2?desde=<nombre>&destino=<nombre>&dias=` | PWA `/crear?origen=cl&destino=maragogi&dias=7` (valida, errores por campo, sin doble envío) |
| Tarjeta RutaPlanner (Herramientas) | `/plannerv2` | `/planner` ("Conoce RutaPlanner") |
| `/planner` | rewrite a `public/planner.html` (wizard estático) | landing SSG indexable; wizard estático en `/planner.html` (noindex) |
| Guía de destino `/destinos/[slug]` (3 CTAs) | `/plannerv2?destino=<nombre>` | PWA `/crear?destino=<slug>` |
| Blog `/blog/[slug]` | sin CTA | bloque "Descubre RutaPlanner" → `/planner` |
| Sitemap | sin `/planner` | incluye `/planner` |
| `/plannerv2`, `/plannerv3`, `/plannerv4`, `/viaje/[hash]` | vigentes | sin cambios (no se borra ni redirige nada) |

Compatibilidad: enlaces antiguos `/planner#trip=…` y `/planner?desde|destino|dias=…` se reenvían en cliente a `/planner.html` conservando query y hash (borradores y viajes compartidos del wizard estático siguen accesibles; su `localStorage` es del mismo origen). Riesgo: sin JS esos enlaces antiguos muestran la landing.

Rutas que SIGUEN apuntando al wizard legado (decisión pendiente, no están en la matriz): `MyTripSection` ("Comienza a planificar"), `PricingSection`, `/destinos` (banner), `/vivir-en-brasil`, `/partners/afiliados`, `/viaje/[hash]` ("Crear mi viaje gratis"), enlaces `(/plannerv2)` dentro del texto de posts (`lib/posts-*.ts`), tarjeta RutaBudget.

## Archivos
Nuevos: `lib/plannerUrls.ts`, `lib/plannerLinks.ts`, `lib/plannerAnalytics.ts`, `lib/plannerUrls.test.ts`, `tests/fixtures/planner-contract.json`, `components/planner/{PlannerLink,LandingViewTracker}.tsx`, `components/sections/QuickPlannerForm.tsx`, `app/planner/page.tsx`, este documento.
Modificados: `Navbar`, `Hero`, `SolutionsSection`, `TripPlannerForm`, `ui/Button` (exporta estilos), `app/destinos/[slug]/page.tsx`, `app/blog/[slug]/page.tsx`, `app/sitemap.ts`, `next.config.ts` (rewrite condicional + header), `package.json` (`npm test`), `tsconfig.json` (`allowImportingTsExtensions`).

## Contrato
- `origen` ISO2 minúsculas (lista del formulario: ar cl uy py bo pe co ec ve mx es; "Otro país" omite el parámetro), `destino` slug (formato + catálogo estático `ALL_DESTINATIONS` en el formulario), `dias` entero 1–15 (mismo rango que `LIMITS.days` de la PWA). Valores inválidos se descartan, nunca se concatenan.
- Fixture: `tests/fixtures/planner-contract.json` (el de la PWA `tests/fixtures/planner-contract.json` no existía). Casos QA-03, 07, 08, 09, 10. Copiar tal cual al repo PWA.

## Analítica
`dataLayer` de GTM (ya cargado en `app/layout.tsx`). Eventos: `planner_landing_view`, `planner_cta_click` (placement/intent de lista cerrada), `planner_form_submit`, `planner_error` (códigos cerrados). Sin PII ni query. El sitio NO tiene panel de consentimiento (ver `/cookies`); se respetan Global Privacy Control y No Rastrear y se delega el resto a GTM.

## QA verificado (Playwright MCP contra `next dev` en :3011; PWA interceptada, solo se valida la URL de navegación)
- QA-01: "Mi viaje" desktop y menú móvil → `https://planner.rutabrasil.co/`, 1 pestaña.
- QA-02: hero → `https://planner.rutabrasil.co/crear`.
- QA-03: Chile + Maragogi + 7 → `https://planner.rutabrasil.co/crear?origen=cl&destino=maragogi&dias=7`.
- QA-04 (parcial): guía Maragogi enlaza `/crear?destino=maragogi`; la preselección en la PWA depende de PWA.
- QA-05: tarjeta → `/planner` (200, title, H1 único, canonical `https://www.rutabrasil.co/planner`, en `sitemap.xml`, JSON-LD WebPage/WebApplication/FAQPage con FAQ visible).
- QA-06: CTAs de la landing → PWA `/crear`.
- QA-09 (lado web): días 0, -3, 7.5, 99 y vacío bloquean el envío con error en el campo y foco; `npm test` cubre 16, 1e1, 07, etc.
- QA-20 (lado web): landing SSR/canonical/sitemap OK; `/planner.html` con `X-Robots-Tag: noindex`.
- QA-21: foco visible por teclado, sin desbordes a 360 px.
- QA-22: con flag `false` `/planner` sirve el wizard estático y todos los CTAs vuelven a `/plannerv2`.
- Analítica: un `planner_landing_view` por vista, `planner_error` con `invalid_days`, un solo `planner_form_submit` con doble clic.

## Brechas y decisiones pendientes
1. La PWA actual (`plannerPWA/lib/params.ts`) lee `destinationSlug`, `days`, `originCountry`; el contrato de la especificación es `origen/destino/dias`. Hasta que la PWA lo adopte, el prefill no llegará (no activar el flag).
2. La PWA solo reconoce 7 orígenes (+ "Otro país"); el formulario ofrece 11 (Bolivia, Ecuador, Venezuela, España los ignoraría). Decidir lista final.
3. Slugs del formulario salen del catálogo estático; si el backend difiere, la PWA los descarta con aviso.
4. Sin panel de consentimiento (QA-19 no verificable de punta a punta); requiere Consent Mode en GTM.
5. Contenido de la landing: beneficios limitados a lo verificable en la PWA (itinerario editable, presupuesto estimado, guardado local). Offline, clima y "Mi viaje" persistente no se prometen; PWA marcada "sin desplegar" en su README. Validar copy y el ejemplo de Maragogi con negocio.
6. E2E automatizado (spec Playwright) no está en el repo: Playwright no es dependencia; la verificación fue con Playwright MCP. Pendiente decidir si se añade `@playwright/test`.
7. `npm run lint` ya tenía 8 errores previos (Navbar, BrazilTeaser, BlogPageClient, etc.); los archivos nuevos no añaden ninguno.
8. QA-11..19 son responsabilidad de la PWA.
