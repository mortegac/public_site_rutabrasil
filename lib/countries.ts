// Países del selector del header y de los formularios.
export const COUNTRIES = "AR AU AT BE BO BR CA CL CN CO CR CU CZ DK DO EC EG SV FI FR DE GR GT HN HU IN ID IE IL IT JP KR MX NL NZ NI NO PA PY PE PH PL PT PR RO RU SA ZA ES SE CH TW TH TR UA AE GB US UY VE VN".split(" ");

export function countryEmoji(code: string) {
  return String.fromCodePoint(...[...code].map((x) => 127397 + x.charCodeAt(0)));
}

export function countryName(code: string, lang: string) {
  try {
    return new Intl.DisplayNames([lang], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}
