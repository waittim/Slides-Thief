// This service returns only a policy decision. It does not forward or persist IPs or country codes.
// ISO 3166-1 alpha-2 plus XK (Kosovo). Unknown codes, including XX and T1,
// must not enable cookies just because they are absent from the consent list.
const KNOWN_REGIONS = new Set(`
AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ
BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR
CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR
GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU
ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ
LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ
MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF
PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI
SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR
TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW
`.trim().split(/\s+/));

const CONSENT_REQUIRED = new Set([
  // EU member states
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU",
  "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  // Åland and EU outermost regions with separate country codes
  "AX", "GF", "GP", "MF", "MQ", "RE", "YT",
  // Other EEA members, United Kingdom and Switzerland
  "IS", "LI", "NO", "GB", "CH",
]);

const ALLOWED_ORIGINS = new Set([
  "https://slidesthief.com",
  "https://www.slidesthief.com",
  "https://waittim.github.io",
  "https://slides-thief.waittim.chatgpt.site",
]);

export function defaultAnalyticsAllowed(country) {
  return KNOWN_REGIONS.has(country) && !CONSENT_REQUIRED.has(country);
}

function isAllowedOrigin(origin) {
  return ALLOWED_ORIGINS.has(origin) || /^http:\/\/(?:localhost|127\.0\.0\.1):\d+$/.test(origin);
}

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin");
    const headers = new Headers({
      "Cache-Control": "no-store, max-age=0",
      "Content-Type": "application/json; charset=utf-8",
      "Vary": "Origin",
      "X-Content-Type-Options": "nosniff",
    });
    if (origin && isAllowedOrigin(origin)) headers.set("Access-Control-Allow-Origin", origin);
    if (origin && !isAllowedOrigin(origin)) return new Response(null, { status: 403, headers });
    if (new URL(request.url).pathname !== "/v1") return new Response(null, { status: 404, headers });
    if (request.method !== "GET") return new Response(null, { status: 405, headers });

    const country = request.cf?.country;
    return new Response(JSON.stringify({ version: 1, defaultAllowed: defaultAnalyticsAllowed(country) }), {
      status: 200,
      headers,
    });
  },
};
