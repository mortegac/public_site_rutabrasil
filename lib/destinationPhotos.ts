// Fotos de destinos descargadas de Wikimedia Commons (licencias abiertas), optimizadas en public/destinations/.
// Cada una se muestra con su crédito en la página del destino. Para agregar una: guardar <slug>.jpg y añadir su fila.
export interface PhotoCredit { author: string; license: string; licenseUrl: string; sourceUrl: string }

export const DESTINATION_PHOTO_CREDITS: Record<string, PhotoCredit> = {
  "alter-do-chao": { author: "Richard N Horne", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Alter_do_Ch%C3%A3o_Brazil_The_Beach.jpg" },
  "balneario-camboriu": { author: "HVL", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Praia_Central_e_Barra_Norte_ao_fundo,_Balne%C3%A1rio_Cambori%C3%BA_SC.JPG" },
  "bombinhas": { author: "Renato Soares / MTur Destinos", license: "Public domain", licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Renato_Soares_Praia_de_Bombinhas_Bombinhas_SC_(39151782420).jpg" },
  "cabo-frio": { author: "Rômulo Gama Ferreira from Vitória-ES", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Cabo_Frio_-_RJ_(50975996767).jpg" },
  "chapada-dos-veadeiros": { author: "Marcelo Camargo/Agência Brasil", license: "CC BY 3.0 br", licenseUrl: "https://creativecommons.org/licenses/by/3.0/br/deed.en", sourceUrl: "https://commons.wikimedia.org/wiki/File:Chapada_dos_Veadeiros_18.jpg" },
  "delta-do-parnaiba": { author: "Danielle Pereira from Brasil", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Delta_do_Parna%C3%ADba_(5433987664).jpg" },
  "fortaleza": { author: "Keijuu", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Praia_de_Iracema_em_Fortaleza_05.jpg" },
  "joao-pessoa": { author: "Bárbara Gondim", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Jo%C3%A3o_Pessoa,_Para%C3%ADba,_Brasil.jpg" },
  "maceio": { author: "Marinelson Almeida - Traveling through Brazil from Niteroi, Brasil", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Praia_de_Paju%C3%A7ara_-_Macei%C3%B3_-_Alagoas_(13125463894).jpg" },
  "natal": { author: "Flaviohmg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Morro_do_Careca,_Praia_de_Ponta_Negra,_Natal-RN.jpg" },
  "pantanal-norte": { author: "Bernard DUPONT from FRANCE", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pantanal_Gate_(31676283802).jpg" },
  "pantanal-sur": { author: "Charles J. Sharp", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Rio_Negro,_The_Pantanal,_Mato_Grosso_do_Sul,_Brazil.jpg" },
  "paraty": { author: "Rejane Sarmento", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Igreja_Santa_Rita,_centro_hist%C3%B3rico_de_Paraty_-_2013-04-27.jpg" },
  "pipa": { author: "Beto Quissak", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Praia_da_Pipa_-_RN.jpg" },
  "porto-de-galinhas": { author: "Thiagocavalcantifotografia", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:ThiagoCavalcantiPiscinasNaturais.jpg" },
  "porto-seguro": { author: "Amanda Coutinho from São Paulo, Brasil", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Cidade_Hist%C3%B3rica-_Porto_Seguro_-_Bahia_-_Brazil_(50956096262).jpg" },
  "recife-olinda": { author: "Wilfredo Rodríguez (Wilfredor)", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", sourceUrl: "https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_of_Olinda_Cathedral_(Igreja_da_S%C3%A9),_Pernambuco.jpg" },
  "sao-miguel-dos-milagres": { author: "Sitenl", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Praia_de_Porto_da_Rua,_S%C3%A3o_Miguel_dos_Milagres,_Alagoas.jpg" },
  "sao-paulo": { author: "Rodrigo Tetsuo Argenton", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Vista_da_Avenida_Paulista_-_Sesc_Avenida_Paulista_por_Rodrigo_Tetsuo_Argenton_(1).jpg" },
  "trancoso": { author: "DlauriniJr", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Trancoso_-_Quadrado.jpg" },
  "ubatuba-ilhabela": { author: "Daniel Souza Lima", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:SP_Ilhabela_-_Praia_dos_Castelhanos.JPG" },
};

/** Slugs con foto en public/destinations (créditos + las propias del proyecto). */
export const EXTRA_PHOTO_SLUGS = ["arraial-do-cabo"];
export const extraPhoto = (slug: string): string | undefined =>
  slug in DESTINATION_PHOTO_CREDITS || EXTRA_PHOTO_SLUGS.includes(slug) ? `/destinations/${slug}.jpg` : undefined;
