export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Destinos" | "Guías" | "Playas" | "Tips";
  readTime: number;
  publishedAt: string;
  heroImage: string;
  galleryImages: string[];
  body: string;
}

import { CHECKLIST_POSTS } from "./posts-checklist";
import { RIO_POSTS } from "./posts-rio";
import { RIO_POSTS_2 } from "./posts-rio-2";
import { TRAMITE_POSTS } from "./posts-tramites";
import { VIVIR_POSTS } from "./posts-vivir";
import { withRelated } from "./posts-rio-related";

// Verified Unsplash CDN URLs for Florianópolis locations (all HTTP 200 confirmed)
const U = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80`;

const IMGS = {
  lagoa:        U("1562944278-7a784be568da"),        // Lagoa da Conceição
  lagoinha:     U("1601826387819-231bf0c7d477"),      // Lagoinha do Leste
  barra:        U("1576642687554-b18584bef98c"),      // Barra da Lagoa
  joaquina:     U("1565574416923-bd4bec527c6f"),      // Praia da Joaquina / dunas
  santoAntonio: U("1569626919652-2739b4fd219f"),      // Santo Antônio de Lisboa
  hercilio:     U("1743776868624-4995ac2690ee"),      // Ponte Hercílio Luz
  morro:        U("1760019746588-6d0cd7552792"),      // Morro da Cruz
  jurere:       U("1562456461-9d71ab7c5330"),         // Jurerê Internacional
  armacao:      U("1778332642782-90c3fcf235b0"),      // Armação beach
  campeche:     U("1706822065934-f0e058f25075"),      // Campeche / Ilha do Campeche
  canasvieiras: U("1571165865927-52fa0722aebb"),      // Canasvieiras
  fishing:      U("1760019985787-1626b9d40274"),      // Ribeirão da Ilha / fishing village
  forte:        U("1705669374537-672fa3cb3207"),      // Forte São José da Ponta Grossa
  praiaMole:    U("1615472754517-0c225d6f6aa6"),      // Praia Mole / Campeche area
  highway:      U("1666868224966-455d7e9d5926"),      // Open scenic highway
  roadtrip:     U("1585933654851-820691b3740f"),      // Road trip / car travel
  // Hero sizes (1400px wide)
  lagoa1400:    U("1562944278-7a784be568da", 1400),
  hercilio1400: U("1743776868624-4995ac2690ee", 1400),
  jurere1400:   U("1562456461-9d71ab7c5330", 1400),
  joaquina1400: U("1565574416923-bd4bec527c6f", 1400),
};

// Local optimized images (vibrance-enhanced, web-ready)
const LOCAL = {
  floripaHero:  "/images/floripa-hero.jpg",          // 1400×700, cropped aerial
  lagoaSection: "/images/lagoa-conceicao.jpg",       // 900px, Lagoa da Conceição
  costaSection:    "/images/costa-da-lagoa.jpg",     // 900px, Costa da Lagoa / Barra da Lagoa
  sandboard:       "/images/sandboard-joaquina.jpg", // 900px, Dunas de Joaquina sandboarding
  santoAntonio:    "/images/santo-antonio.jpg",      // 900px, Santo Antônio de Lisboa
  rinconesHero:    "/images/rincones-hero.jpg",      // 1400×700, hero 10 rincones post
  playasHero:      "/images/playas-hero.jpg",        // 1400×700, hero playas post
  autoHero:        "/images/auto-hero.jpg",          // 1400×700, señalética Floripa road signs
  autoTunel:       "/images/auto-tunel.jpg",         // 900px, tunnel BR101 sul
  gallery: Array.from({ length: 12 }, (_, i) =>
    `/images/lagoa/g${String(i + 1).padStart(2, "0")}.jpg`
  ),
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "florianopolis-isla-de-la-magia",
    title: "Florianópolis: La isla de la magia que nadie te cuenta",
    excerpt:
      "Florianópolis tiene 42 playas, ostras más frescas que el mar y un tráfico en enero que te va a hacer replantear tus decisiones de vida. La guía honesta que necesitabas.",
    category: "Destinos",
    readTime: 5,
    publishedAt: "2026-11-28",
    heroImage: LOCAL.floripaHero,
    galleryImages: LOCAL.gallery,
    body: `# Florianópolis: La isla de la magia que nadie te cuenta

Hay ciudades que te enamoran despacio y ciudades que te agarran del cuello desde el avión. Florianópolis es de las segundas. Mientras desciendes sobre el aeropuerto Hercílio Luz ves el puente colgante más grande de Brasil cruzando la bahía, el Atlántico de un lado, una laguna de agua salada del otro, y una isla entera que parece diseñada por alguien que no pudo decidir si quería hacer una ciudad o un parque nacional. Y eligió las dos cosas.

Los florianopolitanos la llaman *Ilha da Magia* — la Isla de la Magia — y no es marketing turístico. Es que el lugar genuinamente te desorienta. En menos de 30 minutos de auto puedes pasar de una aldea colonial azoriana del siglo XVIII a una playa con olas para campeonatos mundiales de surf, de ahí a un restaurante con ostras recién sacadas del mar, y cerrar la noche en un bar a la orilla de una laguna escuchando samba en vivo.

## El número que lo dice todo
![Canasvieiras, Florianópolis — aguas transparentes de la bahía norte](${IMGS.canasvieiras})

42 playas en 675 kilómetros cuadrados. No hay otra ciudad en Brasil que concentre tanta diversidad costera en tan poco espacio. Playas de agua mansa para familias, rompientes para surfistas serios, calas sin infraestructura a las que solo se llega caminando una hora por selva, playas de dunas donde puedes hacer sandboarding, playas en bahías abrigadas donde el agua llega a 26 grados en febrero.

La clave está en saber cuál quieres, porque ir a Florianópolis y quedarse en la primera playa que encuentras es como ir a París y no salir del aeropuerto.

## El vibe
![Lagoa da Conceição — el corazón social de la isla](${LOCAL.lagoaSection})

Florianópolis es una ciudad universitaria que aprendió a comportarse como destino turístico sin perder del todo su identidad. Los florianopolitanos —los *manezinhos*, como se llaman a sí mismos con orgullo— son descendientes de colonos azorianos del siglo XVIII y tienen esa combinación poco común de relajación de pescadores con la sofisticación de una capital de estado.

El ritmo es de surf, açaí y caipirinhas. La Lagoa da Conceição es el corazón social de la isla: restaurantes con vista al agua, bares donde la noche arranca a las 10 y termina cuando quiere, y una mezcla de locales, argentinos, alemanes del sur de Brasil y nómadas digitales que hace que la conversación en cualquier mesa sea, como mínimo, interesante.

## Cuándo ir (esto es importante)

La respuesta correcta no es "en verano". La respuesta correcta es: **depende de lo que quieres vivir**.

**Diciembre–Febrero**: el agua está a 25-26°C, las playas están vivas, la vida nocturna en Jurerê y la Lagoa llega a su punto más intenso. También es cuando la isla recibe cientos de miles de turistas del Cono Sur al mismo tiempo, la SC-401 registró 136.000 vehículos en un solo día el 1° de enero de 2026, y los precios se duplican. Si vas en enero, reserva todo con 3 a 6 meses de anticipación.

**Marzo–Abril**: este es el sweet spot que nadie te dice. El agua sigue caliente (22-24°C), las multitudes se van, los precios bajan 30-50%, el tráfico vuelve a la normalidad y los locales recuperan sus playas.

**Noviembre**: otro momento dorado. Pre-temporada, precios razonables, playas calientes sin el caos de diciembre.

**Mayo–Septiembre**: para surfers (las mejores olas llegan en invierno), kiters, mochileros con presupuesto ajustado. El agua baja a 17-18°C.

## Lo que no te van a contar en las guías brillantes
![Ponte Hercílio Luz iluminada — el ícono de Florianópolis](${IMGS.hercilio})

Florianópolis tiene sus contradicciones. Las mismas playas que son espectaculares en abril se convierten en pesadillas logísticas en enero. El sistema de buses es, para ponerlo gentilmente, una obra en progreso permanente: casi todas las líneas pasan por el terminal central, así que ir de una playa a otra en bus puede llevarte el doble del tiempo que a pie.

Los precios en temporada son reales. Un açaí de 500 gramos que cuesta R$15 en abril sube a R$35 en enero en la misma esquina. Las corrientes en las playas del este (Praia Mole, Joaquina) son peligrosas: son *playas de tombo*, donde la profundidad aumenta abruptamente cerca de la orilla.

Pero ninguna de esas cosas es una razón para no ir. Son razones para ir en el momento correcto, con las expectativas correctas. Y cuando llegás en un martes de abril con el agua a 23°C, sin cola en el restaurante de ostras de Ribeirão da Ilha, mirando el puente Hercílio Luz iluminado sobre la bahía mientras tomás una caipirinha que te costó lo que un café en Buenos Aires, entendés exactamente por qué la llaman la Isla de la Magia.`,
  },
  {
    slug: "10-rincones-de-floripa-sin-palabras",
    title: "Los 10 rincones de Florianópolis que te van a dejar sin palabras",
    excerpt:
      "Desde una aldea azoriana con ostras a R$15 la docena hasta el puente colgante más grande de Brasil. Los spots concretos, sin filtros de brochure.",
    category: "Destinos",
    readTime: 7,
    publishedAt: "2026-11-25",
    heroImage: LOCAL.rinconesHero,
    galleryImages: [
      IMGS.joaquina,
      IMGS.lagoinha,
      IMGS.santoAntonio,
      IMGS.hercilio,
      IMGS.morro,
    ],
    body: `# Los 10 rincones de Florianópolis que te van a dejar sin palabras

Una isla con 42 playas tiene el problema opuesto al del resto del mundo: el problema no es encontrar algo para hacer, sino elegir qué dejar afuera. Esta es la lista que armamos — no de los lugares más instagrameados, sino de los que genuinamente justifican el vuelo.

---

## 1. Lagoa da Conceição — El corazón de la isla
![Lagoa da Conceição, Florianópolis — laguna de agua salada en el centro de la isla](${LOCAL.lagoaSection})

No es una playa. Es una laguna de agua salada de 20 kilómetros cuadrados en el centro geográfico de la isla, rodeada de dunas y Mata Atlántica, con un barrio entero construido a su orilla que concentra lo mejor de la vida social florianopolitana. En la Lagoa están los mejores bares, los mejores restaurantes, los mejores atardeceres y la mayor concentración de windsurf y kitesurf de todo el sur de Brasil.

Pero lo que hace a la Lagoa irreemplazable es una sola cosa: desde los embarcaderos parten botes hacia **Costa da Lagoa**, un pueblo sin caminos al que solo se llega por agua. No hay rutas, no hay autos, solo una aldea de pescadores entre la selva y el agua. Los restaurantes sirven camarones recién pescados y caipirinhas a orillas del canal.

---

## 2. Ribeirão da Ilha — Ostras y tiempo detenido
![Ribeirão da Ilha, Florianópolis — pueblo de pescadores y cultivos de ostras](${IMGS.fishing})

Ubicado en el extremo sur de la isla, Ribeirão da Ilha produce más del 90% de las mejores ostras del país. La Rodovia Baldicero Filomeno tiene una fila de restaurantes donde las ostras vienen directamente de los cultivos en la bahía. El precio fuera de temporada: R$15–R$25 la docena.

Además de la comida, es uno de los pocos lugares de Florianópolis donde todavía se puede ver la herencia azoriana intacta: casas coloniales del siglo XVIII, calles de adoquines, la **Igreja de Nossa Senhora da Lapa** (1806) construida con cal y aceite de ballena.

---

## 3. Lagoinha do Leste — La playa que hay que ganarse
![Lagoinha do Leste, Florianópolis — la playa más remota y espectacular de la isla](${IMGS.lagoinha})

No hay camino de acceso. No hay quioscos, no hay estacionamiento, no hay señal de celular. Para llegar hay que caminar dos horas por selva o tomar un bote. Del otro lado: una playa pequeña, verde intensa, agua cristalina, sin una sola construcción en el horizonte.

**Advertencia importante**: las corrientes son peligrosas. Lagoinha es para sentarse en la arena y mirar, no para nadar. Ir con sol, llevar agua y snacks, y volver antes de que oscurezca.

---

## 4. Forte de São José da Ponta Grossa — 1740 y contando
![Forte de São José da Ponta Grossa, Florianópolis — fortaleza colonial del siglo XVIII](${IMGS.forte})

Construido por los portugueses en 1740, este fuerte tiene vistas directas sobre la Baía Norte. Dentro del complejo hay una capilla original, la casa del comandante restaurada, y —esto es lo que a nadie le parece real hasta que lo ve— una señora que enseña encaje de bolillos (*renda de bilro*) a la sombra de un cañón del siglo XVIII. Florianópolis es así.

---

## 5. Barra da Lagoa — El pueblo que el turismo olvidó (por ahora)
![Barra da Lagoa / Costa da Lagoa, Florianópolis — canales y pueblo de pescadores](${LOCAL.costaSection})

Un pueblo de pescadores con canales, puentes de madera y una atmósfera que recuerda más a los pueblos del interior que a un destino turístico. Tiene hostels económicos, una playa que mezcla surfistas con familias locales jugando vóley, y la **Trilha do Gravatá**: 30 minutos de caminata por el bosque que lleva a pozas naturales en el río.

Los precios son notablemente más bajos que en las zonas de moda, la comida es buena y la vibra es auténtica sin ser folclórica.

---

## 6. Las Dunas de Joaquina — Sandboarding incluido
![Sandboarding en las dunas de Joaquina, Florianópolis](${LOCAL.sandboard})

Praia da Joaquina tiene tres cosas que justifican el viaje: olas para campeonato mundial de surf (la WSL la usó como sede de competencias), dunas de arena que suben varios metros sobre el nivel de la playa, y la opción de alquilar una tabla de sandboarding y bajar esas dunas a toda velocidad. Uno de los pocos lugares del mundo donde puedes surfear el mar y la arena en el mismo día.

---

## 7. Santo Antônio de Lisboa — Atardeceres con historia
![Santo Antônio de Lisboa, Florianópolis — iglesia azoriana del siglo XVIII](${LOCAL.santoAntonio})

A 15 kilómetros al norte del centro, sobre la Baía Norte, está este pequeño pueblito azoriano fundado entre 1748 y 1754. No tiene playa de surf. Tiene barcos de pesca pintados de colores, una iglesia del siglo XVIII y los atardeceres más lindos de la isla: al mirar hacia el oeste ves el sol bajar exactamente detrás del puente Hercílio Luz.

---

## 8. Ilha do Campeche — Agua de Caribe en el Atlántico Sur
![Praia do Campeche, Florianópolis — aguas turquesas y arena blanca](${IMGS.campeche})

Hay que tomar una lancha desde Praia do Campeche (20 minutos). Lo que encuentras del otro lado es una reserva ecológica con agua turquesa que parece Caribe, arena blanca, petroglifos de la cultura Guaraní de más de 2.000 años, y un número limitado de visitantes diarios para preservar el ecosistema.

---

## 9. Centro Histórico + Puente Hercílio Luz
![Ponte Hercílio Luz, Florianópolis — el puente colgante más grande de Brasil](${IMGS.hercilio})

El **Mercado Público** de 1898 donde se venden mariscos y se toman caipirinhas desde las 10 de la mañana, el **Palácio Cruz e Sousa** del siglo XVIII, la higuera centenaria de 1871 en la Praça XV de Novembro.

Y el **Puente Hercílio Luz**: inaugurado en 1926, el puente colgante más largo de Brasil estuvo cerrado al tráfico desde 1982 y reabrió para peatones en 2019 después de una restauración de décadas. Los fines de semana hay eventos en el puente.

---

## 10. Morro da Cruz — La vista que lo resume todo
![Morro da Cruz, Florianópolis — mirador con vista de 360° sobre la isla](${IMGS.morro})

A 235 metros sobre el nivel del mar, el Morro da Cruz es el mirador más alto de la isla. Desde arriba se ve el centro, los dos puentes, la Baía Norte, la Baía Sul, el continente, y si el día está claro, hasta las primeras dunas de la costa este. Es el lugar desde donde Florianópolis te muestra lo que es de una sola vez.`,
  },
  {
    slug: "guia-practica-primera-vez-florianopolis",
    title: "Guía práctica para tu primera vez en Florianópolis",
    excerpt:
      "Cómo llegar desde Buenos Aires, dónde quedarte según tu vibe y por qué sin auto estás medio perdido. Todo lo que necesitas saber antes de hacer la maleta.",
    category: "Guías",
    readTime: 6,
    publishedAt: "2026-11-20",
    heroImage: IMGS.hercilio1400,
    galleryImages: [
      IMGS.jurere,
      IMGS.lagoa,
      IMGS.canasvieiras,
      IMGS.armacao,
      IMGS.barra,
    ],
    body: `# Guía práctica para tu primera vez en Florianópolis

Florianópolis es una de esas ciudades que se visita mejor cuando llegás sabiendo qué esperar. No porque sea complicada —no lo es— sino porque las decisiones que tomás antes de llegar (cuándo ir, dónde quedarte, si alquilás auto o no) determinan en gran medida si vas a tener una experiencia increíble o una de "bueno, no fue tan especial".

---

## Cómo llegar

### Desde Buenos Aires

La opción más directa: vuelo a Florianópolis desde Aeroparque (AEP) o Ezeiza (EZE). Duración aproximada: 2 horas 30 minutos. Aerolíneas Argentinas y LATAM operan esta ruta; JetSMART tiene opciones low-cost. Precios en temporada baja: desde USD 130 ida. En enero: puedes pagar USD 400–750 o más si compras tarde.

**En bus**: Flecha Bus desde Retiro conecta con Florianópolis, con trasbordo en la frontera Paso de los Libres–Uruguaiana. Duración: 27-30 horas. Costo: USD 75–170. Los buses de larga distancia en el sur de Brasil son cómodos (asientos reclinables, wifi, aire). Es una opción real si tienes tiempo.

### Desde Santiago de Chile

LATAM opera la ruta con escala habitual en São Paulo/Guarulhos. Duración total: alrededor de 4 horas de vuelo más el tiempo de conexión.

---

## Dónde quedarte: la guía honesta por zona

### Norte: Canasvieiras, Ingleses, Jurerê
![Jurerê Internacional, Florianópolis — playa de aguas calmadas en la bahía norte](${IMGS.jurere})

**Canasvieiras** es la opción clásica para familias y grupos del Cono Sur. Agua calmada, buena infraestructura. Desventaja: en enero es literalmente un resort de playa masivo con la SC-401 colapsada en ambas direcciones.

**Jurerê Internacional** es el lujo made in Brazil: clubes de playa con piletas, DJs internacionales, champagne. Los precios son reales: cover en los clubes R$180–250, habitaciones desde R$500 la noche. **Jurerê Tradicional** (el barrio vecino más antiguo) tiene la misma playa a 40–50% menos.

### Centro: Lagoa da Conceição
![Lagoa da Conceição — la mejor base para explorar la isla](${IMGS.lagoa})

La mejor base para la mayoría de los viajeros. Está en el centro geográfico de la isla, a 15–20 minutos en auto de las playas del este y del norte. Tiene el mejor ecosistema gastronómico de la isla, coworkings y kitesurf en la laguna. Hostel dorm: R$70–120. Pousada doble: R$180–300.

### Sur: Campeche, Armação, Pântano do Sul
![Armação, Florianópolis — playa tranquila en el sur de la isla](${IMGS.armacao})

El sur de la isla es otro país. Menos turismo, calles sin pavimento en partes, playas de surf con carácter serio, vida local intacta. Los precios son los más bajos de la isla. La contra: se necesita auto o moto sí o sí.

---

## Moverse por la isla

Este es el punto donde mucha gente se frustra si no viene preparada.

**Uber y 99** funcionan bien en las zonas principales. Un viaje dentro de la isla cuesta USD 5–12. Es la solución ideal para las noches. En zona sur la disponibilidad cae notablemente.

**Auto alquilado**: prácticamente obligatorio si quieres explorar. Sin auto, el radio de acción queda muy limitado. El sistema de buses convierte un viaje de 30 minutos en uno de 90. Precio del alquiler: R$80–120 por día (~USD 15–25).

**El tráfico de verano no es un mito**. La SC-401, la única arteria que conecta el centro con las playas del norte, registró 136.000 vehículos en un solo día el 1° de enero de 2026. En temporada, ir del centro a Canasvieiras puede tomar 1h30–2h. La regla de oro: salir antes de las 8am o después de las 20h.

---

## Presupuesto orientativo

| Categoría | Mochilero (BRL) | Viajero medio (BRL) | Cómodo (BRL) |
|---|---|---|---|
| Alojamiento/noche | R$70–120 | R$200–400 | R$500+ |
| Comida/día | R$50–80 | R$100–180 | R$200–400 |
| Transporte/día | R$10–30 | R$30–80 | R$80–150 |
| **Total estimado/día** | **R$130–230** | **R$330–660** | **R$780+** |

*Precios de temporada baja/media. En enero: multiplicar por 1.5–2 en casi todo.*

---

## Tips que nadie te dice

- **Las corrientes de Praia Mole y Joaquina son peligrosas.** No son playas para bañarse si no sabes leer las olas. Puedes disfrutarlas perfectamente sin meterte al agua.
- **Pix y tarjetas** funcionan en casi todos lados. Algunos lugares remotos del sur solo aceptan efectivo. Llevar siempre R$100–200 en billetes.
- **El sol del mediodía en enero** es un tema serio: SPF 50, sombrero, hidratación. Las quemaduras en 20 minutos son reales y abundantes.
- **La pousada típica florianopolitana** no es un hotel con recepción 24hs. Muchas son manejadas por familias. Coordinar llegada tarde con anticipación.`,
  },
  {
    slug: "playas-de-floripa-cual-es-la-tuya",
    title: "Las playas de Florianópolis: cuál es la tuya según cómo viajes",
    excerpt:
      "42 playas en una isla. Algunas para champagne y DJs, otras para caminar dos horas por la selva antes de ver a alguien. La guía para elegir la tuya sin equivocarte.",
    category: "Playas",
    readTime: 5,
    publishedAt: "2026-11-15",
    heroImage: LOCAL.playasHero,
    galleryImages: [
      IMGS.jurere,
      IMGS.canasvieiras,
      IMGS.barra,
      IMGS.lagoinha,
      IMGS.armacao,
    ],
    body: `# Las playas de Florianópolis: cuál es la tuya según cómo viajes

42 playas. No es una metáfora ni un número redondeado — son 42 playas efectivas, con caracteres tan distintos entre sí que decir "voy a la playa en Florianópolis" sin especificar cuál es como decir "voy a comer en Buenos Aires" sin decir dónde.

La lógica sigue un mapa claro: el norte tiene bahías abrigadas con agua calmada, perfectas para familias. El este tiene el Atlántico abierto con olas reales y la escena social más activa. El sur tiene las playas más salvajes. El oeste da a la bahía interior, calmado y colonial.

---

## Si viajás a juntarte y ser visto: Jurerê Internacional
![Jurerê Internacional, Florianópolis — la playa más exclusiva de la isla](${IMGS.jurere})

Hagamos las cosas claras desde el principio: Jurerê Internacional no es una playa. Es un estilo de vida que usa el mar como decorado. Tiene **P12**, uno de los clubes de playa más grandes de Brasil, con piletas, DJs de la tarde a la madrugada, cabanas y un código de vestimenta implícito que todos entienden sin que nadie lo diga.

**Para quién**: el que viene a Florianópolis a ver y a que lo vean, con billetera disponible.

**Contra real**: la playa tiene literalmente 2 metros de ancho en marea alta. La arena es el pretexto, no el producto.

---

## Si viajás a surfear (en serio): Joaquina y Praia Mole
![Praia da Joaquina, Florianópolis — olas de campeonato y dunas únicas](${IMGS.joaquina})

**Joaquina** es la playa de surf institucional de Florianópolis. Sede de competencias de la WSL, 3 kilómetros de rompiente, olas de 1 a 3 metros en buenos swells. Las dunas a su costado tienen iluminación nocturna, así que si las olas están andando a las 7 de la tarde, seguís surfando.

**Praia Mole** es más corta y más hollow. Las corrientes son potentes — el Cuerpo de Bomberos la clasifica como la playa más peligrosa de Florianópolis para nadadores inexpertos. El surf es espectacular. No es una playa para turistas que quieren meterse al agua sin saber lo que hacen.

Praia Mole tiene también la escena más intensa de Florianópolis después del agua: el sector derecho tiene bares con música hasta tarde, el sector izquierdo es el punto de encuentro LGBT más visible de la isla.

---

## Si viajás en familia con chicos: Canasvieiras o Ingleses
![Canasvieiras, Florianópolis — aguas calmadas perfectas para familias](${IMGS.canasvieiras})

El norte de la isla tiene lo que las familias necesitan: agua calmada, profundidad gradual, infraestructura completa. **Canasvieiras** es el polo histórico del turismo argentino en Florianópolis. El agua llega a 26°C en febrero, es transparente y queda de rodillas a 50 metros de la orilla.

**Ingleses** es más grande, más barata y ligeramente menos saturada. El extremo norte tiene algo de surf los días de viento, que da a los adolescentes algo que hacer.

---

## Si viajás buscando lo auténtico: Barra da Lagoa y Armação
![Barra da Lagoa, Florianópolis — canales y pescadores en el sur de la isla](${IMGS.barra})

**Barra da Lagoa** tiene lo que los viajeros con más viajes a la espalda suelen buscar: una identidad propia que el turismo todavía no borró. Canales, puentes de madera, botes de pesca, senderos a pozas naturales.

**Armação** en el sur es más tranquila aún. Un pueblo pesquero con una iglesia del siglo XVIII y restaurantes de pescado fresco directamente en la playa. La temporada de ballenas jorobadas (julio–noviembre) desde el Morro das Pedras cercano es un bonus que muy pocos turistas conocen.

---

## Si viajás a conquistar el lugar más difícil: Lagoinha do Leste
![Lagoinha do Leste, Florianópolis — la playa más remota de la isla, solo accesible a pie](${IMGS.lagoinha})

La promesa: la playa más bonita de Florianópolis, sin discusión para la mayoría de los que la conocen.

La condición: hay que ganársela. Dos horas de trekking desde Pântano do Sul o Matadeiro, por selva, con subidas. Del otro lado: una playa pequeña con agua verde intensa, sin kioscos, sin infraestructura, sin señal.

Las corrientes son fuertes — no es playa para nadar. Es playa para sentarse, comer lo que trajiste y recordar que el mundo tiene lugares así.

---

## Tabla resumen rápida

| Playa | Vibe | Agua | Dificultad de acceso | Precio zona |
|---|---|---|---|---|
| Jurerê Internacional | Lujo / be seen | Calmada (bahía) | Fácil | Alto |
| Canasvieiras | Familiar / argentina | Calmada (bahía) | Fácil | Medio |
| Ingleses | Familiar / económica | Calmada | Fácil | Bajo–Medio |
| Praia Mole | Surf / LGBT / social | Bravo (corrientes) | Medio | Medio |
| Joaquina | Surf / dunas | Bravo (competencia) | Medio | Medio |
| Barra da Lagoa | Auténtica / pescadores | Mixta | Fácil | Bajo |
| Campeche | Surf / ecológica | Bravo | Fácil (auto) | Bajo |
| Armação | Tranquila / local | Mixta | Fácil (auto) | Bajo |
| Lagoinha do Leste | Remota / espectacular | Bravo (peligrosa) | Difícil (trekking) | — |

La regla general: a más difícil de llegar, más vale la pena cuando llegás.`,
  },
  {
    slug: "brasil-en-auto-guia-florianopolis",
    title: "Brasil en auto: guía completa para llegar a Florianópolis",
    excerpt:
      "Desde los papeles que necesitas hasta los pasos fronterizos, las reglas de tránsito en Brasil y los consejos de quienes ya hicieron el recorrido. Todo lo que necesitas saber antes de arrancar.",
    category: "Guías",
    readTime: 7,
    publishedAt: "2026-11-28",
    heroImage: LOCAL.autoHero,
    galleryImages: [],
    body: `Florianópolis queda a unos 1.800 km de Buenos Aires, 1.500 de Rosario y algo más de 2.000 de Córdoba. No es un viaje corto, pero tampoco es imposible. Y si lo organizas bien, puede ser una de las mejores partes de las vacaciones.

Esta guía reúne todo lo que necesitas saber antes de salir: qué papeles llevar, por dónde cruzar la frontera, cómo manejar dentro de Brasil y algunos consejos de quienes ya hicieron ese recorrido más de una vez.

## ¿Desde dónde salgo y cuánto hay?

Antes de hablar de rutas, una referencia rápida. Estas son las distancias aproximadas en auto desde las principales ciudades del continente hasta Florianópolis:

| País | Ciudad | Distancia aprox. | Tiempo estimado (sin escalas) |
|---|---|---|---|
| **Argentina** | Buenos Aires | 1.800 km | 18–20 h |
| **Argentina** | Rosario | 1.500 km | 15–17 h |
| **Argentina** | Córdoba | 2.050 km | 20–22 h |
| **Uruguay** | Montevideo | 1.650 km | 17–19 h |
| **Paraguay** | Asunción | 1.550 km | 16–18 h |
| **Bolivia** | Santa Cruz de la Sierra | 2.900 km | 30–34 h |
| **Chile** | Santiago | 2.400 km | 24–27 h |
| **Perú** | Lima | 5.800 km | 60–65 h |
| **Colombia** | Bogotá | 7.200 km | 75–80 h |
| **Venezuela** | Caracas | 7.800 km | 80–90 h |

Los tiempos son orientativos y no incluyen paradas, descansos ni trámites en frontera. Para viajes de más de 2.000 km, dividir en etapas es prácticamente obligatorio.

## ¿Por qué ir en auto?

Florianópolis tiene **más de 42 playas** y cada una tiene su propio perfil: tranquilas para familias, con olas grandes para surfistas, con restaurantes y vida nocturna, o casi desiertas. La isla mide unos 54 km de largo y viven en ella medio millón de personas.

Según el Índice de Desarrollo Humano de la ONU, es la ciudad con mejor calidad de vida de todo Brasil.

Ir en auto tiene una ventaja concreta: **reduce bastante el costo total del viaje**. Sin pasajes de avión ni maletas facturadas, el auto es la opción más económica para familias y grupos. La distancia total ronda los 3.600 km entre ida y vuelta, lo que equivale a unos 400 litros de combustible.

Y hay algo más: muchos viajeros dicen que el viaje en sí tiene valor propio. Paisajes que cambian, ciudades desconocidas, paradas en lugares que no estaban en el plan. Las vacaciones empiezan cuando cierras el maletero.

## Documentación para salir

Antes de revisar el aceite, asegúrate de tener todos estos documentos:

- **DNI vigente** de todos los pasajeros.
- **Menores de edad:** necesitan documentación que acredite la filiación (los DNI nuevos ya la incluyen; con los anteriores hay que llevar partida de nacimiento o libreta de familia). Si viajan con un solo padre o con adultos que no son sus padres, necesitan **autorización notarial** para salir del país.
- **Licencia de conducir** vigente.
- **Seguro internacional** con cobertura en Brasil.
- **Copia del título del vehículo.**
- **Cédula verde.**
- **Cédula azul** (o permiso ante notario) si el dueño del vehículo no viaja.
- **Cristales grabados** con la patente y el número VIN — es un requisito para salir de Argentina.

![Señalética en Florianópolis: Norte da Ilha, Lagoa da Conceição, Jurerê, Canasvieiras](/images/auto-hero.jpg)

## Los tres pasos fronterizos más usados

| Cruce | Km aprox. | Observaciones |
|---|---|---|
| **Paso de los Libres – Uruguayana** | 1.742 | El más transitado. Mejor infraestructura y más servicios en el camino. |
| **Colón – Paysandú – Rivera** | 1.581 | El más corto: ahorra unos 160 km cruzando Uruguay en diagonal. La Ruta 26 uruguaya fue renovada. Pocas estaciones de servicio — conviene cargar combustible antes de entrar a Uruguay. |
| **Santo Tomé – São Borja** | 1.990 | Más usada desde el norte. Pasa por zonas con cascadas y reservas naturales interesantes. |

La recomendación general: **Paso de los Libres – Uruguayana** si priorizas comodidad. Si quieres recorrer menos kilómetros y viajas entre semana, el cruce por Uruguay puede ser una buena alternativa.

![Carretera escénica — autopista en el sur de Brasil rumbo a Florianópolis](https://images.unsplash.com/photo-1666868224966-455d7e9d5926?w=900&q=80)

## Circular dentro de Brasil: lo que necesitas saber

Los requisitos de tránsito son similares a los de Argentina:

- Licencia de conducir vigente.
- DNI o cédula de identidad.
- Cédula verde del vehículo.
- Seguro del vehículo.
- Revisión técnica, si corresponde según la jurisdicción.
- Cédula amarilla si el vehículo tiene GNC.
- Poder o cédula azul si conduces un vehículo que no es tuyo.

**Reglas que no se negocian:**
- **Tolerancia cero al alcohol.** Sin excepciones.
- Los menores de 7 años deben ir en el asiento trasero con silla de seguridad.
- **Prohibido manejar con ojotas o sandalias** sin talonera — es infracción con multa.

### Velocidades máximas

**En rutas:**
- Autos, camionetas y motos: 110 km/h
- Buses: 90 km/h
- Otros vehículos: 80 km/h

**En ciudades:**
- Vías rápidas: 80 km/h
- Arteriales: 60 km/h
- Calles locales: 30 km/h

Ojo con los radares: hay muchos fijos en la ruta y en temporada alta también móviles. La mayoría de las multas que reciben los extranjeros en Brasil son por exceso de velocidad. **El vehículo no puede salir del país hasta que estén todas las multas pagadas.**

![Recorrido en auto por Brasil — kilómetros de ruta con paisaje verde del sur](https://images.unsplash.com/photo-1585933654851-820691b3740f?w=900&q=80)

## Consejos para el recorrido

**Divide el viaje en dos días.** El primero conviene hacerlo más largo (unos 900 km o más si puedes), para que el segundo sea más tranquilo. Reserva el alojamiento con anticipación, especialmente en temporada alta.

**El tramo más difícil** son los primeros 300 km desde São Gabriel hacia Florianópolis: un carril por sentido con mucho tráfico de camiones. Se necesita paciencia.

**La BR101** nace cerca de Porto Alegre y conecta directo con Florianópolis en unos 430 km de autopista bien mantenida. Un puente en la zona de Laguna eliminó una espera que antes podía durar hasta tres horas.

**En la ruta no hay zonas de descanso** en las banquinas — son muy angostas. Las estaciones de servicio funcionan como área de pausa. Si tu vehículo usa GNC, busca "Postos de GNV".

**Lleva reales en efectivo** para los peajes y cualquier imprevisto. Las tarjetas funcionan en la mayoría de los lugares, pero no en todos los peajes.

![Túnel de acceso en la BR101 — parte del trayecto final hacia Florianópolis](/images/auto-tunel.jpg)

## Checklist rápido antes de salir

**Documentación:**
- DNI de todos los pasajeros
- Autorización notarial de menores (si corresponde)
- Licencia de conducir
- Seguro internacional con cobertura en Brasil
- Copia del título del vehículo
- Cédula verde (y azul si no viaja el titular)
- Cristales grabados con patente y VIN

**Para circular en Brasil:**
- Verificar requisitos sanitarios vigentes antes de salir
- Reales en efectivo para peajes
- Sillas de seguridad para menores de 7 años
- Calzado con talonera para manejar
- Alojamiento reservado para la noche intermedia

Florianópolis espera al final del camino. Con los papeles en orden y el trayecto bien planificado, llegar hasta allá es ya parte de la experiencia.`,
  },
  {
    slug: "como-leer-balneabilidade-santa-catarina",
    title: "¿Playa apta o contaminada? Aprende a leer el mapa oficial de las playas de Santa Catarina",
    excerpt:
      "Santa Catarina publica cada semana qué playas están aptas para el baño y cuáles no. La mayoría de los turistas no sabe que existe. Guía completa para leerla en 2 minutos antes de elegir playa.",
    category: "Playas",
    readTime: 6,
    publishedAt: "2026-12-01",
    heroImage: LOCAL.playasHero,
    galleryImages: [],
    body: `# ¿Playa apta o contaminada? Aprende a leer el mapa oficial de las playas de Santa Catarina

Imagina esto: llegaste a Florianópolis, el agua está turquesa, hace 30 grados y la playa parece una postal. Lo que tus ojos no pueden ver es la concentración de *Escherichia coli* por cada 100 mililitros de esa agua. La bacteria no cambia el color del mar. No huele. Y es la diferencia entre unas vacaciones perfectas y tres días encerrado en el baño del hotel con gastroenteritis.

La buena noticia: **no necesitas adivinarlo**. El gobierno de Santa Catarina analiza el agua de más de 230 puntos de la costa todas las semanas y publica los resultados gratis, en un mapa que cualquiera puede leer. Se llama [balneabilidade.ima.sc.gov.br](https://balneabilidade.ima.sc.gov.br/) y debería ser la primera pestaña que abras antes de elegir playa.

El problema es que casi ningún turista extranjero la conoce. Y los que la encuentran, no siempre saben interpretarla. Esta guía resuelve las dos cosas.

## Qué es y por qué puedes confiar en ella
![Canasvieiras — bahía norte de Florianópolis](${IMGS.canasvieiras})

La página la mantiene el [IMA (Instituto do Meio Ambiente de Santa Catarina)](https://www.ima.sc.gov.br/), el organismo ambiental oficial del estado. No es una app de reseñas ni un ranking de influencers: son análisis de laboratorio sobre muestras de agua reales, con una metodología que el estado aplica hace más de 40 años.

Los números del programa:

- **27 municipios costeros** monitoreados, de Itapoá a Passo de Torres
- **Más de 230 puntos de muestreo** en más de 100 playas
- **Recolección semanal** durante la temporada de verano
- Resultados publicados en informes con fecha, descargables en PDF y CSV

En otras palabras: cuando el mapa dice que una playa no está apta, no es una opinión. Es un cultivo de laboratorio.

## Los tres colores que tienes que conocer

Todo el sistema se reduce a una bandera por punto de muestreo:

**🔵 Azul — "Próprio" (apta).** El agua cumple los límites de la norma brasileña. Puedes bañarte tranquilo.

**🔴 Rojo — "Impróprio" (no apta).** La concentración de bacterias fecales superó el límite legal. No es una sugerencia estética: meterse de todos modos aumenta el riesgo real de gastroenteritis, otitis, conjuntivitis e infecciones en la piel. Los niños, las embarazadas y los adultos mayores son los más vulnerables.

**⚪ Gris — "Indeterminado".** No hay datos suficientes en ese punto (muestra no recolectada o en análisis). Trátalo como un "no sé": si hay una playa azul cerca, prefiérela.

La trampa en la que caen todos: **el rojo no se ve**. Una playa "imprópria" puede tener el agua más cristalina de la costa. La contaminación fecal es invisible a simple vista — por eso existe el monitoreo.

## Cómo usar la página en 2 minutos
![Praia do Campeche — mar abierto, aguas que se renuevan rápido](${IMGS.campeche})

1. **Entra a [balneabilidade.ima.sc.gov.br](https://balneabilidade.ima.sc.gov.br/)** desde el celular (funciona bien en pantalla pequeña, no necesita app).
2. **Abre el mapa interactivo** o toca "Minha Localização" si ya estás en la costa: te muestra los puntos de muestreo a tu alrededor.
3. **Filtra por municipio y playa** — por ejemplo, "Florianópolis → Praia de Canasvieiras". Una playa larga puede tener varios puntos: fíjate en el que está más cerca de donde piensas instalarte.
4. **Mira la fecha del último informe.** Los análisis se publican aproximadamente cada 7 días. Un dato de esta semana vale; uno del mes pasado, menos.
5. **Decide con el color.** Azul: adelante. Rojo: hay docenas de playas azules a minutos de distancia — cambia de playa, no de planes.

¿Quieres profundizar? La misma página tiene el **histórico por playa y por año**: puedes ver si un punto es "rojo crónico" o si fue un episodio puntual después de una lluvia.

## Qué significa "impróprio" técnicamente (sin doctorado)

La clasificación sigue la **Resolución CONAMA 274/2000**, la norma federal brasileña de balneabilidad. El indicador principal es la bacteria *Escherichia coli*, que señala presencia de contaminación fecal — en general por desagües cloacales que llegan al mar.

La lógica simplificada:

- El laboratorio cuenta cuántas *E. coli* hay en 100 ml de agua, semana a semana.
- Si las últimas mediciones se mantienen bajas, la playa es **própria** (la norma incluso distingue niveles: excelente, muy buena y satisfactoria).
- Si las muestras recientes superan los límites —o una sola medición se dispara muy por encima— el punto pasa a **impróprio** hasta que los valores bajen.

No necesitas memorizar números. Necesitas entender la consecuencia: **el estado de una playa cambia de semana a semana**. La playa que era roja en diciembre puede ser azul en enero, y al revés. Por eso se revisa antes de ir, no una vez por viaje.

## La regla de oro que el mapa no te dice: la lluvia
![Armação — después de una lluvia fuerte, espera 24-48 horas](${IMGS.armacao})

Si hay un solo consejo para grabarse de este artículo, es este: **después de una lluvia fuerte, espera 24 a 48 horas antes de meterte al mar**, incluso en playas con bandera azul.

¿Por qué? La lluvia arrastra al mar todo lo que estaba en la calle y en los canales: materia orgánica, desagües desbordados, escorrentía urbana. Los picos de contaminación ocurren justo después de las tormentas de verano — y el análisis semanal puede haberse tomado *antes* de la lluvia.

Tres reglas complementarias:

- **Evita las desembocaduras.** Ríos, arroyos y canales que cruzan la arena son la vía de entrada de la contaminación. Aléjate al menos 100-200 metros de cualquier boca de agua dulce.
- **El mar abierto se renueva más rápido que una bahía cerrada.** Las playas oceánicas (Campeche, Joaquina, Mole) tienden a recuperarse antes que las aguas calmas y protegidas, donde el agua circula menos.
- **Si el punto es gris y llovió, asume rojo.** Mejor perder una hora de playa que tres días de viaje.

## Chequeo exprés antes de salir del hotel

La rutina completa toma menos de lo que tardas en ponerte protector solar:

- ✅ Abrir [balneabilidade.ima.sc.gov.br](https://balneabilidade.ima.sc.gov.br/)
- ✅ Buscar tu playa (o usar la geolocalización)
- ✅ Confirmar bandera azul en el punto más cercano
- ✅ Verificar que el informe sea de esta semana
- ✅ ¿Llovió fuerte en las últimas 24-48 h? → elegir playa oceánica o esperar
- ✅ Instalarse lejos de ríos y canales

Seis pasos, dos minutos, cero sorpresas.

## El dato que cambia cómo eliges playa

Aquí está el giro que casi nadie aprovecha: la mayoría usa el mapa para *descartar* playas. Los viajeros inteligentes lo usan para *descubrirlas*.

El histórico del IMA te muestra qué playas se mantienen azules temporada tras temporada. Esas playas de "azul crónico" — muchas veces las menos masivas, las que exigen una caminata o quedan fuera del circuito de postales — son exactamente donde el mar está más limpio y la experiencia es mejor. El mapa de balneabilidad es, leído al revés, un mapa de tesoros.

Santa Catarina tiene una de las costas más espectaculares de Sudamérica y uno de los sistemas de monitoreo más serios de Brasil. Usarlo no es paranoia: es viajar con la misma información con la que los locales deciden a dónde llevan a sus hijos.

El mar no avisa. El IMA sí.`,
  },
  {
    slug: "maragogi-cuando-viajar",
    title: "Maragogi: cuándo viajar y cómo leer las mareas",
    excerpt:
      "Las piscinas naturales de las Galés solo valen la pena con marea baja. Aquí tienes cómo elegir fechas, leer la tabla de mareas y evitar el error más común.",
    category: "Guías",
    readTime: 5,
    publishedAt: "2026-12-05",
    heroImage: "https://picsum.photos/seed/maragogi-hero/1400/700",
    galleryImages: Array.from({ length: 6 }, (_, i) => `https://picsum.photos/seed/maragogi-g${i + 1}/900/600`),
    body: `# Maragogi: cuándo viajar y cómo leer las mareas

Maragogi es el "Caribe brasileño" de Alagoas, pero su gran atractivo —las piscinas naturales de las Galés, a 6 km de la costa— depende por completo de una variable que mucha gente ignora al reservar: la marea.

## El error más común

Llegar a Maragogi con fechas fijas y descubrir que, justo esos días, la marea baja ocurre de noche o al amanecer. Sin marea baja durante el día, el arrecife queda cubierto y el paseo en catamarán se convierte en un simple baño de mar. La belleza de las piscinas transparentes solo aparece cuando el agua se retira.

## Cómo leer la tabla de mareas

Antes de comprar pasajes, revisa la tabla de mareas de Maragogi para tu mes. Busca días en que la **marea baja (baixa-mar)** caiga entre las 9:00 y las 15:00, que es cuando salen los catamaranes. Cuanto más baja sea la marea (menos de 0,3 m es ideal), más grandes y claras quedan las piscinas.

## Mejor época del año

- **Marzo a noviembre (temporada baja):** menos gente, precios más amables y mar generalmente calmo. El catamarán a las Galés sale desde R$130 pagando con Pix.
- **Diciembre a febrero (temporada alta):** sol asegurado pero más caro y lleno; reserva alojamiento y paseos con anticipación.

## Consejos prácticos

- Lleva protector solar biodegradable: en el área de preservación no se permite el común.
- El chaleco salvavidas es obligatorio en el arrecife.
- Suma la tasa de embarque y lleva efectivo o Pix; los cajeros del pueblo son limitados.

Planifica tus días con marea baja y Maragogi te devolverá una de las postales más lindas de Brasil.`,
  },
  {
    slug: "florianopolis-por-primera-vez",
    title: "Florianópolis por primera vez: cómo organizar tu estadía",
    excerpt:
      "La isla tiene 42 playas repartidas en norte, este y sur, cada una con su personalidad. Aquí tienes cómo elegir dónde alojarte y armar tu primera visita sin perder tiempo.",
    category: "Destinos",
    readTime: 6,
    publishedAt: "2026-12-04",
    heroImage: "/images/floripa-04.jpg",
    galleryImages: Array.from({ length: 6 }, (_, i) => `https://picsum.photos/seed/floripa-first-${i + 1}/900/600`),
    body: `# Florianópolis por primera vez

Florianópolis no es una ciudad de playa: es una isla entera con 42 playas, y elegir mal dónde alojarte puede costarte una hora de tráfico cada vez que quieras cambiar de arena. La clave para tu primera visita es entender sus tres zonas.

## Las tres zonas de la isla

- **Norte (Jurerê, Canasvieiras, Ingleses):** mar calmo y tibio, ideal para familias y para quienes quieren comodidad y vida nocturna. Base histórica de los turistas de Argentina y Chile.
- **Este (Lagoa da Conceição, Joaquina, Mole):** olas, dunas, surf y la movida bohemia alrededor de la laguna. La mejor base si buscas naturaleza y ambiente joven.
- **Sur (Campeche, Armação, Pântano do Sul):** pueblos de pescadores, playas más tranquilas y senderos como el de Lagoinha do Leste.

## Dónde alojarte

Si es tu primera vez y quieres equilibrio, la **Lagoa da Conceição** es la mejor base: queda a minutos de las playas del este y del centro, con gastronomía y transporte. Para familias con niños, el **norte**. Para desconectar, el **sur**.

## Qué no te puedes perder

- Atardecer en la **Lagoa da Conceição** y ostras en **Santo Antônio de Lisboa** (Florianópolis produce la mayoría de las ostras de Brasil).
- Sandboard en las **dunas de la Joaquina**.
- Pastel de camarón en el **Mercado Público** del centro histórico.
- Si tienes energía, la trilha a **Lagoinha do Leste**, una de las playas más lindas del país.

## Un consejo sobre enero

Enero multiplica precios y tráfico. Si puedes, viaja entre marzo y mayo o en octubre-noviembre: la isla sigue preciosa y la disfrutas sin colas.

Arma tu itinerario día a día, con presupuesto en tu moneda, en el planificador de RutaBrasil.`,
  },
  {
    slug: "presupuesto-de-playa",
    title: "Presupuesto de playa: cuánto cuestan unas vacaciones en Brasil",
    excerpt:
      "Alojamiento, comida, transporte y paseos: cómo estimar el costo real de una semana de playa en Brasil y en qué se va de verdad tu dinero.",
    category: "Guías",
    readTime: 5,
    publishedAt: "2026-12-03",
    heroImage: "/images/playas-hero.jpg",
    galleryImages: Array.from({ length: 6 }, (_, i) => `https://picsum.photos/seed/beach-budget-${i + 1}/900/600`),
    body: `# Presupuesto de playa: cuánto cuestan unas vacaciones en Brasil

"¿Es caro viajar a Brasil?" La respuesta honesta es: depende de la zona y de la temporada. Aquí tienes cómo estimar el costo real de una semana de playa y dónde se va de verdad el dinero.

## Los cuatro grandes gastos

1. **Alojamiento.** Es el mayor gasto. En destinos consolidados (Río de Janeiro, Florianópolis, Maragogi) una posada cómoda ronda R$250–500 por noche; en temporada alta puede duplicarse.
2. **Alimentación.** Comer bien en Brasil es accesible: los restaurantes "por kilo" al mediodía permiten comer completo por R$35–60. Reserva lo caro para las cenas especiales.
3. **Transporte.** Vuelos internos, traslados aeropuerto-playa y los desplazamientos entre playas. En islas y pueblos sin auto, suma barcos, buggys y barco-taxis.
4. **Paseos y actividades.** El rubro que más se subestima: catamaranes, buceo, parques y entradas. Un solo paseo estrella puede costar R$150–400 por persona.

## Cómo estimarlo

Multiplica: (noches × alojamiento) + (días × comida × personas) + (días × transporte) + la suma de los paseos que de verdad quieres hacer. Agrega un 10% de imprevistos. Ese número, no el del pasaje, es tu presupuesto real.

## Dónde ahorrar sin sufrir

- Viaja entre **marzo y noviembre**: alojamiento y paseos bajan con fuerza frente a enero.
- Muchas playas y miradores son **gratuitos**; equilibra los paseos pagos con días de playa libre.
- Paga en **Pix** cuando puedas: suele tener mejor precio que tarjeta.

## Hazlo con números reales

En el planificador de RutaBrasil cada actividad trae su precio real en reales, y el total se convierte a tu moneda (CLP, ARS, etc.) con la tasa del día. Así sabes cuánto cuesta tu viaje antes de salir de casa.`,
  },
  ...CHECKLIST_POSTS,
  ...TRAMITE_POSTS,
  ...VIVIR_POSTS,
  ...withRelated([...RIO_POSTS, ...RIO_POSTS_2]),
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, count = 3): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.slug !== currentSlug).slice(0, count);
}
