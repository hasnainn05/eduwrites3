// ISO codes and their English display names. Free text remains valid for other languages.
const key = (s:string) => s.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[_\s]+/g," ");
function index(entries:string) {
  const map = new Map<string,string>();
  for (const item of entries.split("|")) {
    const [code,label] = item.split(":");
    map.set(key(code),label);
    map.set(key(label),label);
  }
  return map;
}
const regions = index("AC:Ascension Island|AD:Andorra|AE:United Arab Emirates|AF:Afghanistan|AG:Antigua & Barbuda|AI:Anguilla|AL:Albania|AM:Armenia|AN:Curaçao|AO:Angola|AQ:Antarctica|AR:Argentina|AS:American Samoa|AT:Austria|AU:Australia|AW:Aruba|AX:Åland Islands|AZ:Azerbaijan|BA:Bosnia & Herzegovina|BB:Barbados|BD:Bangladesh|BE:Belgium|BF:Burkina Faso|BG:Bulgaria|BH:Bahrain|BI:Burundi|BJ:Benin|BL:St. Barthélemy|BM:Bermuda|BN:Brunei|BO:Bolivia|BQ:Caribbean Netherlands|BR:Brazil|BS:Bahamas|BT:Bhutan|BU:Myanmar (Burma)|BV:Bouvet Island|BW:Botswana|BY:Belarus|BZ:Belize|CA:Canada|CC:Cocos (Keeling) Islands|CD:Congo - Kinshasa|CF:Central African Republic|CG:Congo - Brazzaville|CH:Switzerland|CI:Côte d’Ivoire|CK:Cook Islands|CL:Chile|CM:Cameroon|CN:China|CO:Colombia|CP:Clipperton Island|CQ:Sark|CR:Costa Rica|CS:Serbia|CU:Cuba|CV:Cape Verde|CW:Curaçao|CX:Christmas Island|CY:Cyprus|CZ:Czechia|DD:Germany|DE:Germany|DG:Diego Garcia|DJ:Djibouti|DK:Denmark|DM:Dominica|DO:Dominican Republic|DY:Benin|DZ:Algeria|EA:Ceuta & Melilla|EC:Ecuador|EE:Estonia|EG:Egypt|EH:Western Sahara|ER:Eritrea|ES:Spain|ET:Ethiopia|FI:Finland|FJ:Fiji|FK:Falkland Islands|FM:Micronesia|FO:Faroe Islands|FR:France|FX:France|GA:Gabon|GB:United Kingdom|GD:Grenada|GE:Georgia|GF:French Guiana|GG:Guernsey|GH:Ghana|GI:Gibraltar|GL:Greenland|GM:Gambia|GN:Guinea|GP:Guadeloupe|GQ:Equatorial Guinea|GR:Greece|GS:South Georgia & South Sandwich Islands|GT:Guatemala|GU:Guam|GW:Guinea-Bissau|GY:Guyana|HK:Hong Kong SAR China|HM:Heard & McDonald Islands|HN:Honduras|HR:Croatia|HT:Haiti|HU:Hungary|HV:Burkina Faso|IC:Canary Islands|ID:Indonesia|IE:Ireland|IL:Israel|IM:Isle of Man|IN:India|IO:British Indian Ocean Territory|IQ:Iraq|IR:Iran|IS:Iceland|IT:Italy|JE:Jersey|JM:Jamaica|JO:Jordan|JP:Japan|KE:Kenya|KG:Kyrgyzstan|KH:Cambodia|KI:Kiribati|KM:Comoros|KN:St. Kitts & Nevis|KP:North Korea|KR:South Korea|KW:Kuwait|KY:Cayman Islands|KZ:Kazakhstan|LA:Laos|LB:Lebanon|LC:St. Lucia|LI:Liechtenstein|LK:Sri Lanka|LR:Liberia|LS:Lesotho|LT:Lithuania|LU:Luxembourg|LV:Latvia|LY:Libya|MA:Morocco|MC:Monaco|MD:Moldova|ME:Montenegro|MF:St. Martin|MG:Madagascar|MH:Marshall Islands|MK:North Macedonia|ML:Mali|MM:Myanmar (Burma)|MN:Mongolia|MO:Macao SAR China|MP:Northern Mariana Islands|MQ:Martinique|MR:Mauritania|MS:Montserrat|MT:Malta|MU:Mauritius|MV:Maldives|MW:Malawi|MX:Mexico|MY:Malaysia|MZ:Mozambique|NA:Namibia|NC:New Caledonia|NE:Niger|NF:Norfolk Island|NG:Nigeria|NH:Vanuatu|NI:Nicaragua|NL:Netherlands|NO:Norway|NP:Nepal|NR:Nauru|NU:Niue|NZ:New Zealand|OM:Oman|PA:Panama|PE:Peru|PF:French Polynesia|PG:Papua New Guinea|PH:Philippines|PK:Pakistan|PL:Poland|PM:St. Pierre & Miquelon|PN:Pitcairn Islands|PR:Puerto Rico|PS:Palestinian Territories|PT:Portugal|PW:Palau|PY:Paraguay|QA:Qatar|RE:Réunion|RH:Zimbabwe|RO:Romania|RS:Serbia|RU:Russia|RW:Rwanda|SA:Saudi Arabia|SB:Solomon Islands|SC:Seychelles|SD:Sudan|SE:Sweden|SG:Singapore|SH:St. Helena|SI:Slovenia|SJ:Svalbard & Jan Mayen|SK:Slovakia|SL:Sierra Leone|SM:San Marino|SN:Senegal|SO:Somalia|SR:Suriname|SS:South Sudan|ST:São Tomé & Príncipe|SU:Russia|SV:El Salvador|SX:Sint Maarten|SY:Syria|SZ:Eswatini|TA:Tristan da Cunha|TC:Turks & Caicos Islands|TD:Chad|TF:French Southern Territories|TG:Togo|TH:Thailand|TJ:Tajikistan|TK:Tokelau|TL:Timor-Leste|TM:Turkmenistan|TN:Tunisia|TO:Tonga|TP:Timor-Leste|TR:Türkiye|TT:Trinidad & Tobago|TV:Tuvalu|TW:Taiwan|TZ:Tanzania|UA:Ukraine|UG:Uganda|UK:United Kingdom|UM:U.S. Outlying Islands|US:United States|UY:Uruguay|UZ:Uzbekistan|VA:Vatican City|VC:St. Vincent & Grenadines|VD:Vietnam|VE:Venezuela|VG:British Virgin Islands|VI:U.S. Virgin Islands|VN:Vietnam|VU:Vanuatu|WF:Wallis & Futuna|WS:Samoa|XK:Kosovo|YD:Yemen|YE:Yemen|YT:Mayotte|YU:Serbia|ZA:South Africa|ZM:Zambia|ZR:Congo - Kinshasa|ZW:Zimbabwe|UK:United Kingdom|USA:United States|United States of America:United States|Deutschland:Germany|España:Spain|Italia:Italy|Belgique:Belgium|Suisse:Switzerland|Maroc:Morocco|UAE:United Arab Emirates");
const languages = index("aa:Afar|ab:Abkhazian|ae:Avestan|af:Afrikaans|ak:Akan|am:Amharic|an:Aragonese|ar:Arabic|as:Assamese|av:Avaric|ay:Aymara|az:Azerbaijani|ba:Bashkir|be:Belarusian|bg:Bulgarian|bh:Bhojpuri|bi:Bislama|bm:Bambara|bn:Bangla|bo:Tibetan|br:Breton|bs:Bosnian|ca:Catalan|ce:Chechen|ch:Chamorro|co:Corsican|cr:Cree|cs:Czech|cu:Church Slavic|cv:Chuvash|cy:Welsh|da:Danish|de:German|dv:Divehi|dz:Dzongkha|ee:Ewe|el:Greek|en:English|eo:Esperanto|es:Spanish|et:Estonian|eu:Basque|fa:Persian|ff:Fula|fi:Finnish|fj:Fijian|fo:Faroese|fr:French|fy:Western Frisian|ga:Irish|gd:Scottish Gaelic|gl:Galician|gn:Guarani|gu:Gujarati|gv:Manx|ha:Hausa|he:Hebrew|hi:Hindi|ho:Hiri Motu|hr:Croatian|ht:Haitian Creole|hu:Hungarian|hy:Armenian|hz:Herero|ia:Interlingua|id:Indonesian|ie:Interlingue|ig:Igbo|ii:Sichuan Yi|ik:Inupiaq|in:Indonesian|io:Ido|is:Icelandic|it:Italian|iu:Inuktitut|iw:Hebrew|ja:Japanese|ji:Yiddish|jv:Javanese|jw:Javanese|ka:Georgian|kg:Kongo|ki:Kikuyu|kj:Kuanyama|kk:Kazakh|kl:Kalaallisut|km:Khmer|kn:Kannada|ko:Korean|kr:Kanuri|ks:Kashmiri|ku:Kurdish|kv:Komi|kw:Cornish|ky:Kyrgyz|la:Latin|lb:Luxembourgish|lg:Ganda|li:Limburgish|ln:Lingala|lo:Lao|lt:Lithuanian|lu:Luba-Katanga|lv:Latvian|mg:Malagasy|mh:Marshallese|mi:Māori|mk:Macedonian|ml:Malayalam|mn:Mongolian|mo:Romanian|mr:Marathi|ms:Malay|mt:Maltese|my:Burmese|na:Nauru|nb:Norwegian Bokmål|nd:North Ndebele|ne:Nepali|ng:Ndonga|nl:Dutch|nn:Norwegian Nynorsk|no:Norwegian|nr:South Ndebele|nv:Navajo|ny:Nyanja|oc:Occitan|oj:Ojibwa|om:Oromo|or:Odia|os:Ossetic|pa:Punjabi|pi:Pali|pl:Polish|ps:Pashto|pt:Portuguese|qu:Quechua|rm:Romansh|rn:Rundi|ro:Romanian|ru:Russian|rw:Kinyarwanda|sa:Sanskrit|sc:Sardinian|sd:Sindhi|se:Northern Sami|sg:Sango|sh:Serbian (Latin)|si:Sinhala|sk:Slovak|sl:Slovenian|sm:Samoan|sn:Shona|so:Somali|sq:Albanian|sr:Serbian|ss:Swati|st:Southern Sotho|su:Sundanese|sv:Swedish|sw:Swahili|ta:Tamil|te:Telugu|tg:Tajik|th:Thai|ti:Tigrinya|tk:Turkmen|tl:Filipino|tn:Tswana|to:Tongan|tr:Turkish|ts:Tsonga|tt:Tatar|tw:Akan|ty:Tahitian|ug:Uyghur|uk:Ukrainian|ur:Urdu|uz:Uzbek|ve:Venda|vi:Vietnamese|vo:Volapük|wa:Walloon|wo:Wolof|xh:Xhosa|yi:Yiddish|yo:Yoruba|za:Zhuang|zh:Chinese|zu:Zulu|français:French|anglais:English|español:Spanish|deutsch:German|italiano:Italian|português:Portuguese|العربية:Arabic|اردو:Urdu");
export const countries = [...new Set(regions.values())].sort();
export const languageNames = [...new Set(languages.values())].sort();
export const countryName = (value:string) => regions.get(key(value)) || value.trim();
export const languageName = (value:string) => languages.get(key(value)) || languages.get(key(value).match(/^([a-z]{2})[- ][a-z]{2}$/)?.[1] ?? "") || value.trim();

type Source = {
  deal?: {country:string; language:string};
  answers: {q:string; a:string}[];
  campaign:string;
  formName:string;
  externalId?:string;
};
export function sourceFields(row:Source) {
  const read = (pattern:RegExp) => row.answers.find(a=>pattern.test(key(a.q).replace(/[?:]/g,"").trim()) && a.a.trim())?.a || "";
  return {
    country:read(/^(country|country code|country of residence|pays|pays de residence|pais|paese|land|الدولة|البلد)$/),
    language:read(/^(language|preferred language|email language|langue|langue preferee|idioma|sprache|lingua|اللغة)$/)
  };
}
// Match explicit market tags or a leading market label on a single-country source.
function sourceMarket(name:string):string {
  const tags = [...name.matchAll(/\[([a-z]{2,3})\]/gi)]
    .map(match=>regions.get(key(match[1]))).filter((v): v is string=>!!v);
  // Match the whole market label, including multi-word country names.
  // Require uppercase for short unbracketed codes to avoid words like "in".
  const prefix = (part:string) => {
    const label = part.replace(/_/g," ").trim().split(/\s+(?:leads?|ads?|forms?|campaign|meta)\b/i)[0].trim();
    if (/^[a-z]{2,3}$/i.test(label) && label !== label.toUpperCase()) return;
    return regions.get(key(label));
  };
  const parts = name.split(/\s*[-·|:/–—&+,]\s*/);
  const first = prefix(parts[0]);
  if (first) {
    tags.push(first);
    for (const part of parts.slice(1)) {
      const other = prefix(part);
      if (other) tags.push(other);
    }
  }
  if (new Set(tags).size>1) return "conflict";
  return tags[0] || "";
}

export function routeCountry(row:Source) {
  if(row.deal?.country?.trim()) return {name:countryName(row.deal.country),via:"Profile"};
  const answer=sourceFields(row).country;
  if(answer) return {name:countryName(answer),via:"Form answer or import"};
  const form=sourceMarket(row.formName);
  const campaign=sourceMarket(row.campaign);
  if(form==="conflict" || campaign==="conflict" || (form && campaign && form!==campaign))
    return {name:"",via:"Conflicting market labels"};
  if(form) return {name:form,via:"Form name"};
  if(campaign) return {name:campaign,via:"Campaign name"};
  return {name:"",via:"No country supplied"};
}

export function newByCountry(rows:{country:string;status:string}[]) {
  const counts = new Map<string,number>();
  for (const row of rows) {
    const name = row.country.trim() || "Unassigned";
    counts.set(name, (counts.get(name) ?? 0) + Number(row.status === "new"));
  }
  return [...counts.entries()].sort(([a], [b]) =>
    a === "Unassigned" ? 1 : b === "Unassigned" ? -1 : a.localeCompare(b, "en")
  );
}

export function marketOf(row:Source) {
  const fields=sourceFields(row);
  // Campaign targeting is a market label, never proof of residence.
  const demo=/^demo-\d+$/.test(row.externalId || "");
  const fr=demo && row.campaign==="FR Leads 1";
  const uk=demo && row.campaign==="UK Leads 1";
  const france=/^france leads[- ]french\b/i.test(row.formName) || row.formName==="France · Démo";
  const routing=routeCountry(row);
  const country=routing.name;
  const language=languageName(row.deal?.language || fields.language || (fr || france ? "French" : uk ? "English":""));
  return {country,language};
}

export function importMarket<T extends Source>(row:T, country:string, language:string):T {
  const fields=sourceFields(row);
  const defaults=[];
  if(country.trim() && !fields.country) defaults.push({q:"Country",a:countryName(country)});
  if(language.trim() && !fields.language) defaults.push({q:"Language",a:languageName(language)});
  return {...row,answers:[...defaults,...row.answers]};
}
