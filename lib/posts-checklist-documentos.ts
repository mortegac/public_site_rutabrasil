import type { BlogPost } from "./posts";

// Guías del checklist del planner: documentos y requisitos por país de origen (/planner → pestaña Checklist). El primer ítem
// (documentos) tiene un post por país de origen; los slugs están enlazados desde
// public/planner.html (CHECK_POSTS y DOCS_POSTS): no renombrarlos sin actualizarlo.

const gallery = (seed: string) =>
  Array.from({ length: 6 }, (_, i) => `https://picsum.photos/seed/${seed}-g${i + 1}/900/600`);

export const CHECKLIST_DOCS_POSTS: BlogPost[] = [
  {
    slug: "documentos-requisitos-entrar-a-brasil",
    title: "Documentos y requisitos para entrar a Brasil como turista",
    excerpt:
      "Qué documento necesitas según tu país, cuánto tiempo puedes quedarte, qué pasa con menores, vacunas y autos, y dónde confirmarlo oficialmente.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/documentos-requisitos-entrar-a-brasil/1400/700",
    galleryImages: gallery("documentos-requisitos-entrar-a-brasil"),
    body: `# Documentos y requisitos para entrar a Brasil como turista

Antes de comprar pasajes, revisa qué documento te pide Brasil según tu nacionalidad. Las reglas pueden cambiar: confirma siempre en las fuentes oficiales enlazadas.

## Qué documento necesitas según tu país

Según el [Cuadro General de Régimen de Visas](https://www.gov.br/pf/pt-br/assuntos/imigracao/prorrogar-estada-no-brasil/qgrv-simples-port-140120.pdf) del Ministerio de Relaciones Exteriores de Brasil, publicado por la Policía Federal, estos países no necesitan visa para turismo:

| País | Documento | Visa |
|---|---|---|
| Argentina | DNI o pasaporte | No, hasta 90 días |
| Chile | Cédula de identidad o pasaporte | No, hasta 90 días |
| Uruguay | Cédula de identidad o pasaporte | No, hasta 90 días |
| Paraguay | Cédula de identidad o pasaporte | No, hasta 90 días |
| Bolivia | Cédula de identidad o pasaporte | No, hasta 90 días |
| Perú | DNI o pasaporte | No, hasta 90 días |
| Colombia | Cédula de ciudadanía o pasaporte | No, hasta 90 días |
| Ecuador | Cédula de identidad o pasaporte | No, hasta 90 días |
| México | Pasaporte | No, hasta 90 días |

La versión pública de ese cuadro no es reciente, así que verifica tu caso en el [Portal Consular de Brasil](https://www.gov.br/mre/pt-br/assuntos/portal-consular). Si viajas desde México, confirma también en el [Consulado General de Brasil en México](https://www.gov.br/mre/pt-br/consulado-geral-do-brasil-mexico).

## Guías por país

Si viajas desde uno de estos países, tienes una guía con el detalle de documentos, menores, vacunas y consulados:

- [Requisitos desde Argentina](/blog/requisitos-para-viajar-a-brasil-desde-argentina)
- [Requisitos desde Chile](/blog/requisitos-para-viajar-a-brasil-desde-chile)
- [Requisitos desde Uruguay](/blog/requisitos-para-viajar-a-brasil-desde-uruguay)
- [Requisitos desde Paraguay](/blog/requisitos-para-viajar-a-brasil-desde-paraguay)
- [Requisitos desde Perú](/blog/requisitos-para-viajar-a-brasil-desde-peru)
- [Requisitos desde Colombia](/blog/requisitos-para-viajar-a-brasil-desde-colombia)
- [Requisitos desde México](/blog/requisitos-para-viajar-a-brasil-desde-mexico)

## Estado y vigencia del documento

- Lleva el documento **físico y original**, vigente y en buen estado. La [guía de la Policía Rodoviaria Federal](https://www.gov.br/prf/pt-br/seguranca-viaria/orientacoes-de-viagem/CartilhaMercosul2024Versao7_Espanhol.pdf/@@display-file/file) exige a cada viajero un documento de identificación original emitido por su país.
- Revisa también las reglas de salida de tu propio país. La [Cancillería argentina](https://www.cancilleria.gob.ar/es/servicios/documentacion/documentacion-para-salir-del-pais), por ejemplo, solo acepta como documento de viaje el DNI tarjeta o la libreta celeste no confeccionada manualmente.

## Menores de edad

Cuando un menor viaja solo, con uno de sus padres o con un tercero, las autoridades migratorias de su país suelen exigir una autorización de quien no viaja. En Argentina, la Cancillería indica que hace falta el permiso del otro progenitor, y el trámite se explica en la página de [autorización de viaje para menores](https://www.argentina.gob.ar/servicio/autorizacion-de-viaje-para-menores-de-edad). Cada país tiene su procedimiento: confirma el tuyo con tiempo.

## Vacunas

Brasil no exige comprobante de vacunación para entrar, según el [Ministerio de Salud de Brasil](https://www.gov.br/saude/pt-br/vacinacao/viajantes). La vacuna contra la fiebre amarilla es **recomendada**, no obligatoria, para quienes visitan zonas con recomendación de vacunación, y debe aplicarse al menos 10 días antes del viaje.

## Si entras en auto

La guía de la Policía Rodoviaria Federal para conductores del Mercosur y países asociados pide:

- Documento de identidad original de conductor y pasajeros.
- Licencia de conducir original y vigente, de un conductor mayor de 18 años. No se exige traducción jurada.
- Comprobante de tu fecha de entrada a Brasil, porque la licencia extranjera se reconoce por un plazo limitado (180 días, según [Senatran](https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-Senatran/carteira-internacional)).
- Documento original de registro y propiedad del vehículo. Si el auto no es tuyo, puede hacer falta una autorización del propietario con firma certificada, según el país de matrícula.
- **Carta Verde**: seguro de responsabilidad civil internacional, obligatorio para vehículos matriculados en los Estados Partes del Mercosur (como Argentina, Paraguay y Uruguay) y contratado en el país de matrícula. La guía indica que no se exige a vehículos de países asociados, pero confírmalo antes de salir.

El control migratorio terrestre se hace en el puesto que designa la [Policía Federal](https://www.gov.br/pf/pt-br): no cruces la frontera sin registrar tu entrada.

## Dónde confirmar antes de viajar

- [Portal Consular de Brasil](https://www.gov.br/mre/pt-br/assuntos/portal-consular) y el consulado brasileño de tu país.
- [Policía Federal de Brasil](https://www.gov.br/pf/pt-br), responsable del control migratorio.

Con los documentos en orden, arma tu itinerario día por día en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "requisitos-para-viajar-a-brasil-desde-argentina",
    title: "Requisitos para viajar a Brasil desde Argentina: DNI, menores y auto",
    excerpt:
      "Qué documento necesitas para entrar a Brasil desde Argentina, cuánto puedes quedarte, permisos para menores, vacunas y papeles del auto, con fuentes oficiales.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/requisitos-para-viajar-a-brasil-desde-argentina/1400/700",
    galleryImages: gallery("requisitos-para-viajar-a-brasil-desde-argentina"),
    body: `# Requisitos para viajar a Brasil desde Argentina

Si eres ciudadano argentino, entrar a Brasil como turista es sencillo: no necesitas visa y puedes viajar con tu DNI. Aun así, hay detalles del documento, de los menores y del auto que conviene revisar antes de salir.

## Documento de viaje y visa

El [Consulado General de Brasil en Buenos Aires](https://www.gov.br/mre/pt-br/consulado-buenos-aires/vistos-1/vivis/soy-ciudadano-argentino) indica que los ciudadanos argentinos ingresan a Brasil con **pasaporte o DNI**, sin visa de turismo. El documento debe estar vigente y en buen estado.

Del lado argentino, la [Cancillería argentina](https://cancilleria.gob.ar/es/servicios/documentacion/documentacion-para-salir-del-pais) solo admite para salir del país el DNI tarjeta, el DNI libreta celeste que no sea de confección manual y el pasaporte. La [guía de frontera con Brasil de Argentina.gob.ar](https://www.argentina.gob.ar/aplicaciones/fronteras/recomendaciones/brasil) agrega que no sirven el DNI escrito a mano, la constancia de DNI en trámite ni los documentos deteriorados. Lleva siempre el documento físico.

## Cuánto tiempo puedes quedarte

La exención de visa cubre estadías de **hasta 90 días**; así figura también en el [cuadro general de visas de Brasil](https://www.gov.br/pf/pt-br/assuntos/imigracao/prorrogar-estada-no-brasil/qgrv-simples-port-140120.pdf). Según el consulado, para permanecer más de 90 días necesitas una visa. Si ya estás en Brasil y quieres pedir una prórroga, confirma si corresponde y cómo solicitarla en la [Policía Federal de Brasil](https://www.gov.br/pf/pt-br/assuntos/imigracao).

## Menores de edad

Argentina exige que los menores de 18 años, argentinos o residentes, salgan del país con autorización de ambos padres:

- **Con ambos padres:** lleva la partida de nacimiento, la libreta de familia o el DNI del menor con los datos de los padres para acreditar el vínculo.
- **Con uno solo:** además del vínculo, presenta la autorización del progenitor que no viaja.
- **Solo o con un tercero:** necesita el permiso firmado por ambos padres.

La autorización se tramita ante escribano, juez, Registro Civil o en Migraciones con turno previo por cada hijo. El procedimiento oficial está en [Autorización de viaje para menores de edad](https://www.argentina.gob.ar/servicio/autorizacion-de-viaje-para-menores-de-edad).

## Salud y vacunas

El [Ministerio de Salud de Brasil](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-do-viajante/vacina-para-viajantes) informa que no se exige ningún comprobante de vacunación para entrar al país. La vacuna contra la fiebre amarilla es **recomendada, no obligatoria**, y depende de la zona que visites. El [Ministerio de Salud de Argentina](https://www.argentina.gob.ar/salud/fiebreamarilla) publica las áreas de Brasil donde se recomienda y sugiere consultar a un profesional al menos 30 días antes del viaje.

## Si cruzas en tu auto

Según la guía de frontera de Argentina.gob.ar y la página [Turismo en Brasil](https://www.gov.br/mre/pt-br/consulado-buenos-aires/vistos-1/turismo-en-brasil) del consulado brasileño, lleva:

- Licencia de conducir vigente, válida para el tipo de vehículo.
- Cédula verde, o cédula azul si el auto no es tuyo. Sin cédula azul, el consulado pide una autorización del titular ante escribano.
- **Carta Verde:** el seguro de responsabilidad civil del Mercosur. El consulado aclara que la póliza común del auto no la reemplaza; pídela a tu aseguradora.
- Oblea de RTO o VTV, matafuegos y balizas portátiles.

## Extranjeros que viven en Argentina

Si resides en Argentina pero no eres ciudadano argentino, la regla depende de tu nacionalidad y no de tu residencia. Revisa tu caso en la página [No soy argentino, pero soy residente en la Argentina](https://www.gov.br/mre/pt-br/consulado-buenos-aires/vistos-1/vivis/RESIDENTE) del consulado.

## Embajada y consulados argentinos en Brasil

Guarda los datos de la [Embajada de Argentina en Brasil](https://ebras.cancilleria.gob.ar/) y ubica el consulado más cercano a tu destino en el [listado de embajadas y consulados](https://www.cancilleria.gob.ar/es/representaciones) de la Cancillería.

## Antes de viajar, confirma

Las reglas cambian. Vuelve a revisar estas páginas oficiales unos días antes de salir:

- [Consulado General de Brasil en Buenos Aires: ciudadanos argentinos](https://www.gov.br/mre/pt-br/consulado-buenos-aires/vistos-1/vivis/soy-ciudadano-argentino)
- [Cancillería argentina: documentación para salir del país](https://cancilleria.gob.ar/es/servicios/documentacion/documentacion-para-salir-del-pais)
- [Argentina.gob.ar: recomendaciones de frontera con Brasil](https://www.argentina.gob.ar/aplicaciones/fronteras/recomendaciones/brasil)
- [Argentina.gob.ar: autorización de viaje para menores](https://www.argentina.gob.ar/servicio/autorizacion-de-viaje-para-menores-de-edad)
- [Ministerio de Salud de Argentina: fiebre amarilla](https://www.argentina.gob.ar/salud/fiebreamarilla)

Con los documentos en orden, arma tu itinerario día por día en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "requisitos-para-viajar-a-brasil-desde-chile",
    title: "Requisitos para viajar a Brasil desde Chile: cédula, menores y auto",
    excerpt:
      "Documento para entrar a Brasil desde Chile, plazo de estadía, autorización de menores, vacunas y papeles del auto, con las fuentes oficiales de cada punto.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/requisitos-para-viajar-a-brasil-desde-chile/1400/700",
    galleryImages: gallery("requisitos-para-viajar-a-brasil-desde-chile"),
    body: `# Requisitos para viajar a Brasil desde Chile

Si eres ciudadano chileno, puedes entrar a Brasil como turista sin visa y con tu cédula de identidad. Estos son los puntos que debes revisar antes de salir, con la fuente oficial de cada uno.

## Documento de viaje y visa

El [Consulado General de Brasil en Santiago](https://www.gov.br/mre/pt-br/consulado-santiago/viajar-a-brasil) indica que, para viajar por turismo, un ciudadano chileno no necesita solicitar visa y debe presentar su **cédula de identidad vigente o su pasaporte vigente**. El [cuadro general de visas de Brasil](https://www.gov.br/pf/pt-br/assuntos/imigracao/prorrogar-estada-no-brasil/qgrv-simples-port-140120.pdf) confirma la exención y el ingreso con cédula de identidad.

Lleva el documento físico, vigente durante todo el viaje. Si tu vuelo hace escala en otro país, confirma con la aerolínea qué documento exige ese tránsito.

## Cuánto tiempo puedes quedarte

La exención cubre estadías de **hasta 90 días**. Según la página [Turismo, negocios y otros](https://www.gov.br/mre/pt-br/consulado-santiago/turismo) del consulado, ese plazo puede renovarse por otros 90 días ante la Policía Federal. Confirma el trámite vigente en la [Policía Federal de Brasil](https://www.gov.br/pf/pt-br/assuntos/imigracao) antes de que venza tu plazo original.

## Menores de edad

La exigencia es de Chile al salir, no de Brasil. Según [ChileAtiende](https://www.chileatiende.gob.cl/fichas/76194-asesoria-juridica-para-solicitar-la-autorizacion-para-las-salidas-de-ninos-ninas-o-adolescentes-del-pais):

- Un menor de 18 años necesita la **autorización notarial** del padre o la madre que no viaja con él, o de ambos si viaja sin ellos.
- Si no es posible obtenerla, se solicita al Juzgado de Familia del domicilio del menor, con tiempo antes del viaje.
- Una autorización que no indica plazo vale como máximo 90 días desde que se otorga.

El consulado brasileño señala que Brasil no pide documentos adicionales al menor chileno: la autorización se presenta en el control migratorio chileno, a cargo de la [Policía de Investigaciones (PDI)](https://www.pdichile.cl/instituci%C3%B3n/unidades/migraciones).

## Salud y vacunas

El [Ministerio de Salud de Brasil](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-do-viajante/vacina-para-viajantes) informa que no se exige ningún comprobante de vacunación para entrar al país. La vacuna contra la fiebre amarilla es **recomendada, no obligatoria**, según la zona que visites. El [Ministerio de Salud de Chile](https://www.minsal.cl/vacunacion-para-el-viajero/) explica que se aplica al menos 10 días antes del viaje, con receta médica, en vacunatorios internacionales autorizados. Si después de Brasil sigues a otro país, averigua si ese destino la exige.

## Si viajas en tu auto

Por tierra cruzarás Argentina. [Aduanas de Chile](https://www.aduana.cl/recomendaciones-para-viajar-al-extranjero-en-vehiculo-particular/aduana/2017-07-17/133131.html) pide para la salida temporal del vehículo:

- Cédula de identidad o pasaporte del propietario o conductor.
- Certificado de inscripción del vehículo (padrón).
- Seguro internacional de responsabilidad civil por daños a terceros, válido en los países de tránsito y destino durante todo el viaje.
- Autorización notarial del propietario si el conductor no es el dueño.

La salida temporal tiene una validez máxima de 180 días. Para el tramo argentino, revisa el permiso en [ChileAtiende](https://www.chileatiende.gob.cl/fichas/106-solicitar-permiso-para-el-ingreso-o-salida-temporal-de-un-vehiculo-particular-desde-y-hacia-argentina). Confirma con tu aseguradora que la póliza cubra Argentina y Brasil, y con el consulado brasileño la validez de tu licencia de conducir.

## Extranjeros que viven en Chile

Si resides en Chile pero no eres ciudadano chileno, la regla depende de tu nacionalidad. Consulta tu caso en el [portal consular de Brasil](https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos) o en el consulado en Santiago.

## Embajada y consulados chilenos en Brasil

Guarda los datos de la [Embajada de Chile en Brasil](https://www.chile.gob.cl/brasil/) y revisa los servicios consulares en [Consulado.gob.cl](https://www.consulado.gob.cl/).

## Antes de viajar, confirma

Las reglas cambian. Vuelve a revisar estas páginas oficiales unos días antes de salir:

- [Consulado General de Brasil en Santiago: viajar a Brasil](https://www.gov.br/mre/pt-br/consulado-santiago/viajar-a-brasil)
- [Ministerio de Relaciones Exteriores de Chile: viajero responsable](https://www.minrel.gob.cl/viajero-responsable)
- [ChileAtiende: autorización de salida de menores](https://www.chileatiende.gob.cl/fichas/76194-asesoria-juridica-para-solicitar-la-autorizacion-para-las-salidas-de-ninos-ninas-o-adolescentes-del-pais)
- [Ministerio de Salud de Chile: vacunación para el viajero](https://www.minsal.cl/vacunacion-para-el-viajero/)
- [Aduanas de Chile: viajar al extranjero en vehículo particular](https://www.aduana.cl/recomendaciones-para-viajar-al-extranjero-en-vehiculo-particular/aduana/2017-07-17/133131.html)

Con los documentos en orden, arma tu itinerario día por día en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "requisitos-para-viajar-a-brasil-desde-uruguay",
    title: "Requisitos para viajar a Brasil desde Uruguay: documentos y trámites",
    excerpt:
      "Cédula o pasaporte, permiso de menor, vacunas, Carta Verde y auto propio: lo que debes revisar en fuentes oficiales antes de viajar de Uruguay a Brasil.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/requisitos-para-viajar-a-brasil-desde-uruguay/1400/700",
    galleryImages: gallery("requisitos-para-viajar-a-brasil-desde-uruguay"),
    body: `# Requisitos para viajar a Brasil desde Uruguay: documentos y trámites

Viajar de Uruguay a Brasil como turista es sencillo, pero hay detalles que conviene revisar en fuentes oficiales antes de llegar a la frontera.

## Documento de identidad y visa

Los ciudadanos uruguayos no necesitan visa para hacer turismo en Brasil. El [Cuadro General de Régimen de Visas de Itamaraty](https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/quadro-geral-de-regime-de-vistos-para-entrada-de-estrangeiros-no-brasil) (cancillería de Brasil) indica para Uruguay exención de visa por hasta 90 días e ingreso permitido con cédula de identidad.

La [Cancillería de Uruguay](https://www.gub.uy/ministerio-relaciones-exteriores/comunicacion/publicaciones/recomendaciones-generales-en-caso-de-viajar-al-exterior) confirma que a los países del Mercosur puedes viajar solo con la cédula, y pide que el documento esté **vigente, en buen estado, legible y con foto reconocible**. El pasaporte vigente también sirve.

## Cuánto tiempo puedes quedarte

La exención de visa cubre estadías de hasta 90 días. Si necesitas más tiempo, la prórroga se solicita ante la Polícia Federal mediante el servicio [Prorrogar estada no Brasil](https://www.gov.br/pt-br/servicos/prorrogar-estada-no-brasil). Quien excede su plazo recibe una multa; confirma allí requisitos y costo vigentes.

## Menores de edad

Uruguay exige el [Permiso para menor de edad](https://www.gub.uy/tramites/permiso-menor-edad) de la Dirección Nacional de Migración a los menores uruguayos y a los menores extranjeros con residencia legal o en trámite que salen del país.

- No lo necesita el menor que viaja con ambos padres o con su tutor, ni el que tiene pasaporte uruguayo válido o autorización judicial.
- Si viaja solo, con terceros o con uno solo de sus padres, debe llevar el permiso, salvo que el otro padre haya fallecido o que solo uno lo haya reconocido, lo que se acredita con la partida de nacimiento.
- El trámite requiere agendar audiencia previa.

## Salud y vacunas

El [Ministerio de Salud de Brasil](https://www.gov.br/saude/pt-br/vacinacao/viajantes) informa que no hay obligación de presentar comprobantes de vacunación para entrar al país. La vacuna contra la fiebre amarilla es una **recomendación**, no un requisito, para quienes van a zonas con recomendación de vacunación, y debe aplicarse al menos 10 días antes del viaje. Consulta también las [medidas de salud para viajeros](https://www.gub.uy/ministerio-salud-publica/comunicacion/publicaciones/medidas-de-salud-recomendadas-en-caso-de-viaje-internacional) del Ministerio de Salud Pública de Uruguay.

## Si entras por tierra o en tu auto

Por Chuy y Chuí, Rivera y Santana do Livramento u otro paso, la [guía de la Polícia Rodoviária Federal para conductores del Mercosur](https://www.gov.br/prf/pt-br/cartilha-mercosul-2023-versao-6-0-portugues.pdf) exige llevar:

| Documento | Condición |
|---|---|
| Identidad | Cédula o pasaporte original de cada ocupante |
| Licencia de conducir | Original, vigente y de categoría acorde al vehículo; conductor mayor de 18 años |
| Matrícula del vehículo | Documento original; si no eres el propietario y este no viaja, autorización con firma certificada (se exceptúa a cónyuge y familiares hasta segundo grado) |
| Seguro Carta Verde | Obligatorio, certificado bilingüe y contratado en el país de matrícula |

Según la [Senatran](https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-Senatran/carteira-internacional), la licencia extranjera se reconoce por 180 días y debes poder probar tu fecha de entrada. La guía aclara que la tarjeta de tránsito vecinal fronterizo no basta para acreditarla: si sigues viaje más allá de la ciudad de frontera, registra tu ingreso en el control de la Polícia Federal.

## Extranjeros que residen en Uruguay

Si vives en Uruguay pero no eres ciudadano uruguayo, la regla depende de tu nacionalidad: búscala en el [Cuadro General de Régimen de Visas](https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/quadro-geral-de-regime-de-vistos-para-entrada-de-estrangeiros-no-brasil).

## Consulados de Uruguay en Brasil

Ubica la embajada y los consulados en el [directorio de oficinas consulares uruguayas](https://www.gub.uy/ministerio-relaciones-exteriores/tramites-y-servicios/servicios/directorio-oficinas-consulares-uruguayas-mundo) de la Cancillería.

## Antes de viajar, confirma

Las reglas cambian; revisa estas páginas oficiales unos días antes de salir:

- [Régimen de visas de Brasil por nacionalidad](https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/quadro-geral-de-regime-de-vistos-para-entrada-de-estrangeiros-no-brasil)
- [Recomendaciones de la Cancillería de Uruguay para viajar al exterior](https://www.gub.uy/ministerio-relaciones-exteriores/comunicacion/publicaciones/recomendaciones-generales-en-caso-de-viajar-al-exterior)
- [Permiso para menor de edad](https://www.gub.uy/tramites/permiso-menor-edad)
- [Vacunación de viajeros, Ministerio de Salud de Brasil](https://www.gov.br/saude/pt-br/vacinacao/viajantes)
- [Guía de circulación de vehículos del Mercosur en Brasil](https://www.gov.br/prf/pt-br/cartilha-mercosul-2023-versao-6-0-portugues.pdf)
- [Prórroga de estadía ante la Polícia Federal](https://www.gov.br/pt-br/servicos/prorrogar-estada-no-brasil)

Con los documentos en orden, arma tu itinerario día por día en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "requisitos-para-viajar-a-brasil-desde-paraguay",
    title: "Requisitos para viajar a Brasil desde Paraguay: documentos y trámites",
    excerpt:
      "Cédula vigente, permiso de menores, certificado de fiebre amarilla, Carta Verde y auto propio: lo que debes confirmar antes de viajar de Paraguay a Brasil.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/requisitos-para-viajar-a-brasil-desde-paraguay/1400/700",
    galleryImages: gallery("requisitos-para-viajar-a-brasil-desde-paraguay"),
    body: `# Requisitos para viajar a Brasil desde Paraguay: documentos y trámites

Cruzar de Paraguay a Brasil es habitual, pero hay controles de salida y un requisito sanitario paraguayo que debes revisar en fuentes oficiales.

## Documento de identidad y visa

Los ciudadanos paraguayos no necesitan visa para hacer turismo en Brasil. El [Cuadro General de Régimen de Visas de Itamaraty](https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/quadro-geral-de-regime-de-vistos-para-entrada-de-estrangeiros-no-brasil) (cancillería de Brasil) indica para Paraguay exención de visa por hasta 90 días e ingreso permitido con cédula de identidad.

Para salir, la [Dirección Nacional de Migraciones](https://migraciones.gov.py/ingreso-y-salida-del-pais/requerimientos-migratorios-de-ingreso-y-salida-del-paraguay/) acepta cédula de identidad o pasaporte **vigentes**. Además:

- Un documento vencido solo se admite para regresar al país, no para salir.
- Las contraseñas de documentos en trámite no son válidas.
- Debes registrar tu salida y tu regreso en un puesto de control migratorio habilitado; es gratuito.

## Cuánto tiempo puedes quedarte

La exención de visa cubre estadías de hasta 90 días. Si necesitas más tiempo, la prórroga se solicita ante la Polícia Federal mediante el servicio [Prorrogar estada no Brasil](https://www.gov.br/pt-br/servicos/prorrogar-estada-no-brasil). Quien excede su plazo recibe una multa; confirma allí requisitos y costo vigentes.

## Menores de edad

Para que un niño, niña o adolescente salga de Paraguay sin estar acompañado por ambos padres se tramita la [autorización para viajar al exterior](https://www.pj.gov.py/contenido/460-requisito-permiso-del-menor) del Poder Judicial. Es gratuita y tiene tres pasos:

- Juzgado de Paz de tu ciudad o barrio, con certificado de nacimiento y cédula del menor y cédula de ambos padres (originales y fotocopias).
- Legalización en la Secretaría General de la Corte Suprema de Justicia o su equivalente en el interior.
- Ministerio de Relaciones Exteriores.

Confirma tu caso concreto en los [requisitos de Migraciones para menores](https://migraciones.gov.py/ingreso-y-salida-del-pais/requerimientos-migratorios-de-ingreso-y-salida-del-paraguay-de-menores/).

## Salud y fiebre amarilla

Brasil no exige vacunas para entrar, según su [Ministerio de Salud](https://www.gov.br/saude/pt-br/vacinacao/viajantes), que solo recomienda la de fiebre amarilla para ciertas zonas. La exigencia es paraguaya: según los [requisitos sanitarios de Migraciones](https://migraciones.gov.py/requisitos-sanitarios-de-entrada-y-salida-del-paraguay/) (Resolución S.G. 268/2025), los paraguayos y extranjeros residentes de 1 a 59 años que viajan a zonas de riesgo deben presentar el **Certificado Internacional de Vacunación contra la fiebre amarilla**, físico o digital, con la vacuna aplicada al menos 10 días antes. La lista de zonas de riesgo cambia: revísala allí y en el [Ministerio de Salud Pública](https://www.mspbs.gov.py/).

## Si entras por tierra o en tu auto

Por Ciudad del Este y Foz do Iguaçu u otro paso, la [guía de la Polícia Rodoviária Federal para conductores del Mercosur](https://www.gov.br/prf/pt-br/cartilha-mercosul-2023-versao-6-0-portugues.pdf) exige llevar:

| Documento | Condición |
|---|---|
| Identidad | Cédula o pasaporte original de cada ocupante |
| Licencia de conducir | Original, vigente y de categoría acorde al vehículo; conductor mayor de 18 años |
| Matrícula del vehículo | Documento original; si no eres el propietario y este no viaja, autorización con firma certificada (se exceptúa a cónyuge y familiares hasta segundo grado) |
| Seguro Carta Verde | Obligatorio, certificado bilingüe y contratado en el país de matrícula |

Según la [Senatran](https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-Senatran/carteira-internacional), la licencia extranjera se reconoce por 180 días y debes probar tu fecha de entrada. La tarjeta de tránsito vecinal fronterizo no basta para acreditarla: si sigues viaje más allá de la frontera, registra tu ingreso ante la Polícia Federal.

## Extranjeros que residen en Paraguay

Si no eres paraguayo, la regla depende de tu nacionalidad: búscala en el [Cuadro General de Régimen de Visas](https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/quadro-geral-de-regime-de-vistos-para-entrada-de-estrangeiros-no-brasil).

## Embajada de Paraguay en Brasil

Para asistencia consular, acude a la [Embajada del Paraguay en Brasil](https://www.mre.gov.py/embapar-brasil/).

## Antes de viajar, confirma

Las reglas cambian; revisa estas páginas oficiales unos días antes de salir:

- [Régimen de visas de Brasil por nacionalidad](https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/quadro-geral-de-regime-de-vistos-para-entrada-de-estrangeiros-no-brasil)
- [Requisitos de salida de Migraciones Paraguay](https://migraciones.gov.py/ingreso-y-salida-del-pais/requerimientos-migratorios-de-ingreso-y-salida-del-paraguay/)
- [Requisitos sanitarios de Migraciones Paraguay](https://migraciones.gov.py/requisitos-sanitarios-de-entrada-y-salida-del-paraguay/)
- [Autorización de viaje para menores, Poder Judicial](https://www.pj.gov.py/contenido/460-requisito-permiso-del-menor)
- [Guía de circulación de vehículos del Mercosur en Brasil](https://www.gov.br/prf/pt-br/cartilha-mercosul-2023-versao-6-0-portugues.pdf)

Con los documentos en orden, arma tu itinerario día por día en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "requisitos-para-viajar-a-brasil-desde-peru",
    title: "Requisitos para viajar a Brasil desde Perú: documentos y salud",
    excerpt:
      "Los peruanos entran a Brasil sin visa y con DNI o pasaporte vigente, por hasta 90 días. Revisa menores, fiebre amarilla y el cruce por Iñapari.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/requisitos-para-viajar-a-brasil-desde-peru/1400/700",
    galleryImages: gallery("requisitos-para-viajar-a-brasil-desde-peru"),
    body: `# Requisitos para viajar a Brasil desde Perú: documentos, menores y salud

Si viajas de Perú a Brasil como turista, el trámite es sencillo: no necesitas visa y puedes entrar con tu DNI. Aun así, hay detalles que conviene revisar antes de comprar pasajes, sobre todo si viajas con menores o piensas cruzar por tierra.

## Documento de viaje y visa

La [Embajada de Brasil en Lima](https://www.gov.br/mre/pt-br/embaixada-lima/espanol/sector-consular/visas/visa-de-visitante-vivis) indica que los ciudadanos peruanos no necesitan visa de turismo y que pueden ingresar con **DNI o pasaporte peruano vigente**. Esto se debe a que Perú es parte de un acuerdo regional sobre documentos de viaje, según la página de [requisitos para ingresar a Brasil](https://www.gov.br/mre/pt-br/embaixada-lima/espanol/sector-consular/viaje-a-brasil/requisitos-para-ingresar-a-brasil) de la misma embajada. Lleva el documento original y revisa su fecha de vencimiento antes de comprar pasajes.

## Cuánto tiempo puedes quedarte

El [Cuadro General de Régimen de Visas de Itamaraty](https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/quadro-geral-de-regime-de-vistos-para-entrada-de-estrangeiros-no-brasil) fija para Perú una exención de visa por hasta **90 días**. Si quieres quedarte más, la prórroga se solicita en Brasil ante la [Polícia Federal](https://www.gov.br/pf/pt-br/assuntos/carta-de-servicos/migracao/prorrogar-estada-no-brasil), que evalúa cada pedido y decide si la concede. Haz la gestión antes de que venza tu plazo.

## Menores de edad

Perú exige una autorización de viaje cuando el menor no sale del país con ambos padres. Según la [autorización notarial de viaje en gob.pe](https://www.gob.pe/148):

- Si viaja solo o con un tercero, deben firmar ambos padres.
- Si viaja con uno de los padres, debe firmar quien no lo acompaña.
- La autorización tiene una vigencia de 90 días, sirve para un solo viaje y se entrega a la autoridad migratoria peruana.

Si no hay acuerdo entre los padres o uno está ausente, corresponde la [autorización judicial](https://www.gob.pe/147-autorizacion-de-viaje-para-menores-de-edad-autorizacion-judicial). Si uno de los padres vive en el extranjero, se tramita la [autorización consular](https://www.gob.pe/146-autorizacion-consular).

## Salud y vacunas

La Embajada de Brasil en Lima señala que la vacuna contra la fiebre amarilla **no es obligatoria**, pero es altamente recomendada, en especial si visitas zonas rurales o de selva, y que debe aplicarse al menos 10 días antes del viaje. Tampoco hay restricciones por covid-19 desde mayo de 2023. Puedes leer más sobre la enfermedad en el [Ministerio de Salud de Brasil](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/f/febre-amarela).

## Cómo llegar

La forma más común es el vuelo. Por tierra, la Carretera Interoceánica Sur llega al Puesto de Control Fronterizo de Iñapari, en Madre de Dios, que [Migraciones](https://www.gob.pe/institucion/migraciones/noticias/894853-superintendente-de-migraciones-visito-los-puestos-de-control-fronterizos-de-inapari-y-san-lorenzo) ubica en la triple frontera con Brasil y Bolivia. Del otro lado está Assis Brasil, en el estado de Acre. Registra tu salida de Perú y tu entrada a Brasil antes de continuar, y confirma con ambas autoridades cómo funciona el paso.

Si entras con vehículo, la embajada pide DNI o pasaporte, licencia de conducir vigente, tarjeta de propiedad y, si no eres el propietario, una autorización notarial legalizada y apostillada.

## Si vives en Perú pero no eres peruano

La regla depende de tu nacionalidad. Revisa el Cuadro General de Régimen de Visas y, si necesitas visa, consulta la página de visas de la Embajada de Brasil en Lima, que pide iniciar el trámite con al menos 45 días de anticipación.

## Asistencia consular en Brasil

Guarda los datos de la [Embajada del Perú en Brasil](https://www.gob.pe/embajada-del-peru-en-brasil) por si pierdes tus documentos o necesitas ayuda.

## Antes de viajar, confirma

- [Requisitos para ingresar a Brasil, Embajada de Brasil en Lima](https://www.gov.br/mre/pt-br/embaixada-lima/espanol/sector-consular/viaje-a-brasil/requisitos-para-ingresar-a-brasil)
- [Cuadro General de Régimen de Visas de Itamaraty](https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/quadro-geral-de-regime-de-vistos-para-entrada-de-estrangeiros-no-brasil)
- [Autorización de viaje para menores en gob.pe](https://www.gob.pe/148)
- [Superintendencia Nacional de Migraciones](https://www.gob.pe/migraciones)
- [Prórroga de estadía ante la Polícia Federal](https://www.gov.br/pf/pt-br/assuntos/carta-de-servicos/migracao/prorrogar-estada-no-brasil)

Las reglas cambian, así que revisa estos enlaces unos días antes de salir. Con los documentos listos, arma tu itinerario día por día en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "requisitos-para-viajar-a-brasil-desde-colombia",
    title: "Requisitos para viajar a Brasil desde Colombia: cédula y permisos",
    excerpt:
      "Los colombianos entran a Brasil sin visa con pasaporte o cédula física, por hasta 90 días. Revisa el permiso de menores y la fiebre amarilla.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/requisitos-para-viajar-a-brasil-desde-colombia/1400/700",
    galleryImages: gallery("requisitos-para-viajar-a-brasil-desde-colombia"),
    body: `# Requisitos para viajar a Brasil desde Colombia: cédula, menores y salud

Para viajar de Colombia a Brasil como turista no necesitas visa y puedes entrar con tu cédula. La condición importante es que el documento sea físico. Aquí tienes lo que piden las autoridades de ambos países.

## Documento de viaje y visa

La [Embajada de Brasil en Bogotá](https://www.gov.br/mre/pt-br/embaixada-bogota/consular/extranjeros/colombianos-a-brasil) indica que los ciudadanos colombianos no necesitan visa para turismo, tránsito o negocios. Debes presentar:

- Pasaporte válido durante tu estadía, cédula de ciudadanía o tarjeta de identidad (para menores de 18 años).
- El documento debe estar en buen estado y con una foto que permita identificarte.
- **La cédula o tarjeta debe ser física: no se acepta el documento digital.**
- Pasaje de entrada y de salida de Brasil.

Al ingresar sin visa no puedes recibir remuneración en Brasil.

## Cuánto tiempo puedes quedarte

El plazo máximo de permanencia para colombianos es de **90 días**. Si quieres extenderlo, la embajada explica que debes acudir a la [Polícia Federal](https://www.gov.br/pf/pt-br/assuntos/carta-de-servicos/migracao/prorrogar-estada-no-brasil) antes de que venza el tiempo que te otorgaron al entrar, presentar la solicitud y pagar la tasa. La prórroga queda a discreción de esa autoridad.

## Menores de edad

Según [Migración Colombia](https://www.migracioncolombia.gov.co/tramites-y-servicios/instructivos/salida-del-pais-para-menores-de-edad), un menor colombiano necesita permiso de salida cuando no viaja con ambos padres:

- Lo otorga el padre o la madre que no viaja, o ambos si viaja solo o con un tercero.
- Debe estar autenticado ante notario público, o ante el consulado colombiano si quien lo firma está en el exterior.
- Debe indicar fecha de salida, propósito del viaje, fecha de regreso y con quién viaja.
- Lleva también copia legible del registro civil de nacimiento.

La embajada brasileña pide que el menor lleve consigo una copia de ese permiso durante todo el viaje.

## Salud y vacunas

Brasil **no exige** la vacuna contra la fiebre amarilla ni el Certificado Internacional de Vacunación para entrar; solo la recomienda por salud. Para el regreso, la página de [fiebre amarilla de la Embajada de Brasil en Bogotá](https://www.gov.br/mre/pt-br/embaixada-bogota/consular/extranjeros/fiebre-amarilla-col) informa que Colombia dejó de exigir el certificado a quienes llegan desde Brasil, pero aconseja llevarlo porque algunas aerolíneas han impedido el embarque por desconocer la norma.

## Cómo llegar

Lo habitual es el vuelo. [Migración Colombia](https://www.migracioncolombia.gov.co/tramites-y-servicios/instructivos/requisitos-de-entrada-y-salida-del-pais) sugiere, sin que sea obligatorio, hacer el prerregistro Check-Mig entre 72 horas y una hora antes del viaje.

Si entras por la Amazonía, entre Leticia y Tabatinga, haz el control migratorio de salida de Colombia y el de entrada a Brasil antes de seguir viaje. Brasil tiene un [Viceconsulado en Leticia](https://www.gov.br/mre/pt-br/embaixada-bogota/consular/extranjeros/consulados-honorarios) donde puedes resolver dudas.

Si vas en carro, la embajada pide cédula o pasaporte vigente, licencia de conducción, tarjeta de propiedad y seguro obligatorio vigentes. La admisión temporal del vehículo es de hasta 90 días.

## Si vives en Colombia pero no eres colombiano

La regla depende de tu nacionalidad: consulta el [Cuadro General de Régimen de Visas de Itamaraty](https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/quadro-geral-de-regime-de-vistos-para-entrada-de-estrangeiros-no-brasil) y la sección de visas de la Embajada de Brasil en Bogotá.

## Asistencia consular en Brasil

La [Embajada de Colombia en Brasil](https://brasil.embajada.gov.co/) enlaza a los consulados en Brasilia, Manaos, Río de Janeiro, São Paulo y Tabatinga.

## Antes de viajar, confirma

- [Colombianos a Brasil, Embajada de Brasil en Bogotá](https://www.gov.br/mre/pt-br/embaixada-bogota/consular/extranjeros/colombianos-a-brasil)
- [Salida del país para niños, niñas y adolescentes, Migración Colombia](https://www.migracioncolombia.gov.co/tramites-y-servicios/instructivos/salida-del-pais-para-menores-de-edad)
- [Requisitos de entrada y salida del país, Migración Colombia](https://www.migracioncolombia.gov.co/tramites-y-servicios/instructivos/requisitos-de-entrada-y-salida-del-pais)
- [Fiebre amarilla, Embajada de Brasil en Bogotá](https://www.gov.br/mre/pt-br/embaixada-bogota/consular/extranjeros/fiebre-amarilla-col)
- [Prórroga de estadía ante la Polícia Federal](https://www.gov.br/pf/pt-br/assuntos/carta-de-servicos/migracao/prorrogar-estada-no-brasil)

Las reglas cambian, así que revisa estos enlaces unos días antes de salir. Con los documentos en orden, arma tu itinerario día por día en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "requisitos-para-viajar-a-brasil-desde-mexico",
    title: "Requisitos para viajar a Brasil desde México: ¿necesitas visa?",
    excerpt:
      "Los mexicanos no necesitan visa para estancias de turismo de hasta 90 días en Brasil, pero sí pasaporte, boleto de salida y comprobantes.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/requisitos-para-viajar-a-brasil-desde-mexico/1400/700",
    galleryImages: gallery("requisitos-para-viajar-a-brasil-desde-mexico"),
    body: `# Requisitos para viajar a Brasil desde México: ¿necesitas visa?

La duda más frecuente al viajar de México a Brasil es la visa. La respuesta oficial vigente es que **los ciudadanos mexicanos no necesitan visa** para estancias de turismo de hasta 90 días, pero sí pasaporte y algunos comprobantes.

## Visa: qué dice hoy la fuente oficial

El [Consulado General de Brasil en México](https://www.gov.br/mre/pt-br/consulado-geral-do-brasil-mexico/servicios-para-extranjeros/visa-de-turismo-e-de-negocios-vivis) indica que los ciudadanos mexicanos no necesitan visa para estancias de hasta 90 días por turismo o negocios. El [Cuadro General de Régimen de Visas de Itamaraty](https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/quadro-geral-de-regime-de-vistos-para-entrada-de-estrangeiros-no-brasil) coincide: México figura con exención de visa por hasta 90 días.

Por qué hay confusión:

- La visa electrónica de Brasil se aplica, según el consulado, solo a ciudadanos de Estados Unidos, Canadá y Australia.
- En 2024, la Embajada de Brasil en México publicó un [aviso de licitación](https://www.gov.br/mre/pt-br/embaixada-mexico/futura-licitacao-internacional-para-contratacao-de-plataforma-de-servicos-online-para-solicitacao-de-vistos-future-public-bidding-for-the-development-and-operation-of-an-online-visa-center-plataform-to-process-eletronic-visa-requests-from-mexican-citizens) para una plataforma de visas electrónicas destinada a mexicanos. El consulado no exige hoy esa visa.

Si lees información distinta, prevalece la página del consulado. Revísala antes de comprar tu vuelo.

## Documentos que debes presentar

El cuadro de Itamaraty no contempla el ingreso con identificación nacional para México: necesitas **pasaporte**. El consulado pide a quienes no requieren visa:

- Pasaporte en regla.
- Boleto de avión de entrada y salida de Brasil.
- Comprobante de alojamiento. Si te hospedas en una casa particular, carta de invitación original con firma reconocida ante notario.
- Comprobante de medios económicos para el viaje, con un mínimo equivalente a 170 reales por día.

El consulado no publica una vigencia mínima del pasaporte; confírmala con el consulado y con tu aerolínea.

## Cuánto tiempo puedes quedarte

Hasta **90 días** sin visa. Si quieres quedarte más, la prórroga se solicita en Brasil ante la [Polícia Federal](https://www.gov.br/pf/pt-br/assuntos/carta-de-servicos/migracao/prorrogar-estada-no-brasil), que evalúa si la concede.

## Menores de edad

Según el [Instituto Nacional de Migración](https://www.gob.mx/inm/acciones-y-programas/formato-de-autorizacion-de-salida-del-pais-de-ninas-ninos-adolescentes-y-personas-bajo-tutela-juridica), un menor que sale de México solo o con un tercero mayor de edad necesita el formato de autorización de salida (SAM). No hace falta si viaja con uno o ambos padres.

- Se tramita uno por cada menor y por cada viaje.
- Se registra en el portal del INM y se valida en una de sus oficinas con documentos originales y tres copias.
- Tiene una vigencia de seis meses y solo se usa una vez.
- También se acepta una autorización ante notario o emitida por autoridad judicial.

## Salud y vacunas

El consulado señala que la vacuna contra la fiebre amarilla **no es obligatoria** para entrar. Otras páginas consulares de Brasil la recomiendan si visitas zonas rurales o de selva; infórmate en el [Ministerio de Salud de Brasil](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/f/febre-amarela).

## Cómo llegar

México y Brasil no comparten frontera, así que llegarás en avión. Lleva a la mano el boleto de salida de Brasil, porque forma parte de los documentos de ingreso.

## Si vives en México pero no eres mexicano

La regla depende de tu nacionalidad. Si necesitas visa de visita, se solicita en el [Consulado General de Brasil en México](https://www.gov.br/mre/pt-br/consulado-geral-do-brasil-mexico), que recomienda iniciar el trámite con al menos 30 días de anticipación.

## Asistencia consular en Brasil

Guarda el contacto de la [Embajada de México en Brasil](https://embamex.sre.gob.mx/brasil/) y revisa la [ficha de Brasil en la Guía del Viajero de la SRE](https://portales.sre.gob.mx/guiadeviaje/index.php/103-ficha-de-paises/249-brasil).

## Antes de viajar, confirma

- [Visa de turismo y negocios, Consulado General de Brasil en México](https://www.gov.br/mre/pt-br/consulado-geral-do-brasil-mexico/servicios-para-extranjeros/visa-de-turismo-e-de-negocios-vivis)
- [Cuadro General de Régimen de Visas de Itamaraty](https://www.gov.br/mre/pt-br/assuntos/portal-consular/vistos/quadro-geral-de-regime-de-vistos-para-entrada-de-estrangeiros-no-brasil)
- [Formato de salida de menores del INM](https://www.gob.mx/inm/acciones-y-programas/formato-de-autorizacion-de-salida-del-pais-de-ninas-ninos-adolescentes-y-personas-bajo-tutela-juridica)
- [Embajada de México en Brasil](https://embamex.sre.gob.mx/brasil/)
- [Prórroga de estadía ante la Polícia Federal](https://www.gov.br/pf/pt-br/assuntos/carta-de-servicos/migracao/prorrogar-estada-no-brasil)

Las reglas cambian, así que revisa estos enlaces unos días antes de salir. Con el pasaporte listo, arma tu itinerario día por día en el [planificador de RutaBrasil](/planner).`,
  },
];
