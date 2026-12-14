import type { BlogPost } from "./posts";

const IMG = "/images/rio-2";
const base = { publishedAt: "2026-12-14", galleryImages: [] as string[] };

export const RIO_POSTS_2: BlogPost[] = [
  {
    ...base,
    slug: "playas-secretas-de-rio-de-janeiro",
    title: "Playas secretas de Río de Janeiro: 5 rincones lejos de la multitud",
    excerpt:
      "Prainha, Secreto, Joatinga, Grumari y Perigoso: cómo llegar a cada una, qué riesgos tiene y qué cambia en el verano 2027.",
    category: "Playas",
    readTime: 4,
    heroImage: `${IMG}/grumari.jpg`,
    body: `# Playas secretas de Río de Janeiro

Más allá de Copacabana e Ipanema hay playas rodeadas de selva. La selección es de [@visitrio](https://www.instagram.com/p/Dgs3abRlG70/); los accesos y advertencias los revisamos en diciembre de 2026.

**Este verano:** los fines de semana, de 7 h a 21 h, hay [controles de acceso y revisión de bolsos en las playas](https://ncnews.com.br/2026/12/11/rio-tera-revistas-nas-praias-para-barrar-armas-drogas-e-caixas-de-som-no-verao/), y no se permiten parlantes. En Prainha y Grumari se limita la cantidad de autos.

## Prainha
[Ver en Google Maps](https://www.google.com/maps/search/?api=1&query=Prainha%2C+Recreio+dos+Bandeirantes%2C+Rio+de+Janeiro)

![Prainha, entre cerros y mar](${IMG}/prainha.jpg)

Selva de un lado, mar azul del otro y muy buenas olas para surf. Se llega en auto, taxi o aplicación. Los cupos de estacionamiento son pocos: ve temprano.

## Praia do Secreto
[Ver en Google Maps](https://www.google.com/maps/search/?api=1&query=-23.0364287%2C-43.4953014)

![Piscina natural de Praia do Secreto](${IMG}/secreto.jpg)

Es una piscina natural entre rocas, de agua transparente y casi sin arena, entre Praia da Macumba y Prainha, en el Recreio dos Bandeirantes. Es pequeña, así que se llena rápido. Puedes leer opiniones de otros viajeros en [Tripadvisor](https://www.tripadvisor.cl/Attraction_Review-g303506-d7834914-Reviews-Praia_do_Secreto-Rio_de_Janeiro_State_of_Rio_de_Janeiro.html).

### Cómo llegar

![Mapa de la ruta desde el Recreio hasta Praia do Secreto](${IMG}/mapa-secreto.jpg)

- **En auto:** desde el Recreio sigue la costa por Praia da Macumba y continúa por Estrada do Pontal hacia la Avenida Estado da Guanabara. En el mapa son unos 2,5 km. Guíate por el punto del mapa más que por un número de calle.
- **En transporte público:** toma el metro hasta Jardim Oceânico y luego el BRT hasta el Recreio. Desde allí, lo más simple es [una aplicación de transporte](https://www.99app.com/). Acuerda o prevé el regreso, porque la señal de celular es mala.
- **Estacionamiento:** la playa no tiene uno propio. Se usan el Mirante do Roncador, a unos 430 m, o los lugares permitidos en Estrada do Pontal.
- **A pie:** el sendero es corto, de 5 a 15 minutos, pero termina en una bajada por roca de unos 15 metros, resbaladiza. No es accesible para personas con movilidad reducida.

### Antes de ir

![Rocas y oleaje en Praia do Secreto, con la Pedra do Pontal al fondo](${IMG}/secreto-rocas.jpg)

- Ve con **marea baja**, temprano y en día de semana. Con marea alta o mar agitado la piscina es peligrosa.
- No hay salvavidas, baños ni quioscos. Lleva agua y llévate tu basura.
- Las rocas resbalan y se calientan mucho: usa calzado con buen agarre.
- Los fines de semana de verano se [limita el ingreso de vehículos](https://www.em.com.br/nacional/2026/12/7553463-rio-de-janeiro-tera-controle-de-acesso-as-praias-com-revista-de-banhistas-a-partir-deste-domingo.html) en la zona de Prainha y Grumari.

## Joatinga
[Ver en Google Maps](https://www.google.com/maps/search/?api=1&query=Praia+da+Joatinga%2C+Rio+de+Janeiro)

![Praia da Joatinga](${IMG}/joatinga.jpg)

Pequeña, entre São Conrado y Barra. Se entra gratis por un condominio desde la Estrada do Joá: lleva documento, porque la portería puede frenar el ingreso en días llenos. La marea alta cubre la arena. [Guía de acceso](https://planrio.com/joatinga-beach-guide).

## Grumari
[Ver en Google Maps](https://www.google.com/maps/search/?api=1&query=Praia+de+Grumari%2C+Rio+de+Janeiro)

![Praia de Grumari](${IMG}/grumari.jpg)

Sin edificios cerca, solo selva y montaña, con una franja de arena amplia. Igual que Prainha, conviene llegar temprano.

## Praia do Perigoso
[Ver en Google Maps](https://www.google.com/maps/search/?api=1&query=Praia+do+Perigoso%2C+Barra+de+Guaratiba%2C+Rio+de+Janeiro)

![Praia do Perigoso vista desde el sendero](${IMG}/perigoso.jpg)

En Barra de Guaratiba. Solo se llega por sendero (cerca de 1 hora, de dificultad media y con mucho sol) o en bote. No hay servicios: lleva agua, ve temprano y en grupo. [Detalle del sendero](https://www.vamostrilhar.com.br/aventuras/roteiro-da-trilha-da-pedra-da-tartaruga-e-praia-do-perigoso-guaratiba-rj/).\n\n---\n\n**Créditos de las fotos:** [Prainha](https://commons.wikimedia.org/wiki/File:Prainha.BarradaTijuca.JPG) de Freundzehn (dominio público); [Piscina de Secreto](https://commons.wikimedia.org/wiki/File:Praia_do_Secreto_-_Rio.jpg) de VinnyWiki ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)); [Rocas de Secreto](https://commons.wikimedia.org/wiki/File:Praia_do_Secreto_-_Recreio_dos_Bandeirantes.jpg) de Fwellisch ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)); [Joatinga](https://commons.wikimedia.org/wiki/File:Praia_da_Joatinga_%283540816388%29.jpg) de Rodrigo Soldon ([CC BY 2.0](https://creativecommons.org/licenses/by/2.0)); [Grumari](https://commons.wikimedia.org/wiki/File:Praia_de_Grumari_by_Diego_Baravelli_01.jpg) de Diego Baravelli ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)); [Perigoso](https://commons.wikimedia.org/wiki/File:Praia_do_Perigoso_-_Rio.jpg) de VinnyWiki ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)).`,
  },
  {
    ...base,
    slug: "restaurantes-con-vista-en-rio-de-janeiro",
    title: "13 restaurantes con vista en Río de Janeiro",
    excerpt:
      "Rooftops, mesas frente a la bahía de Guanabara y clásicos de barrio: trece lugares para comer mirando Río de Janeiro, ordenados por zona.",
    category: "Guías",
    readTime: 4,
    heroImage: `${IMG}/urca.jpg`,
    body: `# Restaurantes con vista en Río de Janeiro

La selección es de [@rjgourmet](https://www.instagram.com/p/Dg0Bmj_lcWd/), con texto de @maygasparini. En diciembre de 2026 no encontramos señales de cierre de ninguno, pero reserva y confirma horarios antes de ir.

## Santa Teresa
- [Aprazível](https://www.aprazivel.com.br/): cocina brasileña en un ambiente único, con vista a la ciudad.
- [38 by Castelinho](https://www.instagram.com/38bycastelinho/): frutos del mar con vista a la bahía. Confirma que esté atendiendo.

## Urca, Flamengo y Centro
![Atardecer desde la mureta de Urca](${IMG}/urca.jpg)

- [Bar Urca](https://barurca.com.br/): petiscos y cerveza fría en la mureta, frente a la bahía.
- [Clássico Beach Club Urca](https://www.instagram.com/classicobeachclub/): en lo alto del Morro da Urca, dentro del parque del teleférico.
- [Assador Rio's](https://assador.com.br/nossas-lojas/): carnes en rodizio en el Aterro, frente al Pan de Azúcar.
- [Baleia Rio's](http://baleiarios.com.br/): mediterránea y contemporánea en el Aterro.
- [Xian](https://www.xianrio.com.br): asiática, con terraza junto al aeropuerto Santos Dumont. Confirma que esté atendiendo.

## Copacabana
- [Café 18 do Forte](https://www.instagram.com/cafe18doforte): desayuno dentro del Forte, con toda la playa enfrente.
- [Spirit Copa Bar](https://www.fairmont.com/copacabana-rio/dining/spirit-copa-bar/): rooftop del hotel Fairmont.
- [Isabel Lounge](https://hiltoncopacabana.com/gastronomia/isabel-lounge/menu/en/lunch-dinner/): piso 39 del Hilton, vista de 360 grados.

## São Conrado, Jardim Botânico y Zona Norte
- [Masi](https://masirio.com.br/): mediterránea y asiática en el rooftop del Hotel Nacional.
- [Rubaiyat](https://gruporubaiyat.com/en/casa/rubaiyat-rio/): carnes de producción propia, mirando al Jockey Club.
- [Muah](https://www.instagram.com/muahgastrobar/): gastrobar a orillas del mar en Ilha do Governador, para el atardecer.\n\n---\n\n**Créditos de las fotos:** [Urca](https://commons.wikimedia.org/wiki/File:Mureta_da_Urca,_Rio_de_Janeiro.jpg) de Defreitasime ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)).`,
  },
  {
    ...base,
    slug: "pedra-do-sal-como-ir-con-seguridad",
    title: "Pedra do Sal: cómo ir con seguridad y sin caer en estafas",
    excerpt:
      "La roda de samba de los lunes es gratis, pero la zona pide cuidado: a qué hora llegar, cómo volver y qué no hacer.",
    category: "Tips",
    readTime: 3,
    heroImage: "/images/rio/pedra.jpg",
    body: `# Pedra do Sal con seguridad

La Pedra do Sal es uno de los sambas callejeros más queridos de Río de Janeiro. Las recomendaciones base son de [@rioparachilenos.oficial](https://www.instagram.com/p/Dgp7NIulVNs/); los antecedentes los revisamos en prensa.

## Antes de decidir
El entorno es riesgoso. En octubre de 2026 [murió un turista mexicano tras un asalto en la zona](https://www.tribunadosertao.com.br/rj-em-foco/2026/10/02/989224-turista-mexicano-morto-na-pedra-do-sal-apos-assalto-passava-ferias-pela-primeira-vez-no-rio-com-primo-e-amigo), de madrugada, y en mayo [asaltaron a seis extranjeros al salir](https://www.acessa.com/noticias/2026/05/325998-quatro-turistas-americanos-e-dois-russos-sao-assaltados-apos-sairem-da-pedra-do-sal-no-rio.html).

## Cuándo y cómo ir
- **Día:** lunes. La roda va de 19 h a 00 h según [Riotur](https://riotur.rio/evento/roda-de-samba-da-pedra-do-sal-toda-2afeira/).
- **Horario sugerido:** llegar cerca de las 21 h y salir antes de medianoche.
- **Transporte:** ida y vuelta en auto de aplicación, directo desde tu alojamiento.
- **Referencias:** Largo de São Francisco da Prainha, o Rua Argemiro Bulcão, 38.

## Cuidado con las estafas
La entrada es gratuita: es un espacio público. No pagues por supuestas áreas VIP o accesos exclusivos.

## Qué evitar
- Mostrar el teléfono o llevar joyas.
- Caminar por el barrio o esperar el auto lejos de la gente.
- Aceptar ofertas o acercamientos muy efusivos de desconocidos.
- Quedarte hasta la madrugada.

---

**Foto:** [Pedra do Sal](https://commons.wikimedia.org/wiki/File:Pedra_do_Sal_-_Rio_de_Janeiro_-_20240914162829.jpg) de Teresacmatta ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es)).`,
  },
  {
    ...base,
    slug: "5-planes-de-una-manana-en-rio-de-janeiro",
    title: "Río de Janeiro en una mañana: 5 lugares que se sienten como un viaje",
    excerpt:
      "Parque Lage, café en el Forte, Praia Vermelha, Largo do Boticário y Mirante Dona Marta: elige uno y llega temprano.",
    category: "Destinos",
    readTime: 3,
    heroImage: `${IMG}/marta.jpg`,
    body: `# Cinco planes para una mañana en Río de Janeiro

No necesitas un día entero para cambiar de ritmo. La idea es de [@passeio_carioca_](https://www.instagram.com/p/Dg3fn53mLrM/): elige **un solo lugar por mañana** y llega temprano.

## 1. Parque Lage
![El palacete del Parque Lage](${IMG}/lage.jpg)

Rua Jardim Botânico, 414. Gratis, de 8 h a 18 h. El palacete está [cerrado por restauración](https://mancheterio.com.br/palacete-do-parque-lage-tem-reabertura-prevista-para-abril-de-2027/) hasta abril de 2027, según lo previsto; los jardines siguen abiertos ([sitio oficial](https://eavparquelage.rj.gov.br/o-parque)).

## 2. Café en el Forte de Copacabana
Praça Coronel Eugênio Franco, 1. Desayuno frente al mar, de martes a domingo. Se paga la entrada al Forte (los martes es gratis).

## 3. Praia Vermelha y Pista Cláudio Coutinho
![Praia Vermelha, en Urca](${IMG}/vermelha.jpg)

Praça General Tibúrcio, en Urca. Una caminata llana entre roca y mar, gratis, de 6 h a 18 h ([detalle](https://www.vamostrilhar.com.br/aventuras/montanhas/trilha-do-morro-da-urca/)).

## 4. Largo do Boticário
Beco do Boticário, en Cosme Velho: una placita de casas coloniales de colores. Allí funciona el hostel [JO&JOE](https://www.joandjoe.com/en/destinations/rio-de-janeiro/), con restaurante. Es una zona residencial, así que visítala con calma y respeto.

## 5. Mirante Dona Marta
![Vista desde el Mirante Dona Marta](${IMG}/marta.jpg)

Gratis, de 8 h a 17 h, con una de las mejores vistas del Pan de Azúcar ([Parque Nacional da Tijuca](https://parquenacionaldatijuca.rio/locais/mirante-dona-marta/)). **Confirma el estado ese mismo día:** en 2026 tuvo cierres, uno por [una operación policial en la zona](https://ncnews.com.br/2026/06/23/operacao-no-dona-marta-fecha-mirante-turistico-e-termina-com-suspeito-morto-no-rio/). Coordina también el regreso.\n\n---\n\n**Créditos de las fotos:** [Parque Lage](https://commons.wikimedia.org/wiki/File:Palacete_Parque_Lage.jpg) de CarolVieira ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)); [Praia Vermelha](https://commons.wikimedia.org/wiki/File:Praia_Vermelha_beach.jpg) de Zimbres ([CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5)); [Dona Marta](https://commons.wikimedia.org/wiki/File:Mirante_Dona_Marta_para_P%C3%A3o_de_A%C3%A7ucar_e_Ba%C3%ADa_de_Guanabara.JPG) de MKP27091961 ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)).`,
  },
  {
    ...base,
    slug: "compras-baratas-en-rio-saara-uruguaiana",
    title: "Compras baratas en Río de Janeiro: guía del Saara y Uruguaiana",
    excerpt:
      "Souvenirs, camisetas, bolsos y regalos a buen precio en el Centro de Río de Janeiro: cómo llegar, cuándo ir y diez tiendas para empezar.",
    category: "Tips",
    readTime: 3,
    heroImage: `${IMG}/saara.jpg`,
    body: `# Compras en el Saara

Alrededor de Uruguaiana está el gran polo de comercio popular del Centro de Río de Janeiro, conocido como Saara. La lista de tiendas es de [@matheustarzan](https://www.instagram.com/reel/DgXzpPvgsUN/).

## Cómo llegar y cuándo
![Calle comercial del Saara](${IMG}/saara.jpg)

Metro hasta la estación **Uruguaiana**. Recorre la Rua da Alfândega, Senhor dos Passos y Buenos Aires. Suele abrir de lunes a viernes de 9 h a 18 h y el sábado hasta temprano por la tarde; el domingo está cerrado. Cada tienda define su horario.

## Tiendas para empezar
- **Souvenirs Silvestre:** Rua da Alfândega, 192.
- **Índio Artesanatos:** Rua da Alfândega, 241.
- **Pack Store (bolsos y maletas):** Rua da Alfândega, 319.
- **Sorria (accesorios):** Rua da Alfândega, 369.
- **Yes Presentes:** Rua Senhor dos Passos, 60.
- **Rei das Malas:** Rua Senhor dos Passos, 94/96.
- **Casa Turuna (carnaval):** Rua Senhor dos Passos, 122.
- **Bazar do Saara:** Rua Senhor dos Passos, 204.
- **Vista Verde (decoración):** Rua Buenos Aires, 290.
- **Nacif Esportes:** Rua Buenos Aires, 331.

## Consejos
- Compara precios antes de comprar: hay mucha oferta repetida.
- Lleva algo de efectivo; muchos puestos aceptan también Pix.
- **No compres teléfonos en la calle:** en diciembre de 2026 hubo [un operativo con cientos de celulares robados](https://www.opovo.com.br/noticias/brasil/2026/12/09/mais-de-500-celulares-sao-recuperados-em-operacao-no-rio.html) cerca de Uruguaiana.
- Cuida el bolso y el teléfono entre la gente.\n\n---\n\n**Créditos de las fotos:** [Saara](https://commons.wikimedia.org/wiki/File:Saara,_Centro_do_Rio_de_Janeiro-RJ.jpg) de Rafael Deminicis ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0)).`,
  },
  {
    slug: "vidigal-y-rocinha-con-guia-local",
    title: "Vidigal y Rocinha con guía local: lo que debes saber antes de subir",
    excerpt: "Mototaxi, Morro Dois Irmãos, contacto de un guía y, antes que nada, lo que advierten las fuentes oficiales y el operativo de 2026.",
    category: "Tips",
    readTime: 5,
    publishedAt: "2026-12-14",
    heroImage: `${IMG}/vidigal.jpg`,
    galleryImages: [],
    body: `Vidigal y Rocinha son dos favelas de la zona sur de Río de Janeiro. En Brasil se llama favela a un barrio popular que creció sin planificación formal, muchas veces en las laderas de los cerros, con vida y comercio propios, y que en varios casos convive con la presencia de grupos armados.

- **Rocinha** está entre los barrios de Gávea y São Conrado. Según el censo 2022 del [IBGE](https://www.ibge.gov.br/), es la favela más poblada de Brasil, con unos 72 mil habitantes.
- **Vidigal** es bastante más pequeña. Está en la ladera del Morro Dois Irmãos, entre Leblon y São Conrado, y es conocida por sus vistas al mar y por ser el punto de partida del sendero hacia la cima del cerro.

Subir a Vidigal o Rocinha en mototaxi es uno de los planes que más se comparten en redes. Antes de hacerlo, conviene saber qué dicen las fuentes oficiales y cómo elegir con quién ir.

## Primero, los riesgos

- El [gobierno del Reino Unido](https://www.gov.uk/foreign-travel-advice/brazil/safety-and-security) recomienda no entrar en favelas, incluidos los tours que se ofrecen a turistas.
- El [Departamento de Estado de Estados Unidos](https://travel.state.gov/en/international-travel/travel-advisories/brazil.html) tampoco recomienda visitarlas, ni siquiera con guía.
- El 20 de abril de 2026, un operativo policial en Vidigal provocó un tiroteo y [unos 200 turistas quedaron varados en el Morro Dois Irmãos](https://www.tribunadosertao.com.br/geral/2026/04/20/890083-policia-civil-realiza-operacao-no-vidigal-e-turistas-ficam-ilhados-durante-tiroteio) hasta que bajaron con escolta.

Ir con un guía local ayuda a orientarte, pero no elimina el riesgo. La decisión es tuya y depende también de lo que cubra tu seguro de viaje.

![Casas de Vidigal al atardecer](${IMG}/vidigal-casas.jpg)

## Si decides ir

- Revisa las noticias del día antes de salir.
- Ve siempre con un guía que conozca la comunidad y no explores por tu cuenta.
- En mototaxi, usa casco. No hay tarifa oficial: confirma el precio antes de subir.
- Pide permiso antes de fotografiar personas y no grabes a nadie armado ni a la policía en operación.
- Lleva poco efectivo y deja en el alojamiento lo que no necesites.

## Morro Dois Irmãos

El sendero empieza en Vidigal y termina en un mirador sobre Leblon e Ipanema. Muchos grupos salen de madrugada para ver el amanecer. No encontramos un horario oficial, así que confírmalo con tu guía.

## Un guía para contactar

[trilhas_rjj](https://www.instagram.com/trilhas_rjj/) anuncia salidas todos los días a Vidigal y Rocinha, además de senderos como Dois Irmãos, Pedra do Telégrafo y Pedra da Gávea. Contacto por [WhatsApp: +55 21 97545-3375](https://wa.me/5521975453375). Este artículo nace de [uno de sus videos](https://www.instagram.com/reel/DfkataFS28l/).

**RutaBrasil todavía no ha validado a este proveedor.** Antes de pagar, pídele su nombre completo y número de registro de guía y compruébalos en [Cadastur](https://cadastur.turismo.gov.br).

---

**Créditos de las fotos:** [Vidigal y Dois Irmãos](https://commons.wikimedia.org/wiki/File:1_leblon_aerial_2014.jpg) de Chensiyuan ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)); [Casas de Vidigal](https://commons.wikimedia.org/wiki/File:2019_Vidigal_Favela.jpg) de PLBechly ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)).`,
  },
];
