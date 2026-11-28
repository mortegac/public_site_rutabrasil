export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Destinos" | "Guías" | "Playas" | "Tips";
  readTime: number; // minutes
  publishedAt: string; // ISO date
  heroImage: string; // picsum URL
  galleryImages: string[]; // 5 picsum URLs
  body: string; // markdown content
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "florianopolis-isla-de-la-magia",
    title: "Florianópolis: La isla de la magia que nadie te cuenta",
    excerpt:
      "No es solo playas. Floripa tiene una energía difícil de explicar hasta que la vivís.",
    category: "Destinos",
    readTime: 6,
    publishedAt: "2026-11-28",
    heroImage: "https://picsum.photos/seed/floripa-hero/1400/700",
    galleryImages: [
      "https://picsum.photos/seed/floripa-g1/800/600",
      "https://picsum.photos/seed/floripa-g2/800/600",
      "https://picsum.photos/seed/floripa-g3/800/600",
      "https://picsum.photos/seed/floripa-g4/800/600",
      "https://picsum.photos/seed/floripa-g5/800/600",
    ],
    body: `## La isla que te cambia el chip

Florianópolis no es exactamente lo que esperas cuando escuchas "playa brasileña". No es el Nordeste con su calor aplastante y el azul turquesa de postal. Floripa es otra cosa: más verde, más fresca, más íntima. Una isla conectada al continente por dos puentes que separan dos mundos.

La llaman A Ilha da Magia — la isla de la magia — y los locales lo dicen en serio. Hay algo en su geografía que lo justifica: 42 playas repartidas en 54 kilómetros de costa, lagunas de agua dulce pegadas al mar, dunas que parecen sacadas del Sahara y una ciudad universitaria que late con una energía joven y cosmopolita.

## Norte, sur, este, oeste: cada punta es un viaje diferente

La isla no es homogénea. El norte —Jurerê Internacional, Canasvieiras, Ingleses— es el polo de los resorts, los yates y las noches que se extienden hasta el amanecer. Es el Floripa que sale en las revistas de moda y en los perfiles de Instagram de famosos argentinos.

El sur es otro universo. Armação, Pantano do Sul, Pântano do Sul: pescadores que todavía salen a las cinco de la mañana, restaurantes sin menú impreso donde el plato del día lo decide el océano. Aquí el tiempo corre distinto.

El este —Joaquina, Mole, Campeche— es el territorio del surf y la cultura alternativa. Las olas de Joaquina son famosas en todo Brasil y el ambiente de Mole es el preferido de los que buscan la playa sin el circo turístico.

## La Lagoa da Conceição: el corazón secreto

Si tuviéramos que elegir un solo lugar para entender Floripa, sería la Lagoa da Conceição. Una laguna de agua salada conectada al mar, rodeada de cerros verdes y con un pueblo lacustre que concentra los mejores bares, restaurantes y hostels de toda la isla.

Al atardecer, el sol cae detrás de los cerros y tiñe la laguna de naranja y rosa. Los kitesurfistas vuelven al muelle, los bares sacan las mesas a la calle y el Floripa más auténtico aparece.

## Cuándo ir y cuándo evitar

**Enero y febrero** son temporada alta total: precios triplicados, playas saturadas, reservas imposibles. Si viajás en ese período, necesitás planificación de al menos tres meses.

**Diciembre y marzo** son el punto dulce: clima perfecto, playas llenas pero manejables, precios razonables.

**Abril a noviembre**: Floripa baja la guardia. Muchos restaurantes del norte cierran, pero los que quedan son los buenos. Las playas son casi tuyas. El surf es mejor. Y los precios caen a la mitad.`,
  },
  {
    slug: "10-rincones-secretos-florianopolis",
    title: "10 rincones de Floripa que los turistas no encuentran (todavía)",
    excerpt:
      "Más allá de Jurerê y la Lagoa. Los lugares que los locales guardan para sí.",
    category: "Destinos",
    readTime: 8,
    publishedAt: "2026-11-25",
    heroImage: "https://picsum.photos/seed/floripa-secret/1400/700",
    galleryImages: [
      "https://picsum.photos/seed/secret-g1/800/600",
      "https://picsum.photos/seed/secret-g2/800/600",
      "https://picsum.photos/seed/secret-g3/800/600",
      "https://picsum.photos/seed/secret-g4/800/600",
      "https://picsum.photos/seed/secret-g5/800/600",
    ],
    body: `## Los lugares que no salen en TripAdvisor

Florianópolis es una de las ciudades más buscadas de Brasil. En temporada alta, sus playas más famosas parecen aeropuertos internacionales. Pero la isla tiene 54 kilómetros de costa y miles de senderos que los mapas no muestran.

Acá van diez lugares que los locales nos pasaron después de varios años viviendo y recorriendo la isla.

## 1. Praia do Saquinho

Al sur de la isla, antes del Pantano do Sul, hay un camino sin señalizar que baja hacia el mar. Treinta minutos de caminata por mata atlántica y aparece el Saquinho: una playa pequeña, sin estructura, sin kiosco, sin turistas. Solo agua verde y piedras lisas.

## 2. Morro da Cruz al amanecer

El mirante del Morro da Cruz tiene vistas 360° de toda la isla. Los turistas llegan al atardecer. Los que saben van al amanecer: la luz es mejor, hay niebla baja sobre la laguna y te encontrás solo con algún corredor local.

## 3. Costa da Lagoa — el camino peatonal

La orilla norte de la Lagoa da Conceição tiene un sendero costero de 7 kilómetros que conecta varios ranchos de pescadores. No hay camino en auto. Solo se llega a pie o en barco. Los restaurants al final del camino sirven el camarão no bafo más fresco de toda la isla.

## 4. Praia da Solidão

El nombre lo dice todo. Al sur, después de Armação, una bajada empinada lleva a esta playa sin nombre en los mapas turísticos. Frecuentada exclusivamente por los vecinos del barrio.

## 5. Lagoa Pequena

Frente a la Praia do Campeche, escondida detrás de las dunas, hay una laguna de agua dulce perfecta para los días de viento cuando el mar está imposible. Rodeada de vegetación de restinga, parece un oasis amazónico a cinco minutos del asfalto.

## 6. Alto Ribeirão — el interior de la isla

La parte alta del Ribeirão da Ilha parece el interior de Minas Gerais: casas coloniales azulejadas, engenhos de caña que todavía funcionan, cachaças artesanales que no se exportan ni a Florianópolis centro. Un Brasil que el turismo no ha tocado.

## 7. Praia dos Naufragados

El punto más sur de la isla. Se llega en barco o en una caminata de dos horas desde Caieira da Barra do Sul. Hay un faro histórico del siglo XIX y una pequeña playa protegida por arrecifes. El nombre viene de los naufragios que registraron los mapas coloniales portugueses.

## 8. Dunas da Joaquina — de madrugada

Las dunas son un clásico turístico. Pero de madrugada, con luna llena, son otra cosa. El silencio absoluto, la arena blanca bajo la luz lunar y la vista del océano en el horizonte es una de esas experiencias que justifican viajes enteros.

## 9. Passeio de barco pela Baía Norte

Los pescadores de Sambaqui hacen paseos en barco artesanal por la Baía Norte. No está en ningún sitio de turismo. Se negocia directamente en el muelle, temprano a la mañana. Por unas pocas decenas de reales te llevan a ver delfines y, con suerte, a ver la captura del día.

## 10. Rua Felipe Schmidt a la noche

El centro histórico de Florianópolis tiene vida propia más allá de las playas. La Rua Felipe Schmidt y los alrededores del Mercado Público concentran bares que llevan décadas: boteco con chope gelado, buena música ao vivo y una mezcla social que ya no existe en muchas ciudades brasileñas.`,
  },
  {
    slug: "guia-practica-florianopolis",
    title: "Guía práctica para tu primera vez en Florianópolis",
    excerpt:
      "Todo lo que necesitás saber antes de llegar: cómo moverse, dónde quedarte y en qué no gastar.",
    category: "Guías",
    readTime: 10,
    publishedAt: "2026-11-20",
    heroImage: "https://picsum.photos/seed/floripa-guide/1400/700",
    galleryImages: [
      "https://picsum.photos/seed/guide-g1/800/600",
      "https://picsum.photos/seed/guide-g2/800/600",
      "https://picsum.photos/seed/guide-g3/800/600",
      "https://picsum.photos/seed/guide-g4/800/600",
      "https://picsum.photos/seed/guide-g5/800/600",
    ],
    body: `## Antes de llegar

Florianópolis tiene aeropuerto propio —el Aeroporto Internacional Hercílio Luz— con vuelos directos desde Buenos Aires (Aeroparque y Ezeiza), Montevideo, Santiago y varias ciudades brasileñas. También se llega en bus desde Porto Alegre (5 horas), São Paulo (12 horas) o Buenos Aires (22 horas).

**Lo primero que hay que saber**: la isla no tiene transporte público eficiente. Si no tenés auto, dependés de apps de taxi o de la ubicación de tu alojamiento. Planificá en función de eso.

## Dónde quedarse según tu estilo

### Si querés fiesta y vida social: Norte de la isla

Jurerê Internacional es el polo más exclusivo —y más caro— de toda la isla. Canasvieiras tiene vida nocturna más accesible y una fuerte comunidad argentina. Ingleses es la opción familiar del norte.

**Presupuesto orientativo en temporada alta**: desde R$350/noche en hostel compartido hasta R$2.500/noche en casa frente al mar.

### Si querés tranquilidad y autenticidad: Sur de la isla

Pantano do Sul, Armação y Ribeirão da Ilha son para los que buscan la Floripa sin el circo. Aquí los precios son menores, los restaurantes más honestos y el mar más bravo.

### Si querés el punto medio: Lagoa da Conceição

La mejor relación calidad-precio de la isla. Excelentes hostels y pousadas a precios moderados, vida nocturna auténtica y acceso fácil a las playas del este.

## Cómo moverse

**App 99 y Uber**: funcionan bien, especialmente fuera de la temporada alta. En enero y febrero los tiempos de espera se multiplican.

**Alquiler de auto**: muy recomendable para más de 5 días. Las apps de alquiler como Localiza y Movida funcionan bien desde el aeropuerto.

**Bicicleta**: la parte sur y centro de la isla tiene ciclovías. Para el norte hay que tener cuidado con el tránsito.

## Dónde comer sin gastar de más

Floripa tiene fama de cara. Con razón: en Jurerê y la orla de la Lagoa los precios son europeos. Pero hay formas de comer bien sin romper el presupuesto.

**Mercado Público**: en el centro de Florianópolis, el Mercado Público tiene restaurantes de almuerzos desde R$30-50 el prato feito. Es el secreto mejor guardado de la ciudad para comer bien y barato.

**Padarias**: el desayuno brasileño en panadería —pão de queijo, cuscuz, bolo de fubá, café com leite— es una experiencia cultural y cuesta menos de R$20.

**Lanchonetes locales**: lejos de la orla, los lanchonetes sirven marmitex y prato comercial desde R$18-25. La calidad es consistente y la porción es para dos.

## En qué no gastar

- **Paseos en buggy por las dunas**: lo venden como imperdible, es una trampa turística. Las dunas son mejores a pie.
- **Restaurantes sobre la orla de Jurerê**: pagás el metro cuadrado, no la comida.
- **Tours organizados a las playas del sur**: son accesibles en auto propio o con 99.

## Presupuesto diario orientativo

| Estilo | Alojamiento | Comida | Transporte | Total |
|--------|-------------|--------|------------|-------|
| Mochilero | R$80 (hostel) | R$80 | R$40 | **~R$200** |
| Confort | R$250 (pousada) | R$150 | R$60 | **~R$460** |
| Premium | R$800 (resort) | R$300 | R$100 | **~R$1.200** |

*Precios en temporada media. En enero multiplica x1.5 a x2.*`,
  },
  {
    slug: "playas-florianopolis-segun-tu-estilo",
    title: "Las playas de Floripa según tu estilo de viaje",
    excerpt:
      "42 playas y ninguna igual. Cuál es la tuya según lo que buscás.",
    category: "Playas",
    readTime: 7,
    publishedAt: "2026-11-15",
    heroImage: "https://picsum.photos/seed/floripa-beaches/1400/700",
    galleryImages: [
      "https://picsum.photos/seed/beach-g1/800/600",
      "https://picsum.photos/seed/beach-g2/800/600",
      "https://picsum.photos/seed/beach-g3/800/600",
      "https://picsum.photos/seed/beach-g4/800/600",
      "https://picsum.photos/seed/beach-g5/800/600",
    ],
    body: `## 42 playas: una por cada cosa que buscás

Florianópolis tiene tantas playas que nadie puede decir que las conoce todas. En 54 kilómetros de costa conviven el resort cinco estrellas y la playa sin acceso en auto, la ola perfecta para el surf y el agua quieta para los chicos, el nudismo y el beach club con lista de espera.

La clave es saber cuál es tuya antes de llegar.

## Para el surf: Joaquina y Praia Mole

**Joaquina** es la playa más famosa del surf brasileño. Las olas son largas, consistentes y bien formadas. Tiene estructura completa —escuelas, alquiler de equipos, vestuarios— y un ambiente que mezcla surfistas locales con turistas. Es el único lugar de la isla donde el viento norte es bienvenido.

**Praia Mole** es más chica y más tranquila, pero tiene sus propias olas y una identidad muy marcada: es el polo LGBTQ+ de la isla, muy conocido por su ambiente libre y sin etiquetas. Uno de los mejores ambientes de Floripa.

## Para las familias: Canasvieiras y Daniela

**Canasvieiras** es la playa familiar por excelencia del norte: agua mansa porque está protegida por una punta, arena larga, infraestructura completa y muchos compatriotas latinos. En enero el 70% de los turistas son argentinos y uruguayos.

**Praia da Daniela**, justo al lado, es la versión más tranquila de Canasvieiras: mismo mar calmo, menos gente, más fácil estacionar.

## Para la exclusividad: Jurerê Internacional

**Jurerê Internacional** no es una playa cualquiera. Es una marca, un estilo de vida, una declaración de intenciones. Los beach clubs de la orla —Laroc', Village, Parador— son famosos en todo Brasil y reciben a los influencers y famosos que vienen a Floripa a "ser vistos". El agua es hermosa, las estructuras impecables, los precios en consecuencia.

## Para escapar del turismo: Naufragados y Saquinho

**Praia dos Naufragados**: el punto más sur de la isla. Se llega a pie (2 horas de caminata) o en barco desde Caieira da Barra do Sul. No hay estructura, no hay kioscos, no hay guardarropas. Solo arena, bosque y un faro histórico. Vale absolutamente cada paso de la caminata.

**Praia do Saquinho**: antes de Pantano do Sul, un camino sin señalizar baja hacia el mar. No sale en los mapas turísticos. Frecuentada exclusivamente por quienes viven en los alrededores.

## Para el deporte: Lagoa da Conceição y la costa este

La **Lagoa da Conceição** es el paraíso del kitesurf y el windsurf. El vento norte sopla con fuerza y regularidad durante casi todo el año. Hay escuelas certificadas y los niveles van del absoluto principiante al competidor internacional.

Las playas del este —**Joaquina, Mole, Campeche, Armação**— tienen olas constantes y una cultura del deporte muy arraigada. Es el corredor del vôlei de praia, del paddle y del SUP.

## Para el atardecer: Praia do Forte y Ponta do Coral

El sol cae al oeste y las mejores vistas del atardecer desde la playa son en el norte y el noroeste de la isla. **Praia do Forte**, justo en la entrada de la Baía Norte, tiene una luz dorada que cae sobre el continente y los puentes que conectan la isla al mundo.

## Tabla resumen

| Playa | Para quién | Olas | Estructura |
|-------|-----------|------|-----------|
| Joaquina | Surfistas | Altas | Buena |
| Jurerê Internacional | Exclusividad | Bajas | Premium |
| Canasvieiras | Familias | Bajas | Completa |
| Praia Mole | Ambiente libre | Medias | Básica |
| Naufragados | Aventureros | Medias | Ninguna |
| Lagoa da Conceição | Deportistas | Sin olas | Buena |
| Campeche | Tranquilidad | Medias | Básica |`,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, count = 3): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.slug !== currentSlug).slice(0, count);
}
