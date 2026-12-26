/* Weather (founder decisions, 25 December 2026).
   Three choices: snow, rain and sunshine. Sunshine is the site as it is,
   with nothing falling, because the page is already sunny. Each page
   shows the weather near the visitor: snow when it is snowing, rain when
   it is raining (or sleeting), and otherwise one of the three at random,
   each with the same chance, picked once a day from the date so every
   page shows the same weather that day. 'Near' is the main
   city of the time zone the visitor's device already reports (for
   example Europe/London), never their exact location. The weather comes
   from MET Norway (api.met.no, free, CC BY 4.0, credited in the privacy
   notice); if it can't be reached, the random choice stays. There is no
   weather lookup when the browser asks not to be tracked (Do Not Track or
   Global Privacy Control) or the visitor has switched off visit counting. A small grey
   icon at the right end of the top banner changes it: snow, rain,
   sunshine, then round again, and screen readers hear the new weather.
   A weather chosen with the icon is remembered for that browser tab
   (session storage, cleared when the tab closes); nothing else is saved. The falling weather is decoration
   only: hidden from screen readers and never catches a click or tap. With reduced motion there is no weather and
   no icon.
   Time zone places: IANA time zone database (public domain).
   Icons: Yaglot icon set, redrawn from Lucide (lucide.dev).
   Lucide licence: ISC, Copyright (c) 2026 Lucide Icons and Contributors. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;

  var MODES = ['snow', 'rain', 'sun'];
  var NAMES = { snow: 'Snow', rain: 'Rain', sun: 'Sunshine' };
  var ICONS = {
    snow: '<path d="M12.00 2.50L12.00 21.50"/><path d="M20.23 7.25L3.77 16.75"/><path d="M20.23 16.75L3.77 7.25"/><path d="M14.30 3.30L12.00 5.60L9.70 3.30"/><path d="M20.68 9.64L17.54 8.80L18.38 5.66"/><path d="M18.38 18.34L17.54 15.20L20.68 14.36"/><path d="M9.70 20.70L12.00 18.40L14.30 20.70"/><path d="M3.32 14.36L6.46 15.20L5.62 18.34"/><path d="M5.62 5.66L6.46 8.80L3.32 9.64"/>',
    rain: '<path d="M7 15.5h10.2a3.8 3.8 0 0 0 .4-7.58A5.8 5.8 0 0 0 6.5 7.3 4.1 4.1 0 0 0 7 15.5z"/><path d="M8.6 18.6l-.9 2.4"/><path d="M12.6 18.6l-.9 2.4"/><path d="M16.6 18.6l-.9 2.4"/>',
    sun: '<circle cx="12" cy="12" r="4.4"/><path d="M12.00 4.60L12.00 2.40"/><path d="M17.23 6.77L18.79 5.21"/><path d="M19.40 12.00L21.60 12.00"/><path d="M17.23 17.23L18.79 18.79"/><path d="M12.00 19.40L12.00 21.60"/><path d="M6.77 17.23L5.21 18.79"/><path d="M4.60 12.00L2.40 12.00"/><path d="M6.77 6.77L5.21 5.21"/>'
  };
  /* The icon sits at the right end of the banner, in the banner's grey */
  var css =
    '.weather-btn{position:absolute;top:0;bottom:0;right:16px;width:44px;padding:0;margin:0;border:0;background:transparent;' +
    'color:#57534e;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:color .2s;-webkit-tap-highlight-color:transparent}' +
    '.weather-btn::before{content:"";position:absolute;left:50%;top:50%;width:32px;height:32px;margin:-16px 0 0 -16px;border-radius:8px;background:transparent;transition:background-color .2s}' +
    '.weather-btn svg{position:relative}' +
    /* Hover only with a mouse, so the grey box doesn't stay after a tap */
    '@media (hover:hover){.weather-btn:hover{color:#3a2f2a}.weather-btn:hover::before{background:rgba(87,83,78,.14)}}' +
    '.weather-btn:active{color:#3a2f2a}' +
    '.weather-btn:active::before{background:rgba(87,83,78,.22)}' +
    '.weather-btn:focus-visible{outline:3px solid #833f26;outline-offset:-3px;border-radius:8px}' +
    /* 24px with a 1.5 line, so the snowflake's small forks stay sharp; all three icons the same size */
    '.weather-btn svg{width:24px;height:24px;display:block}' +
    '.weather-status{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
    '.stealth-banner.has-weather{padding-left:52px;padding-right:52px}' +
    '@media (max-width:760px),(max-height:600px){.stealth-banner.has-weather{position:relative}}' +
    '@media (max-width:520px){.stealth-banner.has-weather{padding-left:40px;padding-right:40px}.weather-btn{width:40px}}' +
    '@media (max-width:374px){.stealth-banner.has-weather{padding-left:12px;padding-right:38px}.weather-btn{width:36px}}';

  var canvas, ctx, btn, status, banner, parts = [], w = 0, h = 0, dpr = 1, last = 0, raf = 0;
  /* The random choice is made once a day: the same date on the visitor's
     device always gives the same weather, so it stays the same from page
     to page without saving anything */
  function todaysPick() {
    var d = new Date(), n = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n ^= n >>> 16;
    return MODES[(n >>> 0) % 3];
  }
  var mode = todaysPick(), chosen = false;
  /* A weather the visitor chose with the icon stays for this browser tab
     (after a refresh and on other pages) until the tab is closed. It is
     the only thing saved: one 'yaglot-weather' note in session storage */
  try {
    var saved = sessionStorage.getItem('yaglot-weather');
    if (MODES.indexOf(saved) !== -1) { mode = saved; chosen = true; }
  } catch (e) {}

  /* The main city of each time zone, to one decimal place (about 10km) */
  var TZ = {"Africa":{"Abidjan":[5.3,-4.0],"Accra":[5.5,-0.2],"Addis_Ababa":[9.0,38.7],"Algiers":[36.8,3.0],"Asmara":[15.3,38.9],"Asmera":[15.3,38.9],"Bamako":[12.7,-8.0],"Bangui":[4.4,18.6],"Banjul":[13.5,-16.6],"Bissau":[11.8,-15.6],"Blantyre":[-15.8,35.0],"Brazzaville":[-4.3,15.3],"Bujumbura":[-3.4,29.4],"Cairo":[30.1,31.2],"Casablanca":[33.6,-7.6],"Ceuta":[35.9,-5.3],"Conakry":[9.5,-13.7],"Dakar":[14.7,-17.4],"Dar_es_Salaam":[-6.8,39.3],"Djibouti":[11.6,43.1],"Douala":[4.0,9.7],"El_Aaiun":[27.1,-13.2],"Freetown":[8.5,-13.2],"Gaborone":[-24.6,25.9],"Harare":[-17.8,31.1],"Johannesburg":[-26.2,28.0],"Juba":[4.8,31.6],"Kampala":[0.3,32.4],"Khartoum":[15.6,32.5],"Kigali":[-1.9,30.1],"Kinshasa":[-4.3,15.3],"Lagos":[6.5,3.4],"Libreville":[0.4,9.4],"Lome":[6.1,1.2],"Luanda":[-8.8,13.2],"Lubumbashi":[-11.7,27.5],"Lusaka":[-15.4,28.3],"Malabo":[3.8,8.8],"Maputo":[-26.0,32.6],"Maseru":[-29.5,27.5],"Mbabane":[-26.3,31.1],"Mogadishu":[2.1,45.4],"Monrovia":[6.3,-10.8],"Nairobi":[-1.3,36.8],"Ndjamena":[12.1,15.1],"Niamey":[13.5,2.1],"Nouakchott":[18.1,-15.9],"Ouagadougou":[12.4,-1.5],"Porto-Novo":[6.5,2.6],"Sao_Tome":[0.3,6.7],"Timbuktu":[12.7,-8.0],"Tripoli":[32.9,13.2],"Tunis":[36.8,10.2],"Windhoek":[-22.6,17.1]},"America":{"Adak":[51.9,-176.7],"Anchorage":[61.2,-149.9],"Anguilla":[18.2,-63.1],"Antigua":[17.1,-61.8],"Araguaina":[-7.2,-48.2],"Argentina/Buenos_Aires":[-34.6,-58.5],"Argentina/Catamarca":[-28.5,-65.8],"Argentina/ComodRivadavia":[-28.5,-65.8],"Argentina/Cordoba":[-31.4,-64.2],"Argentina/Jujuy":[-24.2,-65.3],"Argentina/La_Rioja":[-29.4,-66.8],"Argentina/Mendoza":[-32.9,-68.8],"Argentina/Rio_Gallegos":[-51.6,-69.2],"Argentina/Salta":[-24.8,-65.4],"Argentina/San_Juan":[-31.5,-68.5],"Argentina/San_Luis":[-33.3,-66.3],"Argentina/Tucuman":[-26.8,-65.2],"Argentina/Ushuaia":[-54.8,-68.3],"Aruba":[12.5,-70.0],"Asuncion":[-25.3,-57.7],"Atikokan":[48.8,-91.6],"Atka":[51.9,-176.7],"Bahia":[-13.0,-38.5],"Bahia_Banderas":[20.8,-105.2],"Barbados":[13.1,-59.6],"Belem":[-1.4,-48.5],"Belize":[17.5,-88.2],"Blanc-Sablon":[51.4,-57.1],"Boa_Vista":[2.8,-60.7],"Bogota":[4.6,-74.1],"Boise":[43.6,-116.2],"Buenos_Aires":[-34.6,-58.5],"Cambridge_Bay":[69.1,-105.1],"Campo_Grande":[-20.4,-54.6],"Cancun":[21.1,-86.8],"Caracas":[10.5,-66.9],"Catamarca":[-28.5,-65.8],"Cayenne":[4.9,-52.3],"Cayman":[19.3,-81.4],"Chicago":[41.9,-87.7],"Chihuahua":[28.6,-106.1],"Ciudad_Juarez":[31.7,-106.5],"Coral_Harbour":[48.8,-91.6],"Cordoba":[-31.4,-64.2],"Costa_Rica":[9.9,-84.1],"Coyhaique":[-45.6,-72.1],"Creston":[49.1,-116.5],"Cuiaba":[-15.6,-56.1],"Curacao":[12.2,-69.0],"Danmarkshavn":[76.8,-18.7],"Dawson":[64.1,-139.4],"Dawson_Creek":[55.8,-120.2],"Denver":[39.7,-105.0],"Detroit":[42.3,-83.0],"Dominica":[15.3,-61.4],"Edmonton":[53.5,-113.5],"Eirunepe":[-6.7,-69.9],"El_Salvador":[13.7,-89.2],"Ensenada":[32.5,-117.0],"Fort_Nelson":[58.8,-122.7],"Fort_Wayne":[39.8,-86.2],"Fortaleza":[-3.7,-38.5],"Glace_Bay":[46.2,-60.0],"Godthab":[64.2,-51.7],"Goose_Bay":[53.3,-60.4],"Grand_Turk":[21.5,-71.1],"Grenada":[12.1,-61.8],"Guadeloupe":[16.2,-61.5],"Guatemala":[14.6,-90.5],"Guayaquil":[-2.2,-79.8],"Guyana":[6.8,-58.2],"Halifax":[44.6,-63.6],"Havana":[23.1,-82.4],"Hermosillo":[29.1,-111.0],"Indiana/Indianapolis":[39.8,-86.2],"Indiana/Knox":[41.3,-86.6],"Indiana/Marengo":[38.4,-86.3],"Indiana/Petersburg":[38.5,-87.3],"Indiana/Tell_City":[38.0,-86.8],"Indiana/Vevay":[38.7,-85.1],"Indiana/Vincennes":[38.7,-87.5],"Indiana/Winamac":[41.1,-86.6],"Indianapolis":[39.8,-86.2],"Inuvik":[68.3,-133.7],"Iqaluit":[63.7,-68.5],"Jamaica":[18.0,-76.8],"Jujuy":[-24.2,-65.3],"Juneau":[58.3,-134.4],"Kentucky/Louisville":[38.3,-85.8],"Kentucky/Monticello":[36.8,-84.8],"Knox_IN":[41.3,-86.6],"Kralendijk":[12.2,-68.3],"La_Paz":[-16.5,-68.2],"Lima":[-12.1,-77.0],"Los_Angeles":[34.1,-118.2],"Louisville":[38.3,-85.8],"Lower_Princes":[18.1,-63.0],"Maceio":[-9.7,-35.7],"Managua":[12.2,-86.3],"Manaus":[-3.1,-60.0],"Marigot":[18.1,-63.1],"Martinique":[14.6,-61.1],"Matamoros":[25.8,-97.5],"Mazatlan":[23.2,-106.4],"Mendoza":[-32.9,-68.8],"Menominee":[45.1,-87.6],"Merida":[21.0,-89.6],"Metlakatla":[55.1,-131.6],"Mexico_City":[19.4,-99.2],"Miquelon":[47.0,-56.3],"Moncton":[46.1,-64.8],"Monterrey":[25.7,-100.3],"Montevideo":[-34.9,-56.2],"Montreal":[43.6,-79.4],"Montserrat":[16.7,-62.2],"Nassau":[25.1,-77.3],"New_York":[40.7,-74.0],"Nipigon":[43.6,-79.4],"Nome":[64.5,-165.4],"Noronha":[-3.9,-32.4],"North_Dakota/Beulah":[47.3,-101.8],"North_Dakota/Center":[47.1,-101.3],"North_Dakota/New_Salem":[46.8,-101.4],"Nuuk":[64.2,-51.7],"Ojinaga":[29.6,-104.4],"Panama":[9.0,-79.5],"Pangnirtung":[63.7,-68.5],"Paramaribo":[5.8,-55.2],"Phoenix":[33.4,-112.1],"Port-au-Prince":[18.5,-72.3],"Port_of_Spain":[10.7,-61.5],"Porto_Acre":[-10.0,-67.8],"Porto_Velho":[-8.8,-63.9],"Puerto_Rico":[18.5,-66.1],"Punta_Arenas":[-53.1,-70.9],"Rainy_River":[49.9,-97.2],"Rankin_Inlet":[62.8,-92.1],"Recife":[-8.1,-34.9],"Regina":[50.4,-104.7],"Resolute":[74.7,-94.8],"Rio_Branco":[-10.0,-67.8],"Rosario":[-31.4,-64.2],"Santa_Isabel":[32.5,-117.0],"Santarem":[-2.4,-54.9],"Santiago":[-33.5,-70.7],"Santo_Domingo":[18.5,-69.9],"Sao_Paulo":[-23.5,-46.6],"Scoresbysund":[70.5,-22.0],"Shiprock":[39.7,-105.0],"Sitka":[57.2,-135.3],"St_Barthelemy":[17.9,-62.9],"St_Johns":[47.6,-52.7],"St_Kitts":[17.3,-62.7],"St_Lucia":[14.0,-61.0],"St_Thomas":[18.4,-64.9],"St_Vincent":[13.2,-61.2],"Swift_Current":[50.3,-107.8],"Tegucigalpa":[14.1,-87.2],"Thule":[76.6,-68.8],"Thunder_Bay":[43.6,-79.4],"Tijuana":[32.5,-117.0],"Toronto":[43.6,-79.4],"Tortola":[18.4,-64.6],"Vancouver":[49.3,-123.1],"Virgin":[18.4,-64.9],"Whitehorse":[60.7,-135.1],"Winnipeg":[49.9,-97.2],"Yakutat":[59.5,-139.7],"Yellowknife":[53.5,-113.5]},"Antarctica":{"Casey":[-66.3,110.5],"Davis":[-68.6,78.0],"DumontDUrville":[-66.7,140.0],"Macquarie":[-54.5,158.9],"Mawson":[-67.6,62.9],"McMurdo":[-77.8,166.6],"Palmer":[-64.8,-64.1],"Rothera":[-67.6,-68.1],"South_Pole":[-77.8,166.6],"Syowa":[-69.0,39.6],"Troll":[-72.0,2.5],"Vostok":[-78.4,106.9]},"Arctic":{"Longyearbyen":[78.0,16.0]},"Asia":{"Aden":[12.8,45.2],"Almaty":[43.2,77.0],"Amman":[31.9,35.9],"Anadyr":[64.8,177.5],"Aqtau":[44.5,50.3],"Aqtobe":[50.3,57.2],"Ashgabat":[38.0,58.4],"Ashkhabad":[38.0,58.4],"Atyrau":[47.1,51.9],"Baghdad":[33.4,44.4],"Bahrain":[26.4,50.6],"Baku":[40.4,49.9],"Bangkok":[13.8,100.5],"Barnaul":[53.4,83.8],"Beirut":[33.9,35.5],"Bishkek":[42.9,74.6],"Brunei":[4.9,114.9],"Calcutta":[22.5,88.4],"Chita":[52.0,113.5],"Choibalsan":[47.9,106.9],"Chongqing":[31.2,121.5],"Chungking":[31.2,121.5],"Colombo":[6.9,79.8],"Dacca":[23.7,90.4],"Damascus":[33.5,36.3],"Dhaka":[23.7,90.4],"Dili":[-8.6,125.6],"Dubai":[25.3,55.3],"Dushanbe":[38.6,68.8],"Famagusta":[35.1,34.0],"Gaza":[31.5,34.5],"Harbin":[31.2,121.5],"Hebron":[31.5,35.1],"Ho_Chi_Minh":[10.8,106.7],"Hong_Kong":[22.3,114.2],"Hovd":[48.0,91.7],"Irkutsk":[52.3,104.3],"Istanbul":[41.0,29.0],"Jakarta":[-6.2,106.8],"Jayapura":[-2.5,140.7],"Jerusalem":[31.8,35.2],"Kabul":[34.5,69.2],"Kamchatka":[53.0,158.7],"Karachi":[24.9,67.0],"Kashgar":[43.8,87.6],"Kathmandu":[27.7,85.3],"Katmandu":[27.7,85.3],"Khandyga":[62.7,135.6],"Kolkata":[22.5,88.4],"Krasnoyarsk":[56.0,92.8],"Kuala_Lumpur":[3.2,101.7],"Kuching":[1.6,110.3],"Kuwait":[29.3,48.0],"Macao":[22.2,113.5],"Macau":[22.2,113.5],"Magadan":[59.6,150.8],"Makassar":[-5.1,119.4],"Manila":[14.6,121.0],"Muscat":[23.6,58.6],"Nicosia":[35.2,33.4],"Novokuznetsk":[53.8,87.1],"Novosibirsk":[55.0,82.9],"Omsk":[55.0,73.4],"Oral":[51.2,51.4],"Phnom_Penh":[11.6,104.9],"Pontianak":[-0.0,109.3],"Pyongyang":[39.0,125.8],"Qatar":[25.3,51.5],"Qostanay":[53.2,63.6],"Qyzylorda":[44.8,65.5],"Rangoon":[16.8,96.2],"Riyadh":[24.6,46.7],"Saigon":[10.8,106.7],"Sakhalin":[47.0,142.7],"Samarkand":[39.7,66.8],"Seoul":[37.5,127.0],"Shanghai":[31.2,121.5],"Singapore":[1.3,103.8],"Srednekolymsk":[67.5,153.7],"Taipei":[25.1,121.5],"Tashkent":[41.3,69.3],"Tbilisi":[41.7,44.8],"Tehran":[35.7,51.4],"Tel_Aviv":[31.8,35.2],"Thimbu":[27.5,89.7],"Thimphu":[27.5,89.7],"Tokyo":[35.7,139.7],"Tomsk":[56.5,85.0],"Ujung_Pandang":[-5.1,119.4],"Ulaanbaatar":[47.9,106.9],"Ulan_Bator":[47.9,106.9],"Urumqi":[43.8,87.6],"Ust-Nera":[64.6,143.2],"Vientiane":[18.0,102.6],"Vladivostok":[43.2,131.9],"Yakutsk":[62.0,129.7],"Yangon":[16.8,96.2],"Yekaterinburg":[56.9,60.6],"Yerevan":[40.2,44.5]},"Atlantic":{"Azores":[37.7,-25.7],"Bermuda":[32.3,-64.8],"Canary":[28.1,-15.4],"Cape_Verde":[14.9,-23.5],"Faeroe":[62.0,-6.8],"Faroe":[62.0,-6.8],"Jan_Mayen":[59.9,10.8],"Madeira":[32.6,-16.9],"Reykjavik":[64.2,-21.9],"South_Georgia":[-54.3,-36.5],"St_Helena":[-15.9,-5.7],"Stanley":[-51.7,-57.9]},"Australia":{"ACT":[-33.9,151.2],"Adelaide":[-34.9,138.6],"Brisbane":[-27.5,153.0],"Broken_Hill":[-31.9,141.4],"Canberra":[-33.9,151.2],"Currie":[-42.9,147.3],"Darwin":[-12.5,130.8],"Eucla":[-31.7,128.9],"Hobart":[-42.9,147.3],"LHI":[-31.6,159.1],"Lindeman":[-20.3,149.0],"Lord_Howe":[-31.6,159.1],"Melbourne":[-37.8,145.0],"NSW":[-33.9,151.2],"North":[-12.5,130.8],"Perth":[-31.9,115.8],"Queensland":[-27.5,153.0],"South":[-34.9,138.6],"Sydney":[-33.9,151.2],"Tasmania":[-42.9,147.3],"Victoria":[-37.8,145.0],"West":[-31.9,115.8],"Yancowinna":[-31.9,141.4]},"Brazil":{"Acre":[-10.0,-67.8],"DeNoronha":[-3.9,-32.4],"East":[-23.5,-46.6],"West":[-3.1,-60.0]},"Canada":{"Atlantic":[44.6,-63.6],"Central":[49.9,-97.2],"Eastern":[43.6,-79.4],"Mountain":[53.5,-113.5],"Newfoundland":[47.6,-52.7],"Pacific":[49.3,-123.1],"Saskatchewan":[50.4,-104.7],"Yukon":[60.7,-135.1]},"Chile":{"Continental":[-33.5,-70.7],"EasterIsland":[-27.1,-109.4]},"Europe":{"Amsterdam":[52.4,4.9],"Andorra":[42.5,1.5],"Astrakhan":[46.4,48.0],"Athens":[38.0,23.7],"Belfast":[51.5,-0.1],"Belgrade":[44.8,20.5],"Berlin":[52.5,13.4],"Bratislava":[48.1,17.1],"Brussels":[50.8,4.3],"Bucharest":[44.4,26.1],"Budapest":[47.5,19.1],"Busingen":[47.7,8.7],"Chisinau":[47.0,28.8],"Copenhagen":[55.7,12.6],"Dublin":[53.3,-6.2],"Gibraltar":[36.1,-5.3],"Guernsey":[49.5,-2.5],"Helsinki":[60.2,25.0],"Isle_of_Man":[54.1,-4.5],"Istanbul":[41.0,29.0],"Jersey":[49.2,-2.1],"Kaliningrad":[54.7,20.5],"Kiev":[50.4,30.5],"Kirov":[58.6,49.6],"Kyiv":[50.4,30.5],"Lisbon":[38.7,-9.1],"Ljubljana":[46.0,14.5],"London":[51.5,-0.1],"Luxembourg":[49.6,6.2],"Madrid":[40.4,-3.7],"Malta":[35.9,14.5],"Mariehamn":[60.1,19.9],"Minsk":[53.9,27.6],"Monaco":[43.7,7.4],"Moscow":[55.8,37.6],"Nicosia":[35.2,33.4],"Oslo":[59.9,10.8],"Paris":[48.9,2.3],"Podgorica":[42.4,19.3],"Prague":[50.1,14.4],"Riga":[57.0,24.1],"Rome":[41.9,12.5],"Samara":[53.2,50.1],"San_Marino":[43.9,12.5],"Sarajevo":[43.9,18.4],"Saratov":[51.6,46.0],"Simferopol":[45.0,34.1],"Skopje":[42.0,21.4],"Sofia":[42.7,23.3],"Stockholm":[59.3,18.1],"Tallinn":[59.4,24.8],"Tirane":[41.3,19.8],"Tiraspol":[47.0,28.8],"Ulyanovsk":[54.3,48.4],"Uzhgorod":[50.4,30.5],"Vaduz":[47.1,9.5],"Vatican":[41.9,12.5],"Vienna":[48.2,16.3],"Vilnius":[54.7,25.3],"Volgograd":[48.7,44.4],"Warsaw":[52.2,21.0],"Zagreb":[45.8,16.0],"Zaporozhye":[50.4,30.5],"Zurich":[47.4,8.5]},"Indian":{"Antananarivo":[-18.9,47.5],"Chagos":[-7.3,72.4],"Christmas":[-10.4,105.7],"Cocos":[-12.2,96.9],"Comoro":[-11.7,43.3],"Kerguelen":[-49.4,70.2],"Mahe":[-4.7,55.5],"Maldives":[4.2,73.5],"Mauritius":[-20.2,57.5],"Mayotte":[-12.8,45.2],"Reunion":[-20.9,55.5]},"Mexico":{"BajaNorte":[32.5,-117.0],"BajaSur":[23.2,-106.4],"General":[19.4,-99.2]},"Pacific":{"Apia":[-13.8,-171.7],"Auckland":[-36.9,174.8],"Bougainville":[-6.2,155.6],"Chatham":[-44.0,-176.6],"Chuuk":[7.4,151.8],"Easter":[-27.1,-109.4],"Efate":[-17.7,168.4],"Enderbury":[-2.8,-171.7],"Fakaofo":[-9.4,-171.2],"Fiji":[-18.1,178.4],"Funafuti":[-8.5,179.2],"Galapagos":[-0.9,-89.6],"Gambier":[-23.1,-134.9],"Guadalcanal":[-9.5,160.2],"Guam":[13.5,144.8],"Honolulu":[21.3,-157.9],"Johnston":[21.3,-157.9],"Kanton":[-2.8,-171.7],"Kiritimati":[1.9,-157.3],"Kosrae":[5.3,163.0],"Kwajalein":[9.1,167.3],"Majuro":[7.2,171.2],"Marquesas":[-9.0,-139.5],"Midway":[28.2,-177.4],"Nauru":[-0.5,166.9],"Niue":[-19.0,-169.9],"Norfolk":[-29.1,168.0],"Noumea":[-22.3,166.4],"Pago_Pago":[-14.3,-170.7],"Palau":[7.3,134.5],"Pitcairn":[-25.1,-130.1],"Pohnpei":[7.0,158.2],"Ponape":[7.0,158.2],"Port_Moresby":[-9.5,147.2],"Rarotonga":[-21.2,-159.8],"Saipan":[15.2,145.8],"Samoa":[-14.3,-170.7],"Tahiti":[-17.5,-149.6],"Tarawa":[1.4,173.0],"Tongatapu":[-21.1,-175.2],"Truk":[7.4,151.8],"Wake":[19.3,166.6],"Wallis":[-13.3,-176.2],"Yap":[7.4,151.8]},"US":{"Alaska":[61.2,-149.9],"Aleutian":[51.9,-176.7],"Arizona":[33.4,-112.1],"Central":[41.9,-87.7],"East-Indiana":[39.8,-86.2],"Eastern":[40.7,-74.0],"Hawaii":[21.3,-157.9],"Indiana-Starke":[41.3,-86.6],"Michigan":[42.3,-83.0],"Mountain":[39.7,-105.0],"Pacific":[34.1,-118.2],"Samoa":[-14.3,-170.7]}};

  /* Ask MET Norway for the weather in the next hour near the visitor's
     time zone city. The browser's own cache keeps the answer until MET
     says it expires, so moving between pages doesn't ask again. */
  function localWeather() {
    var zone, at;
    /* No weather lookup when the browser asks not to be tracked, or the
       visitor has switched off visit counting: the daily choice stays */
    if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
    try { if (localStorage.getItem('yaglot-notrack') === '1') return; } catch (e) {}
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return; }
    var p = zone.split('/'), region = TZ[p[0]];
    at = region && region[p.slice(1).join('/')];
    if (!at || !window.fetch) return;
    var ctrl = window.AbortController ? new AbortController() : null;
    if (ctrl) setTimeout(function () { ctrl.abort(); }, 5000);
    fetch('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=' + at[0] + '&lon=' + at[1],
      { credentials: 'omit', referrerPolicy: 'origin', signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || chosen) return;
        var list = d.properties && d.properties.timeseries || [], now = Date.now(), code = '';
        for (var i = 0; i < list.length; i++) {
          if (Date.parse(list[i].time) + 3600000 <= now) continue;
          var n = list[i].data.next_1_hours || list[i].data.next_6_hours;
          code = n && n.summary && n.summary.symbol_code || '';
          break;
        }
        var m = /snow/.test(code) ? 'snow' : /rain|sleet/.test(code) ? 'rain' : '';
        if (m && m !== mode) setMode(m);
      })
      .catch(function () {});
  }

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function make(top) {
    if (mode === 'snow') return {
      x: rnd(0, w), y: top ? -10 : rnd(0, h), r: rnd(2, 5), vy: rnd(18, 40),
      sway: rnd(8, 22), phase: rnd(0, 6.3), sp: rnd(0.4, 1), star: Math.random() < 0.18,
      spin: rnd(0, 3.1), spinV: rnd(-0.3, 0.3)
    };
    /* Rain: mostly thin slanted streaks, short and long, with a few small
       soft round droplets among them */
    var kind = Math.random() < 0.75 ? 'streak' : 'dot';
    return {
      x: rnd(-40, w + 40), y: top ? rnd(-60, -10) : rnd(0, h), kind: kind,
      len: rnd(6, 26), lw: rnd(0.8, 1.8), a: rnd(0.35, 0.6), r: rnd(1, 2.5),
      vy: kind === 'streak' ? rnd(48, 75) : rnd(40, 60)
    };
  }

  function density() {
    return Math.round(w * h / ((w < 600 ? 18300 : 30900)));
  }

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = mode === 'sun' ? 0 : density();
    while (parts.length < n) parts.push(make(false));
    parts.length = n;
    place();
  }

  /* Keep the icon's whole tap area inside the right edge of 'Join the waitlist' below it */
  function place() {
    var cta = document.querySelector('header nav .btn-primary');
    if (!cta || !btn) return;
    var br = banner.getBoundingClientRect().right;
    /* Below 360px the button sits under the logo, so the icon goes to the banner's right edge instead */
    var right = window.innerWidth < 360 ? 2 : br - cta.getBoundingClientRect().right;
    right = Math.max(2, Math.ceil(right));
    btn.style.right = right + 'px';
    /* Keep the banner words clear of the icon, even with wider text spacing,
       and the same space on the left so they stay centred (from 375px) */
    var room = right + btn.offsetWidth + 4;
    banner.style.paddingRight = room + 'px';
    banner.style.paddingLeft = window.innerWidth >= 375 ? room + 'px' : '';
    snap();
  }

  /* Move the icon onto whole screen pixels so its thin lines stay sharp
     (the banner is 41px tall, which would centre it on a half pixel) */
  function snap() {
    var svg = btn && btn.querySelector('svg');
    if (!svg) return;
    svg.style.transform = '';
    var r = svg.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    var fy = (r.top * d - Math.round(r.top * d)) / d, fx = (r.left * d - Math.round(r.left * d)) / d;
    if (fx || fy) svg.style.transform = 'translate(' + (-fx) + 'px,' + (-fy) + 'px)';
  }

  function snowFrame(dt) {
    for (var p = 0; p < parts.length; p++) {
      var f = parts[p];
      f.y += f.vy * dt; f.phase += f.sp * dt; f.spin += f.spinV * dt;
      var x = f.x + Math.sin(f.phase) * f.sway, y = f.y;
      if (y - f.r > h) { parts[p] = make(true); continue; }
      if (f.star) {
        /* A few small drawn snowflakes, slowly turning */
        var R = f.r + 2.5;
        ctx.save(); ctx.translate(x, y); ctx.rotate(f.spin);
        ctx.strokeStyle = 'rgba(122,150,190,0.75)'; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
        ctx.beginPath();
        for (var k = 0; k < 3; k++) {
          var a = k * Math.PI / 3;
          ctx.moveTo(-Math.cos(a) * R, -Math.sin(a) * R); ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R);
        }
        ctx.stroke(); ctx.restore();
      } else {
        /* Soft white flakes */
        var g = ctx.createRadialGradient(x, y, 0, x, y, f.r * 1.6);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.55, 'rgba(236,244,252,0.95)');
        g.addColorStop(1, 'rgba(160,185,215,0)');
        ctx.beginPath(); ctx.arc(x, y, f.r * 1.6, 0, 6.2832); ctx.fillStyle = g; ctx.fill();
      }
    }
  }

  function rainFrame(dt) {
    ctx.lineCap = 'round';
    for (var i = 0; i < parts.length; i++) {
      var f = parts[i];
      f.y += f.vy * dt; f.x -= f.vy * 0.12 * dt;
      if (f.y - f.len > h) { parts[i] = make(true); continue; }
      if (f.kind === 'streak') {
        ctx.strokeStyle = 'rgba(96,128,172,' + f.a + ')'; ctx.lineWidth = f.lw;
        ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(f.x + f.len * 0.12, f.y - f.len); ctx.stroke();
      } else {
        /* Soft round drops, shaded like the snowflakes but in soft blue */
        var g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.6);
        g.addColorStop(0, 'rgba(176,200,232,1)');
        g.addColorStop(0.55, 'rgba(140,172,214,0.9)');
        g.addColorStop(1, 'rgba(140,172,214,0)');
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 1.6, 0, 6.2832); ctx.fillStyle = g; ctx.fill();
      }
    }
  }

  function frame(t) {
    raf = 0;
    ctx.clearRect(0, 0, w, h);
    if (mode === 'sun') return;
    var dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
    last = t;
    if (mode === 'snow') snowFrame(dt); else rainFrame(dt);
    raf = requestAnimationFrame(frame);
  }

  function label() {
    var next = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
    btn.setAttribute('aria-label', 'Weather: ' + NAMES[mode] + '. Change to ' + NAMES[next].toLowerCase());
    btn.setAttribute('data-mode', mode);
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[mode] + '</svg>';
    snap();
  }

  function setMode(m) {
    mode = m;
    parts = [];
    last = 0;
    size();
    label();
    if (!raf) raf = requestAnimationFrame(frame);
  }

  function stopAll() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
    if (status && status.parentNode) status.parentNode.removeChild(status);
    if (banner) { banner.classList.remove('has-weather'); banner.style.paddingLeft = banner.style.paddingRight = ''; }
  }

  function start() {
    banner = document.querySelector('.stealth-banner');
    if (!banner) return;
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    canvas = document.createElement('canvas');
    canvas.className = 'weather';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';
    ctx = canvas.getContext('2d');
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'weather-btn';
    btn.addEventListener('click', function () {
      chosen = true;
      setMode(MODES[(MODES.indexOf(mode) + 1) % MODES.length]);
      try { sessionStorage.setItem('yaglot-weather', mode); } catch (e) {}
      /* Tell screen readers the new weather (empty on first load, so nothing is read then) */
      status.textContent = '';
      setTimeout(function () { status.textContent = NAMES[mode]; }, 50);
    });
    banner.classList.add('has-weather');
    banner.appendChild(btn);
    status = document.createElement('span');
    status.className = 'weather-status';
    status.setAttribute('role', 'status');
    banner.appendChild(status);
    document.body.appendChild(canvas);
    window.addEventListener('resize', size);
    window.addEventListener('load', place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    if (window.ResizeObserver) new ResizeObserver(place).observe(document.querySelector('header nav') || banner);
    setMode(mode);
    if (!chosen) localWeather();
  }

  if (reduce.addEventListener) reduce.addEventListener('change', function (e) { if (e.matches) stopAll(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
