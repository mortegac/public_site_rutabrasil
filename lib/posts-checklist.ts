import type { BlogPost } from "./posts";
import { CHECKLIST_DOCS_POSTS } from "./posts-checklist-documentos";

// Guías del checklist del planner (/planner → pestaña Checklist). El primer ítem
// (documentos) tiene un post por país de origen; los slugs están enlazados desde
// public/planner.html (CHECK_POSTS y DOCS_POSTS): no renombrarlos sin actualizarlo.

const gallery = (seed: string) =>
  Array.from({ length: 6 }, (_, i) => `https://picsum.photos/seed/${seed}-g${i + 1}/900/600`);

export const CHECKLIST_POSTS: BlogPost[] = [
  ...CHECKLIST_DOCS_POSTS,
  {
    slug: "confirmar-alojamiento-y-transporte-brasil",
    title: "Cómo confirmar tu alojamiento y transporte en Brasil",
    excerpt:
      "Lista práctica para reconfirmar reservas, traslados, vuelos internos, buses y alquiler de auto en Brasil antes de salir de casa.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/confirmar-alojamiento-y-transporte-brasil/1400/700",
    galleryImages: gallery("confirmar-alojamiento-y-transporte-brasil"),
    body: `# Cómo confirmar tu alojamiento y transporte en Brasil

Unos días antes de salir, dedica una hora a revisar cada reserva. Un error en una fecha o una dirección mal entendida cuesta mucho más cuando ya estás en destino.

## Reconfirma cada reserva

- Entra a la plataforma o escribe al alojamiento y verifica que la reserva sigue activa, con las fechas, el número de huéspedes y el tipo de habitación correctos.
- Comprueba que el nombre de la reserva coincide con tu documento.
- Revisa qué ya pagaste y qué se paga al llegar, y en qué moneda.
- Avisa tu hora estimada de llegada, sobre todo si llegas de noche.

## Qué revisar en el alojamiento

- **Política de cancelación**: hasta qué fecha puedes cancelar o cambiar sin costo.
- **Horario de check-in y check-out**: pregunta si hay recepción las 24 horas o si guardan equipaje.
- **Ubicación exacta**: busca la dirección en el mapa y mide la distancia real a la playa o a las atracciones que te interesan. El nombre de un barrio o de una playa en el anuncio no garantiza que estés cerca.
- **Servicios incluidos**: desayuno, aire acondicionado, wifi y estacionamiento, si vas en auto.

## Traslado desde el aeropuerto

Define antes de viajar cómo llegarás al alojamiento. Pregunta si ofrece traslado y compáralo con un taxi o una app de transporte. Guarda la dirección completa por escrito para mostrársela al conductor.

## Apps de transporte

En Brasil funcionan [Uber](https://www.uber.com/br/pt-br/) y [99](https://99app.com/), una app local que declara operar en miles de ciudades del país. La disponibilidad cambia según la ciudad y el aeropuerto, así que instala ambas y configura tu medio de pago antes de viajar.

## Vuelos internos

Las principales aerolíneas para moverse dentro del país son [LATAM](https://www.latamairlines.com/), [GOL](https://www.voegol.com.br/) y [Azul](https://www.voeazul.com.br/). Antes de salir:

- Verifica horarios y aeropuerto en el sitio o la app de la aerolínea: algunas ciudades tienen más de un aeropuerto.
- Revisa el equipaje incluido en tu tarifa.
- Lleva el mismo documento con el que entraste al país.
- Consulta tus derechos como pasajero en la [ANAC](https://www.gov.br/anac/pt-br/assuntos/passageiros), la autoridad de aviación civil.

## Buses de larga distancia

Los buses interestatales están regulados por la [ANTT](https://www.gov.br/antt/pt-br/assuntos/passageiros). Según la agencia, el embarque se hace en terminales o paradas oficiales y el pasajero tiene derechos como el reembolso del pasaje. Puedes consultar las líneas autorizadas en su [buscador de horarios](https://quadros-horarios.antt.gov.br/). Lleva tu documento: el pasaje es nominativo y se verifica al subir. Llega con anticipación a la terminal.

## Alquiler de auto

Para conducir en Brasil como turista, [Senatran](https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-Senatran/carteira-internacional) indica que debes llevar:

- Tu licencia extranjera original y vigente.
- Un documento de identificación.
- Un comprobante de tu fecha de entrada al país.

Con eso puedes conducir hasta 180 días. La [guía de la Policía Rodoviaria Federal](https://www.gov.br/prf/pt-br/seguranca-viaria/orientacoes-de-viagem/CartilhaMercosul2024Versao7_Espanhol.pdf/@@display-file/file) agrega que el conductor debe ser mayor de 18 años y que no se exige traducción jurada. En algunos casos puede pedirse además el Permiso Internacional de Conducir: confírmalo con Senatran y con la empresa de alquiler.

Cada empresa fija sus propias condiciones de edad mínima, tarjeta y garantía. Pídelas por escrito antes de reservar y revisa qué cubre el seguro incluido.

## Guarda todo sin conexión

- Descarga en el teléfono los comprobantes de alojamiento, vuelos, buses y auto, en PDF o captura de pantalla.
- Envíate una copia por correo y compártela con alguien de confianza.
- Descarga el mapa de cada ciudad para usarlo sin internet.
- Anota aparte las direcciones y los teléfonos de cada alojamiento.

Con todo confirmado, organiza tu viaje día por día en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "seguro-de-viaje-brasil",
    title: "Seguro de viaje para Brasil: ¿es obligatorio y qué debe cubrir?",
    excerpt:
      "Brasil no exige seguro de viaje a los turistas, pero la salud pública solo resuelve urgencias. Revisa qué debe cubrir tu póliza y qué hacer en una emergencia.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/seguro-de-viaje-brasil/1400/700",
    galleryImages: gallery("seguro-de-viaje-brasil"),
    body: `# Seguro de viaje para Brasil: ¿es obligatorio y qué debe cubrir?

Un accidente en la playa o una infección estomacal pueden arruinar el presupuesto de cualquier viaje. Antes de marcar esta tarea como lista, revisa estos puntos.

## ¿Es obligatorio para entrar a Brasil?

Hoy Brasil no tiene una ley vigente que exija seguro de viaje a los turistas. Existe un proyecto de ley que busca hacerlo obligatorio para ciertos visitantes, pero sigue en trámite en la Cámara de Diputados y no ha sido aprobado de forma definitiva. Puedes ver su estado en la [ficha oficial del PL 5179/2019](https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2221428). Como las reglas pueden cambiar, confírmalo unas semanas antes de viajar.

Que no sea obligatorio no significa que sea prescindible.

## Qué ofrece la salud pública (SUS) y dónde se queda corta

El Ministerio de Salud de Brasil indica que los turistas extranjeros con problemas de salud pueden acudir a la red de urgencias del Sistema Único de Salud (SUS) y que esos servicios son gratuitos. Lo explica en su página [Durante sua estadia](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-do-viajante/durante-sua-estadia). Las UPA 24h atienden cuadros agudos, estabilizan al paciente y hacen el diagnóstico inicial.

En la práctica, esa red está pensada para urgencias. No paga una clínica privada, no organiza tu regreso a casa, no cubre a un acompañante ni resuelve el equipaje perdido o un vuelo cancelado. Tampoco garantiza atención en español. Para todo eso sirve el seguro.

## Qué debe cubrir tu póliza

| Cobertura | Qué revisar |
|---|---|
| Gastos médicos y hospitalización | Monto máximo y si la aseguradora paga directo o te reembolsa |
| Repatriación sanitaria y funeraria | Que esté incluida y con qué límite |
| Actividades de aventura y acuáticas | Buceo, surf, senderismo, paseos en buggy o lancha suelen estar excluidos del plan básico |
| Equipaje | Pérdida, robo y demora, con sus topes |
| Cancelación o interrupción del viaje | Causas aceptadas y plazo para contratarla |
| Condiciones preexistentes | Si tu plan las cubre o las excluye |

Lee las exclusiones antes de pagar: es donde aparecen las sorpresas.

## Revisa primero tu tarjeta de crédito

Muchas tarjetas de crédito incluyen asistencia al viajero, pero las condiciones cambian según el banco y el tipo de tarjeta. Pregunta a tu banco:

- Si la cobertura se activa sola o si debes pagar los pasajes con esa tarjeta
- Si necesitas emitir un certificado antes de salir
- Cuántos días de viaje cubre y a quiénes de tu familia incluye
- Montos máximos y deportes excluidos

Si la cobertura es baja o no incluye las actividades que harás, compleméntala con una póliza aparte.

## Qué llevar contigo

- Número de póliza y nombre del titular
- Teléfono de asistencia 24 horas y un canal alternativo de contacto
- Copia de la póliza en el celular, disponible sin conexión, y otra impresa
- Lista de medicamentos que tomas y alergias
- Los mismos datos compartidos con tu acompañante o un familiar

## Qué hacer en una emergencia médica

- **Riesgo de vida:** llama al [SAMU 192](https://www.gov.br/saude/pt-br/composicao/saes/samu-192). Es gratuito, funciona las 24 horas y se puede marcar desde teléfono fijo o celular.
- **Accidentes, ahogamientos o incendios:** el Cuerpo de Bomberos atiende en el 193.
- **Robo o violencia:** la Policía Militar atiende en el 190.
- **Urgencia sin riesgo de vida:** acude a la UPA 24h más cercana o contacta a tu seguro para que te indique una clínica.

Avisa a la central de asistencia de tu seguro lo antes posible: muchas pólizas exigen su autorización previa para cubrir los gastos. Guarda informes médicos, recetas y recibos por si debes pedir un reembolso.

Con el seguro resuelto, arma tu itinerario día por día, con el presupuesto en tu moneda, en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "medios-de-pago-y-efectivo-brasil",
    title: "Medios de pago y efectivo en Brasil: tarjetas, Pix y reales",
    excerpt:
      "Cómo pagar en Brasil con tarjeta, qué pasa con Pix si eres turista, dónde retirar y cambiar reales y cuánto efectivo conviene llevar.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/medios-de-pago-y-efectivo-brasil/1400/700",
    galleryImages: gallery("medios-de-pago-y-efectivo-brasil"),
    body: `# Medios de pago y efectivo en Brasil: tarjetas, Pix y reales

En Brasil casi todo se paga con tarjeta o celular, pero conviene llegar con más de una opción. Esto es lo que debes preparar.

## Tarjetas internacionales

Según la [Cartilha de Câmbio 2026 del Banco Central do Brasil](https://www.bcb.gov.br/content/estabilidadefinanceira/politica_cambial/Cartilha_cambio_2026.pdf), las tarjetas de uso internacional, incluidas las prepagas, son ampliamente aceptadas en el país y permiten retirar reales en cajeros automáticos.

El costo final de cada compra depende de tu banco: tipo de cambio aplicado, comisión por operación en el exterior e impuestos de tu país. Esas cifras varían mucho, así que pregunta a tu banco antes de viajar. Si el terminal te ofrece pagar en tu moneda en vez de en reales, compara: esa conversión la fija el comercio y no tu banco.

## Qué es el IOF

El IOF es un impuesto brasileño sobre operaciones financieras. Como turista lo encontrarás al cambiar dinero: el Banco Central explica que el Valor Efectivo Total (VET) de una operación de cambio ya incluye la tasa de cambio, el IOF y las tarifas. Pide siempre el VET; la institución está obligada a informarlo y a incluirlo en el recibo.

## Pix: qué es y si puedes usarlo

[Pix](https://www.bcb.gov.br/estabilidadefinanceira/pix) es el sistema de pagos instantáneos creado por el Banco Central. Funciona todos los días a toda hora, y verás su código QR en tiendas, restaurantes y puestos de playa.

Para usarlo se necesita una cuenta en una institución participante en Brasil, y abrirla suele exigir documentación brasileña, como el CPF. Por eso la mayoría de los turistas no puede usar Pix directamente. Algunas billeteras o cuentas digitales de otros países ofrecen pagar códigos QR de Pix mediante intermediarios; no es un servicio del Banco Central, así que confirma con tu proveedor si funciona, cuánto cobra y qué tipo de cambio aplica. No dependas solo de Pix.

## Retirar reales en cajeros

La red [Banco24Horas](https://www.banco24horas.com.br/para-voce/banco24Horas-english) informa que sus cajeros aceptan tarjetas internacionales Visa, Plus, Mastercard, Maestro, Cirrus, Diners, Discover y UnionPay. Ten en cuenta:

- El límite por retiro y la comisión dependen del cajero y de tu banco; consúltalos antes de viajar
- Un retiro con tarjeta de crédito funciona como préstamo y puede generar intereses
- Usa cajeros dentro de bancos, centros comerciales o aeropuertos, de día
- Cubre el teclado y guarda el dinero antes de salir

## Cuánto efectivo llevar

No hay una cifra única. Lleva una cantidad moderada en reales, en billetes chicos, para:

- Vendedores de playa y puestos callejeros
- Pueblos pequeños, islas y lugares con mala señal, donde los terminales fallan
- Propinas, transporte local y compras menores

Reparte el efectivo entre varios lugares y deja una reserva en el alojamiento.

## Dónde cambiar dinero

| Opción | Qué tener en cuenta |
|---|---|
| Casa de cambio o banco autorizado | Entrega recibo e informa el VET; compara entre varias |
| Aeropuerto | Práctico al llegar; compara su VET antes de cambiar montos grandes |
| Cambio informal en la calle | Es ilegal y no tienes garantía ni recibo |

El Banco Central indica que quien llega con moneda extranjera puede venderla a cualquier institución autorizada o a su corresponsal, y recibir hasta 10 mil reales en efectivo por operación de venta. Lleva tu documento de identidad. Para comparar, consulta el [ranking de VET](https://www.bcb.gov.br/estabilidadefinanceira/rankingvet). Si entras al país con más del equivalente a 10 mil dólares, debes declararlo ante la autoridad tributaria brasileña.

## Antes de salir

- Avisa a tu banco las fechas y el destino, o activa el uso internacional en su aplicación
- Verifica tus límites diarios de compra y retiro
- Lleva una segunda tarjeta, idealmente de otra marca o banco, guardada aparte
- Anota los teléfonos para bloquear tus tarjetas desde el exterior

Con los pagos resueltos, arma tu itinerario día por día, con el presupuesto en tu moneda, en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "internet-en-brasil-esim-chip-roaming",
    title: "Internet en Brasil: roaming, eSIM o chip local",
    excerpt:
      "Roaming, eSIM de viajero o chip prepago brasileño: cuándo conviene cada opción, qué pasa con el CPF y qué descargar antes de salir.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/internet-en-brasil-esim-chip-roaming/1400/700",
    galleryImages: gallery("internet-en-brasil-esim-chip-roaming"),
    body: `# Internet en Brasil: roaming, eSIM o chip local

En Brasil casi todo pasa por el teléfono: los mapas, los traslados y la comunicación con posadas, agencias y restaurantes, que suelen atender por [WhatsApp](https://www.whatsapp.com/). Conviene resolver la conexión antes de viajar. Tienes tres caminos y ninguno es el mejor para todos.

## Las tres opciones

| Opción | Cuándo conviene | Qué revisar antes |
|---|---|---|
| Roaming de tu operador | Viajes cortos o si tu plan ya incluye Brasil | Tarifa diaria, límite de datos y cómo activarlo |
| eSIM para viajeros | Quieres llegar conectado sin buscar una tienda | Que tu teléfono admita eSIM y esté desbloqueado |
| Chip prepago brasileño | Estadías largas o si necesitas un número local | Requisitos de registro para extranjeros |

## Roaming de tu operador

Es lo más simple: aterrizas y funciona. El riesgo es el costo. Antes de salir, revisa en la app o el sitio de tu operador si tu plan incluye Brasil, cuánto cobra por día o por paquete y si debes activarlo tú. Si no lo vas a usar, desactiva los datos en roaming para evitar cargos inesperados.

## eSIM para viajeros

Una eSIM es una SIM digital que compras por internet e instalas con un código QR, sin cambiar el chip físico. Existen muchos proveedores con paquetes de datos para Brasil; compara cantidad de datos, días de vigencia y si permite compartir internet. Antes de pagar, confirma dos cosas:

- **Compatibilidad**: no todos los teléfonos admiten eSIM. Consulta el sitio del fabricante; Apple, por ejemplo, explica [cómo configurar una eSIM en el iPhone](https://support.apple.com/es-lamr/118669).
- **Desbloqueo**: un equipo bloqueado por tu operador no acepta líneas de otra empresa. Apple explica [cómo desbloquear el iPhone para usarlo con otro operador](https://support.apple.com/es-lamr/109316); con otras marcas, pregúntale a tu operador.

Ten en cuenta que muchas eSIM de viaje son solo de datos y no incluyen un número brasileño. Instálala con Wi-Fi antes de salir de casa.

## Chip prepago de una operadora brasileña

Las operadoras con red nacional son [Vivo](https://www.vivo.com.br/), [Claro](https://www.claro.com.br/) y [TIM](https://www.tim.com.br/). El punto delicado es el registro: en Brasil toda línea prepaga debe quedar asociada a su titular, como explica [Anatel](https://www.gov.br/anatel/pt-br/dados/utilidade-publica/cadastro-pre-pago), y el trámite habitual pide un CPF, el número fiscal brasileño que un turista no tiene.

Lo que sí se puede verificar: Claro indica en su [página de registro de prepago](https://www.claro.com.br/cadastro-pre) que los extranjeros sin CPF solo pueden activar la línea en una tienda propia de la operadora, con nombre completo y número de pasaporte. Por eso:

- Compra el chip en una tienda oficial de la operadora, no en un quiosco, y lleva tu pasaporte.
- Pide que lo dejen activado y funcionando antes de salir del local.
- Las condiciones cambian según la operadora y la tienda; confirma en su sitio antes de contar con esta opción. Claro también publica [planes para extranjeros](https://www.claro.com.br/celular/flex/flex-pass-english).

## Wi-Fi y lo que conviene descargar antes

Es habitual encontrar Wi-Fi en alojamientos y aeropuertos, pero la calidad varía mucho, sobre todo en playas e islas alejadas. Pregunta a tu alojamiento si lo necesitas para trabajar. Antes de viajar:

- Descarga las zonas que visitarás para [usar Google Maps sin conexión](https://support.google.com/maps/answer/6291838?hl=es-419).
- Baja el portugués para [traducir sin conexión con Google Translate](https://support.google.com/translate/answer/6142473?hl=es-419).
- Instala las apps de transporte más usadas, como [Uber](https://www.uber.com/) y [99](https://99app.com/), y configura el pago con conexión estable.
- Guarda reservas, pasajes y direcciones en el teléfono.

## Seguridad en redes públicas

- Evita entrar a tu banco o hacer pagos en un Wi-Fi abierto; usa tus datos móviles.
- Comprueba con el personal el nombre exacto de la red antes de conectarte.
- Desactiva la conexión automática a redes abiertas y mantén la verificación en dos pasos en tus cuentas.

Con la conexión resuelta, arma tu itinerario día por día en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "clima-y-mareas-en-brasil",
    title: "Clima y mareas en Brasil: dónde consultarlos",
    excerpt:
      "El clima de Brasil cambia por región y la marea decide muchos paseos. Dónde ver el pronóstico y las tablas oficiales, y cómo leerlas.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/clima-y-mareas-en-brasil/1400/700",
    galleryImages: gallery("clima-y-mareas-en-brasil"),
    body: `# Clima y mareas en Brasil: dónde consultarlos

Brasil es tan grande que no existe una sola "temporada buena". El clima cambia por región y, en buena parte de la costa, la marea decide si un paseo vale la pena. Estas son las fuentes oficiales y la forma de leerlas.

## Las estaciones cambian según la región

Brasil está casi entero en el hemisferio sur: el invierno va de junio a septiembre, al revés que en México o Colombia. El [INMET](https://portal.inmet.gov.br/), el instituto meteorológico oficial, describe un patrón general que conviene conocer:

| Región | Qué esperar |
|---|---|
| Sur | Inviernos fríos, con heladas y, a veces, nieve en las sierras |
| Sudeste y Centro-Oeste | El invierno es el periodo menos lluvioso |
| Litoral este del Nordeste | Calor todo el año; el invierno concentra más lluvia |
| Amazonia y Pantanal | Una época de lluvias y otra seca, con fechas que varían por zona |

Es una guía general: cada año es distinto, así que confirma siempre con el pronóstico.

## Dónde ver el pronóstico oficial

- **[INMET](https://portal.inmet.gov.br/)**: pronóstico por ciudad para los próximos días.
- **[Avisos del INMET](https://avisos.inmet.gov.br/)**: avisos de tiempo severo, como lluvias intensas, vientos o temporales.
- **[CPTEC/INPE](https://www.cptec.inpe.br/)**: centro de pronóstico del instituto espacial brasileño, útil como segunda fuente.

## Por qué la marea decide algunos paseos

- **Piscinas naturales**: en Maragogi o Porto de Galinhas, los arrecifes forman piscinas que solo se disfrutan con marea baja. Con marea alta el arrecife queda cubierto. Mira [cómo leer las mareas de Maragogi](/blog/maragogi-cuando-viajar).
- **Playas que se achican**: algunas franjas de arena casi desaparecen con marea alta, y ciertas caminatas por la orilla solo son posibles con marea baja.
- **Lençóis Maranhenses**: aquí no manda la marea, sino la lluvia. Según el [ICMBio](https://www.gov.br/icmbio/pt-br/assuntos/noticias/ultimas-noticias/lencois-maranhenses-encantam-visitantes), la época seca empieza en mayo y las lagunas suelen seguir llenas hasta agosto; entre noviembre y enero tienen poca agua.

## Cómo leer una tabla de mareas

La fuente oficial son las [tablas de mareas de la Marinha do Brasil](https://www.marinha.mil.br/chm/tabuas-de-mare), publicadas por puerto. Para usarlas:

- **Elige el puerto más cercano** a tu playa y busca la fecha. En la playa los horarios pueden diferir un poco de los del puerto.
- **Ubica la marea baja (baixa-mar)**: cada día trae varias horas con una altura en metros. Los valores más bajos son la baixa-mar y los más altos, la marea alta (preamar). Cuanto menor sea el número, más se retira el mar.
- **Calcula tu ventana**: la marea baja es un momento, no un día completo. Organiza el paseo alrededor de esa hora y confirma con el operador a qué hora sale.

La tabla predice la marea astronómica. El viento y el mal tiempo pueden alterar el nivel real del mar, así que cruza siempre la tabla con el pronóstico.

## Calidad del agua: la balneabilidade

Los organismos ambientales de varios estados publican informes de balneabilidade, que indican si una playa es apta para el baño según análisis del agua. En Santa Catarina, por ejemplo, los publica el [IMA](https://balneabilidade.ima.sc.gov.br/). Después de lluvias fuertes los resultados pueden empeorar cerca de ríos y desagües. Aquí te explicamos [cómo leer la balneabilidade](/blog/como-leer-balneabilidade-santa-catarina).

## Revisa otra vez el día anterior

- Consulta el pronóstico y los avisos la víspera de cualquier paseo en barco.
- Confirma con el operador que la salida se mantiene y a qué hora.
- Deja un día libre de margen por si el paseo se reprograma por viento o lluvia.

Cuando tengas claras las fechas, organiza tus paseos día por día en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "contactos-de-emergencia-en-brasil",
    title: "Contactos de emergencia en Brasil: qué números guardar",
    excerpt:
      "Los números de emergencia de Brasil, cómo ubicar tu consulado y qué hacer si pierdes el pasaporte. Guárdalos antes de viajar.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/contactos-de-emergencia-en-brasil/1400/700",
    galleryImages: gallery("contactos-de-emergencia-en-brasil"),
    body: `# Contactos de emergencia en Brasil: qué números guardar

Guardar los contactos de emergencia toma diez minutos y te ahorra buscar un número en el peor momento. Anótalos en el celular y también en un papel dentro de tu equipaje, por si te quedas sin batería o sin teléfono.

## Números nacionales de emergencia

Son números cortos de tres dígitos que funcionan en todo el país.

| Servicio | Número |
|---|---|
| Polícia Militar (emergencias policiales) | 190 |
| Polícia Rodoviária Federal (carreteras federales) | 191 |
| SAMU (ambulancia y urgencias médicas) | 192 |
| Corpo de Bombeiros (incendios y rescates) | 193 |
| Central de Atendimento à Mulher | 180 |

- El [SAMU 192](https://www.gov.br/saude/pt-br/composicao/saes/samu-192) es gratuito, atiende las 24 horas y la llamada no tiene costo desde teléfono fijo o celular, según el Ministério da Saúde.
- La [Polícia Rodoviária Federal](https://www.gov.br/prf/pt-br/acesso-a-informacao/perguntas-frequentes-1) indica el 191 para información, denuncias o emergencias en carreteras federales. Tenlo presente si alquilas auto.
- El [Ligue 180](https://www.gov.br/mulheres/pt-br/ligue180) orienta y recibe denuncias de violencia contra mujeres, gratis y las 24 horas. Ante un peligro inmediato, el número es el 190.

Algunos destinos tienen comisarías especializadas en turistas. En Río de Janeiro existe la DEAT (Delegacia Especial de Apoio ao Turista), en Leblon, cuya dirección y teléfonos publica [Riotur](https://riotur.rio/editorial/informacoes-uteis/). Pregunta en tu alojamiento si tu ciudad tiene una.

## Tu embajada y tu consulado

Busca el consulado más cercano a tu ruta, no solo la embajada en Brasilia, y guarda dirección, teléfono y número de guardia o emergencia si lo publican. Parte siempre de la página oficial de tu país:

- Argentina: [representaciones de la Cancillería](https://www.cancilleria.gob.ar/es/representaciones)
- Chile: [servicios consulares](https://www.consulado.gob.cl/)
- Uruguay: [Ministerio de Relaciones Exteriores](https://www.gub.uy/ministerio-relaciones-exteriores/)
- Paraguay: [Ministerio de Relaciones Exteriores](https://www.mre.gov.py/)
- Colombia: [Cancillería](https://www.cancilleria.gov.co/)
- Perú: [Ministerio de Relaciones Exteriores](https://www.gob.pe/rree)
- México: [Embajada de México en Brasil](https://embamex.sre.gob.mx/brasil/)

## Qué más conviene guardar

- **Seguro de viaje:** teléfono de asistencia y número de póliza.
- **Banco:** los números para bloquear tus tarjetas desde el exterior. Búscalos en la página o en la app oficial de tu banco antes de salir.
- **Alojamiento:** dirección completa y teléfono de cada lugar donde duermas, útil para un taxi o para decir dónde estás al pedir ayuda.
- **Un contacto en casa:** alguien que tenga tu itinerario y copias de tus documentos.

## Copias de tus documentos

Lleva una copia en papel de tu pasaporte o documento de identidad, separada del original, y una copia digital que puedas abrir sin conexión. Suma la póliza del seguro y las reservas. Envíate todo también por correo electrónico para recuperarlo desde otro dispositivo.

## Si pierdes o te roban el pasaporte o el documento

- **Haz la denuncia policial.** En Brasil se llama boletim de ocorrência y es el comprobante que suelen pedirte después el consulado y el seguro.
- **Revisa si puedes hacerla en línea.** El [registro de ocurrencia policial en línea](https://www.gov.br/pt-br/servicos/registrar-ocorrencia-policial-online) del gobierno federal solo cubre hechos ocurridos en los estados adheridos y exige ser mayor de 18 años y tener una cuenta gov.br. Varios estados tienen su propia delegacia virtual con requisitos distintos. Si no puedes usarlas, ve a la comisaría más cercana.
- **Contacta a tu consulado.** Allí te indican cómo reponer el documento o qué necesitas para seguir viaje o volver a tu país.
- **Bloquea tus tarjetas** si también se perdieron y avisa a tu seguro.

Los requisitos cambian según el estado y el país, así que confirma siempre en las páginas oficiales enlazadas.

Con tus contactos guardados, arma tu itinerario día por día en el [planificador de RutaBrasil](/planner).`,
  },
  {
    slug: "equipaje-para-brasil-que-llevar",
    title: "Equipaje para Brasil: qué llevar según tu destino",
    excerpt:
      "Ropa por región, enchufes y voltaje, medicamentos, qué no pasar por la aduana y equipaje de mano en vuelos internos.",
    category: "Tips",
    readTime: 3,
    publishedAt: "2026-12-11",
    heroImage: "https://picsum.photos/seed/equipaje-para-brasil-que-llevar/1400/700",
    galleryImages: gallery("equipaje-para-brasil-que-llevar"),
    body: `# Equipaje para Brasil: qué llevar según tu destino

Brasil es enorme y no se empaca igual para una playa del nordeste que para el sur en invierno. Esta lista te ayuda a llevar lo necesario sin cargar de más.

## Ropa según región y época

- **Norte y nordeste:** clima tropical. Lleva ropa liviana y de secado rápido, traje de baño y una capa fina para el aire acondicionado de buses y aviones.
- **Sur y zonas de sierra:** el invierno va de junio a septiembre y puede traer frío de verdad. Los pronósticos del [INMET](https://portal.inmet.gov.br/noticias/inverno-2026-confira-a-previsao-para-a-estacao) incluyen heladas en la región Sur. Suma abrigo, pantalón largo y calzado cerrado.
- **Lluvia:** una chaqueta impermeable liviana sirve en cualquier región. Antes de cerrar la maleta, revisa el pronóstico de cada destino.

## Playa, sol e insectos

- Protector solar, sombrero o gorra y lentes de sol. Una camiseta con protección UV ayuda en paseos largos en barco.
- Repelente. El [Ministério da Saúde](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/d/dengue/faq/dengue/como-se-prevenir-da-dengue) recomienda, para prevenir el dengue, repelentes a base de DEET, IR3535 o icaridina sobre la piel expuesta, siguiendo las indicaciones del fabricante.
- Sandalias para la playa y un calzado cerrado con buen agarre para senderos. En dunas y cascadas sirven sandalias con correa o zapatos de agua.
- Una mochila pequeña para el día y una bolsa estanca para proteger celular y documentos en lanchas y paseos en barco.

## Enchufes y voltaje

Brasil usa su propio estándar de enchufes, definido por la norma NBR 14136 que explica el [Inmetro](https://www.gov.br/inmetro/pt-br/acesso-a-informacao/perguntas-frequentes/avaliacao-da-conformidade/plugues-e-tomadas). Es el tipo N, de patas redondas, así que los enchufes de patas planas necesitan adaptador.

El voltaje no es único: según la ciudad es de 127 V o 220 V. Como referencia, los estados de Río de Janeiro y São Paulo usan mayormente 127 V, mientras que Ceará, Pernambuco o Santa Catarina usan 220 V, y hay ciudades que difieren de su propio estado, como muestra esta [tabla de voltajes por estado](https://www.worldstandards.eu/electricity/plug-voltage-by-country/brazil). Revisa que tus cargadores sean bivolt (la etiqueta debe decir 100–240 V) y pregunta en tu alojamiento antes de conectar una plancha o un secador de pelo.

## Medicamentos y documentos

- Lleva tus medicamentos en el envase original y con la receta médica, en cantidad acorde a tu estadía. Las [reglas de equipaje de Anvisa](https://www.gov.br/anvisa/pt-br/assuntos/paf/regras-de-bagagem) solo admiten medicamentos para uso personal y los de control especial exigen receta. Guárdalos en el equipaje de mano.
- Documento de viaje, póliza del seguro y reservas, con copia en papel y copia digital disponible sin conexión.

## Qué no llevar: control en la aduana

Brasil controla el ingreso de productos de origen animal y vegetal en el equipaje. Frutas, plantas, semillas, quesos, carnes, pescado y miel están entre los productos que el Ministerio de Agricultura señala como riesgosos, y lo que no cumple los requisitos puede ser destruido. Las reglas se actualizaron con una norma de diciembre de 2025. Antes de empacar comida, revisa la [lista de bienes permitidos y prohibidos del Vigiagro](https://www.gov.br/agricultura/pt-br/assuntos/vigilancia-agropecuaria/viajantes-e-bagagens/lista-de-bens-agropecuarios-que-podem-ou-nao-ingressar-no-brasil) y, si tienes dudas, declara lo que llevas. Para el resto de las normas aduaneras, consulta la página de [viajes internacionales de la Receita Federal](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/viagens-internacionais).

## Equipaje de mano en vuelos internos

Según la [ANAC](https://www.gov.br/anac/pt-br/noticias/2025/regras-sobre-bagagem-de-mao-em-voos-domesticos-nao-sofreram-alteracoes), en vuelos domésticos tienes derecho a llevar hasta 10 kg de equipaje de mano sin costo, pero cada aerolínea define las dimensiones y puede cobrar el exceso. El equipaje despachado depende de la tarifa. Confirma siempre las medidas y condiciones en la página de tu aerolínea antes de comprar.

Con la maleta resuelta, arma tu itinerario día por día en el [planificador de RutaBrasil](/planner).`,
  },
];
