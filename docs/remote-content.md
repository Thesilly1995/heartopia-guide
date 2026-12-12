# Remote content (rainbow/meteor-locaties, dagelijkse plots, event-override, weer, gift codes)

## Waarom

Rainbow-boeketten, meteorenregen-kristalfragmenten, de dagelijkse Zwervende
Eik-plot, de dagelijkse Fluoriet-plot, het huidige event, het
spelweer (wisselt elke 6 uur), en de actieve gift codes wisselen
regelmatig. Die data zit niet vast in de app — hij wordt bij het
opstarten opgehaald van één JSON-bestand op een URL die jij kiest. Zo
kan die content bijgewerkt worden zonder nieuwe appversie/Play
Store-review.

Zolang er geen URL is ingesteld (of het ophalen mislukt, bv. geen
internet), valt de app terug op de vast-gebakken standaardwaarden —
de app blijft dus altijd bruikbaar.

## Hosting instellen

1. Zet een JSON-bestand (zie schema hieronder) ergens publiek
   toegankelijk neer — bijvoorbeeld:
   - Een **raw GitHub-link** naar een JSON-bestand in een (eventueel
     apart, publiek) repo: `https://raw.githubusercontent.com/<owner>/<repo>/main/heartopia-content.json`
   - Een **GitHub Gist** (raw-link van een los bestand)
   - Elke andere plek die een geldige `Content-Type: application/json`
     (of tenminste geldige JSON-body) teruggeeft op een GET-request,
     zonder authenticatie.
2. Vul die URL in bij `REMOTE_CONTENT_URL` in
   `src/constants/remote.ts`.
3. Klaar — de app haalt de content automatisch op bij het opstarten
   van elk scherm dat ervan afhangt, cachet hem lokaal (AsyncStorage),
   en ververst op de achtergrond bij een volgende sessie.

Bijwerken van de content zelf (nieuwe rainbow-locaties opzoeken,
nieuw event invullen) gebeurt daarna gewoon door het JSON-bestand op
die plek te overschrijven — dat kan in een chat-sessie met Claude,
of handmatig.

## JSON-schema

Alle velden zijn optioneel — laat een sectie weg (of `null`) als die
nog niet bekend is; de app valt dan terug op de bundel-standaard voor
dat specifieke onderdeel.

```json
{
  "updatedAt": "2026-08-10T12:00:00Z",
  "rainbowSpots": [
    { "num": 1, "x": 58, "y": 28, "underwater": false, "descriptionNl": "Onsen Berg, oostkant", "descriptionEn": "Onsen Mountain, east side" },
    { "num": 3, "x": 66, "y": 71, "underwater": true, "descriptionNl": "Whalefall Canyon, onderaan het cluster", "descriptionEn": "Whalefall Canyon, bottom of the cluster" },
    { "num": 7, "x": 34.5, "y": 44.6, "underwater": true, "isDoris": true, "descriptionNl": "Doris (NPC) — shop hier tijdens Rainbow-momenten", "descriptionEn": "Doris (NPC) — shop here during Rainbow moments" }
  ],
  "meteorSpots": [
    { "num": 1, "x": 34, "y": 19, "underwater": false, "descriptionNl": "Noordwestelijk woestijngebied", "descriptionEn": "Northwest desert area" },
    { "num": 5, "x": 12.2, "y": 63.3, "underwater": false, "isDoris": true, "descriptionNl": "Doris (NPC) — shop hier tijdens meteorenregen", "descriptionEn": "Doris (NPC) — shop here during meteor showers" }
  ],
  "bubbleWeek": {
    "weekLabelNl": "Deze week (8-14 aug 2026)",
    "weekLabelEn": "This week (Aug 8-14, 2026)",
    "spots": [
      { "num": 1, "x": 31, "y": 10, "underwater": false, "descriptionNl": "Hoofdeiland, noordpunt", "descriptionEn": "Main island, north tip" },
      { "num": 16, "x": 66, "y": 71, "underwater": true, "descriptionNl": "Whalefall Canyon, onderaan het cluster", "descriptionEn": "Whalefall Canyon, bottom of the cluster" }
    ]
  },
  "dailyPlotsCalendar": [
    { "date": "2026-08-09", "oakPlotNl": "Plot 6", "oakPlotEn": "Plot 6", "fluoritePlotNl": "Plot 11", "fluoritePlotEn": "Plot 11" },
    { "date": "2026-08-10", "oakPlotNl": "🌲 Bos", "oakPlotEn": "🌲 Forest", "fluoritePlotNl": "Plot 7", "fluoritePlotEn": "Plot 7" },
    { "date": "2026-08-29", "oakPlotNl": "Plot 12", "oakPlotEn": "Plot 12", "fluoritePlotNl": "🏛️ Ruïne", "fluoritePlotEn": "🏛️ Ruins" }
  ],
  "event": {
    "nameNl": "Call of Whales",
    "nameEn": "Call of Whales",
    "datesNl": "11 juli – 22 augustus 2026",
    "datesEn": "Jul 11 – Aug 22, 2026",
    "fish": [
      { "nameNl": "Sint-Jakobsschelp", "nameEn": "Scallop", "spotNl": "Walviszee", "spotEn": "Whale Sea", "noteNl": null, "noteEn": null, "emoji": "🐟" }
    ],
    "birds": [
      { "nameNl": "Witvleugelstern", "nameEn": "White Winged Tern", "spotNl": "Bloemenveld", "spotEn": "Flower Field", "noteNl": null, "noteEn": null, "emoji": "🐦" }
    ],
    "recipes": [
      { "nameNl": "IJskoud Oceaandrankje", "nameEn": "Ocean Iced Drink", "ingredientsNl": ["2x Spirulina Poeder", "2x Sterfruit"], "ingredientsEn": ["2x Spirulina Powder", "2x Starfruit"], "emoji": "🍽️" }
    ]
  },
  "nextEventRecipes": [
    { "nameNl": "Herfstpompoensoep", "nameEn": "Autumn Pumpkin Soup", "ingredientsNl": ["2x Pompoen", "1x Room"], "ingredientsEn": ["2x Pumpkin", "1x Cream"], "emoji": "🎃" }
  ],
  "weather": {
    "kind": "rainbow",
    "labelNl": "Regenboog",
    "labelEn": "Rainbow",
    "validUntil": "2026-08-10T17:00:00Z"
  },
  "weekForecast": [
    { "date": "2026-08-07", "kinds": ["rain"] },
    { "date": "2026-08-08", "kinds": ["warm_sun"] },
    { "date": "2026-08-09", "kinds": ["normal"] },
    { "date": "2026-08-12", "kinds": ["heatwave", "meteor"] },
    { "date": "2026-08-19", "kinds": [{ "kind": "rain", "block": "00-06" }, { "kind": "meteor", "block": "18-00" }] }
  ],
  "codes": [
    { "code": "aughatogift", "rewardNl": "50x Maanlicht Kristal, 5x Kleurrijk Fontein Vuurwerk (Roze), 3x Regenboog Fokpoeder", "rewardEn": "50x Moonlight Crystal, 5x Colorful Fountain Firework (Pink), 3x Rainbow Breeding Powder", "expiresNl": "31 aug 2026", "expiresEn": "Aug 31, 2026" }
  ]
}
```

### Velduitleg

- **`rainbowSpots` / `meteorSpots`**: lijst van pinnetjes op de
  eilandkaart. `x`/`y` zijn percentages (0-100) t.o.v. de kaartafbeelding
  (`assets/images/maps/island-map.jpg`), zelfde systeem als de
  bestaande Bubbels-kaart. Laat de array leeg (`[]`) of weg als de
  gebeurtenis niet actief is (bv. nog geen coördinaten bekend).
  **Beide gaan sinds sep 2026 automatisch offline** (`useKindWindowActive`
  in `src/lib/event-window.ts`, gebruikt door `src/data/meteor-spots.ts`
  en `src/data/rainbow-spots.ts`): de app toont de plekken alléén als de
  bijbehorende `weekForecast`-entry met `"kind": "meteor"`/`"rainbow"` +
  `block` aangeeft dat het venster (nog) loopt, per geselecteerde server
  (`useServer().offsetHours`) — dus niet voor iedereen op hetzelfde
  wereldwijde moment, maar op ieders eigen servertijd 18:00 e.d.
  Ertsplekken blijven zichtbaar tot 24u na de meteor-blokstart, Doris bij
  meteorenregen alleen tijdens het 6-uursblok zelf; bij Rainbow geldt voor
  alle plekken (incl. Doris) gewoon het 6-uursblok zelf, geen langer
  hakvenster erna. Je hoeft deze velden dus **niet meer handmatig te
  legen** na afloop (geen `send_later`-reminder meer nodig); je moet wél
  zorgen dat de `weekForecast`-entry voor die dag het bijbehorende
  `kind` + `block` heeft vóórdat je de coördinaten invult, anders blijven
  de plekken (bewust, fail-safe) verborgen.
  **Sinds nov 2026: zet ook `rainbowSpotsUpdatedAt` / `meteorSpotsUpdatedAt`
  (ISO-tijdstip) elke keer dat je `rainbowSpots`/`meteorSpots` bijwerkt** —
  staat dit tijdstip vóór de start van het huidige blok (bv. omdat je
  vergeten bent de locaties aan te passen voor een nieuwe periode), dan
  toont de app niets i.p.v. de oude locaties van de vorige keer. Dit
  voorkomt verwarring bij spelers (gebeurd op de SEA-server: oude Rainbow-
  locaties stonden er nog terwijl de periode allang ververst was). Zet het
  tijdstip dus ook opnieuw als de coördinaten toevallig ongewijzigd blijven.
  `rainbowSpots` ondersteunt `underwater: true` voor de 4 boeketplekken
  in Whalefall Canyon (`whalefall-map.jpg`, van de 4 kan een speler er
  maar 1 daadwerkelijk pakken, verschilt per speler) — die krijgen in
  de app een eigen onderwater-subkaart. **`meteorSpots` moet altijd
  `underwater: false` blijven** — meteorenregen komt alleen aan land
  voor, de app toont bij deze tab bewust nooit de Whalefall-subkaart,
  ook niet als hier per ongeluk `underwater: true` in zou staan (dat
  veld wordt voor `meteorSpots` genegeerd).
  Een entry met `"isDoris": true` (bij beide velden mogelijk) markeert
  Doris' plek (NPC — ze is aanwezig tijdens regen, regenboog én
  meteorenregen, bij haar kun je dan shoppen) en krijgt in de app een
  ander icoon dan de gewone locatiepinnen. Bij `rainbowSpots` kan ze
  zowel op het hoofdeiland (`underwater: false`) als in Whalefall
  Canyon (`underwater: true`) staan — soms zelfs op allebei tegelijk
  (bevestigd door de gebruiker in deel-sessie sep 2026), dus geen
  aanname meer dat het er maar één is; bij `meteorSpots` staat ze
  gewoon als losse pin tussen de andere fragment-plekken op de hoofdeilandkaart.
  Het exacte tijdsblok waarin dit gebeurt hoort in `weekForecast` (zie
  hieronder), niet hier.
  **Observatie (okt 2026): `meteorSpots` hergebruikt grotendeels dezelfde
  plekken bij elk venster.** Vergelijking van de coördinaten over vijf
  losse meteorenregen-vensters (16 sep, 21 sep, 25 sep, 1 okt, 8 okt —
  elke keer apart door de gebruiker aangeleverd, geen kopieer-fout) laat
  zien dat telkens 70-90% van de 10 punten binnen een paar kaart-eenheden
  (<5 van de 0-100-schaal) van een punt uit een ándere keer liggen. Het
  lijkt er dus op dat Heartopia de ertsplekken trekt uit een vaste,
  beperkte pool van onderliggende spawn-locaties op de kaart, niet uit
  volledig vrije willekeur — de kleine afwijkingen zijn vermoedelijk
  gewoon pin-plaatsingsverschillen rond dezelfde plek. Nuttig om te weten
  bij het invullen van een nieuw venster: een nieuwe aanlevering die sterk
  lijkt op een eerdere (zie git-historie van dit bestand) is dus geen
  reden om aan een kopieer/verouderde-data-fout te denken — check wel
  altijd (zoals hierboven) of de gebruiker de coördinaten die ochtend/dag
  zelf opnieuw heeft aangeleverd, i.p.v. aan te nemen dat oude data nog
  geldig is. **Zelfde observatie geldt nog sterker voor de
  Whalefall Canyon-helft van `rainbowSpots`** (de 5 onderwater-boeketplekken):
  over vier losse momenten (20 sep, 27 sep, 30 sep, 7 okt) waren die 5
  coördinaten **elke keer exact identiek**, zonder uitzondering — een
  volledig vaste set, geen variatie. De 3 hoofdeiland-boeketplekken
  wisselen wel, maar tussen een klein aantal vaste clusters (20 sep en
  7 okt hadden toevallig precies dezelfde 3 plekken; 27 sep en 30 sep
  elk een andere, onderling verschillende set).
- **`bubbleWeek`**: de 19 roze-bubbels-locaties van deze week (15 op de
  hoofdeiland-kaart `island-map.jpg`, 4 onderwater op de Whalefall
  Canyon-kaart `whalefall-map.jpg`, onderscheiden via `underwater`).
  Verspringt elke zaterdag 6:00 — `weekLabelNl`/`weekLabelEn` is de
  getoonde weekaanduiding (bv. `"Deze week (8-14 aug 2026)"`), `spots`
  gebruikt hetzelfde `num`/`x`/`y`-systeem als `rainbowSpots`/
  `meteorSpots`. Ontbreekt dit veld, dan valt de app terug op een
  gebundelde (verouderde) standaardlijst. **Zelfde soort hergebruik,
  maar zwakker**: vergelijking van 3 opeenvolgende weken (19-25 sep,
  26 sep-2 okt, 3-9 okt) laat op het hoofdeiland ~40-60% overlap zien
  (6-9 van de 15 plekken binnen een paar kaart-eenheden van een plek uit
  een vorige week) — nog altijd ver boven wat toeval zou geven, maar
  minder uitgesproken dan bij `meteorSpots`/`rainbowSpots`, vermoedelijk
  omdat de pool met 19 plekken per week simpelweg groter is.
- **`dailyPlotsCalendar`**: één entry per kalenderdag (`date` als
  `"YYYY-MM-DD"`) met de Zwervende Eik-plot en Fluoriet-plot van die
  dag — meestal `"Plot <nummer>"` (vaak identiek in NL/EN omdat het
  plot-nummers zijn). Op dagen dat de eik/fluoriet niet op een plot
  staat (in-game-kalender toont dan een locatienaam i.p.v. een
  nummer): gebruik `"🌲 Bos"`/`"🌲 Forest"` voor de eik, `"🏛️ Ruïne"`/`"🏛️ Ruins"`
  voor de fluoriet. Werkt goed vooruit-ingevuld (bv. een hele maand in
  één keer uit een in-game-kalenderafbeelding) — de app zoekt zelf de
  entry voor vandaag op, dagen buiten bereik tonen gewoon "onbekend".
  Het oudere `dailyPlots`-veld (één vaste waarde, geen datum) wordt nog
  ondersteund als terugval-formaat maar is achterhaald zodra deze
  kalender een entry voor vandaag heeft.
- **`event`**: een volledige override van het "Huidig Event"-scherm.
  Ontbreekt dit veld, dan toont de app "Geen actief event" (de
  gebundelde fallback is leeg) — dit veld hoeft dus pas ingevuld te
  worden zodra het volgende event begint.
- **`pastEvents`**: archief van afgesloten events, zodat spelers via
  het nieuwe "🎉 Events"-tabblad op de Vissen/Insecten/Vogels/Koken-
  schermen kunnen terugkijken welke dieren/recepten bij welk event
  hoorden (i.p.v. dat die content verdwijnt zodra een nieuw event
  begint). Elke entry heeft dezelfde vorm als `event`
  (`nameNl`/`nameEn`/…, `datesNl`/`datesEn`/…, plus optioneel
  `fish`/`birds`/`insects`/`recipes` — laat een categorie weg als dat
  event die niet had). **Werkwijze**: zodra een event eindigt en het
  volgende begint, verhuist de oude `event`-inhoud naar een nieuwe
  entry in `pastEvents` (in plaats van overschreven te worden), en
  wordt `event` vervangen door het nieuwe event. Vertaalvelden buiten
  nl/en zijn optioneel (vallen terug op Engels).
- **`nextEventRecipes`**: vooraankondiging van recepten uit een event dat
  nog niet gestart is (Premium-only "Volgend Event"-scherm), zodat
  spelers de benodigde crops/ingrediënten alvast kunnen verzamelen.
  Zelfde vorm als `event.recipes` (`RemoteEventRecipe`), maar los van
  `event`/`pastEvents` — geen eventnaam/datum nodig, puur de
  receptenlijst. Laat leeg/weg als er niks bekend is; het scherm toont
  dan "Niks bekend" i.p.v. een lege lijst. Zodra het event echt begint,
  verhuist de content naar `event.recipes` en leeg je dit veld weer.
- **`weather`**: het spelweer van dit moment. `kind` is `"sunny"`,
  `"rain"` of `"rainbow"` (bepaalt het icoontje); `labelNl`/`labelEn`
  zijn de weergegeven teksten (`"Zonnig"`/`"Sunny"`,
  `"Regen"`/`"Rainy"`, `"Regenboog"`/`"Rainbow"`). `validUntil` is het
  moment waarop dit niet meer geldt **in UTC** — zodra dit tijdstip
  verstreken is, toont de app het weer als "kan verouderd zijn" i.p.v.
  het gewoon te blijven claimen (er is geen officiële API om dit
  automatisch te bepalen). **Zonnig (`"sunny"`) geldt een hele
  speldag** (bevestigd door de gebruiker dec 2026) — zet `validUntil`
  dan op het einde van de huidige speldag, 01:00 Nederlandse tijd de
  volgende kalenderdag (bv. `"...T00:00:00Z"` in de winter, UTC+1).
  **Regen, regenboog en meteorenregen gelden altijd maar één
  6-uursblok** — zet `validUntil` dan op het einde van het huidige
  blok, bv. als het blok om 19:00 Nederlandse tijd eindigt in de zomer
  (UTC+2), zet je `"...T17:00:00Z"`. Dit veld moet dus elke keer dat
  het weer zelf wisselt (niet per se elk blok, als het nog steeds
  zonnig is) opnieuw gezet worden, bv. door het in een chat-sessie te
  vragen na te kijken.
- **`weekForecast`**: de weekvoorspelling uit het in-game
  weekvoorspelling-telefoontje — één entry per kalenderdag (`date` als
  `"YYYY-MM-DD"`, de lokale speldatum, geen terugkerende weekdag).
  `kinds` is een **array** (meestal 1 element, maar een dag kan
  meerdere bijzonderheden tegelijk hebben, bv. regen 's nachts +
  meteorenregen 's avonds — dan gewoon beide in de array zetten, de
  app toont dan beide iconen/teksten achter elkaar). Geldige waarden
  voor `kind`: `"normal"` (niks bijzonders), `"rain"`, `"rainbow"`,
  `"warm_sun"` (warme zon), `"meteor"` of `"heatwave"` (hittegolf). In
  tegenstelling tot `weather` hoef je hier geen `labelNl`/`labelEn` bij
  te zetten — de app kent per waarde een vaste NL/EN-tekst en icoon.
  **Neem bewust ook de dagen zonder bijzonderheden op** (`kinds:
  ["normal"]`) — de app toont dit als een echte weekweergave (vandaag
  t/m zondag) op het homescreen, niet alleen de uitschieters. Dagen
  vóór vandaag worden automatisch niet meer getoond; je hoeft ze dus
  niet te verwijderen zodra ze voorbij zijn.
  Elk element van `kinds` mag óf een kale string zijn (bv. `"rain"`,
  geen tijdstip bekend) óf een object `{ "kind": "rain", "block":
  "00-06" }` zodra je weet in welk 6-uursblok het optreedt — geldige
  waarden voor `block`: `"00-06"`, `"06-12"`, `"12-18"`, `"18-00"`
  (servertijd, dezelfde vier vaste blokken als het spelweer). Zo hoeft
  een speler niet zelf het spel te openen om te zien wanneer precies
  iets begint — de app toont het tijdsblok direct bij het icoon. Laat
  `block` gerust weg als je het (nog) niet weet, bv.:
  ```json
  { "date": "2026-08-19", "kinds": [
    { "kind": "rain", "block": "00-06" },
    { "kind": "meteor", "block": "18-00" }
  ] }
  ```
- **`codes`**: de lijst met actieve redemption-codes op het
  Codes-scherm. Elke entry heeft een `code`, een beloning
  (`rewardNl`/`rewardEn`) en een vervaldatum (`expiresNl`/`expiresEn`,
  vrije tekst — bv. `"31 aug 2026"` of `"Onbekend, recent
  toegevoegd"` als de vervaldatum nog niet bekend is). Vervangt de
  hele lijst zodra dit veld aanwezig is — verlopen codes dus gewoon
  weglaten i.p.v. los markeren. Ontbreekt dit veld, dan valt de app
  terug op de gebundelde (per definitie verouderde) standaardlijst.

## Waar dit in de code zit

- `src/constants/remote.ts` — de URL-configuratie.
- `src/lib/remote-content.ts` — het gedeelde fetch/cache-mechanisme
  (`useRemoteContent()`) en de TypeScript-types voor het schema
  hierboven.
- `src/data/rainbow-spots.ts`, `src/data/meteor-spots.ts`,
  `src/data/daily-plots.ts`, `src/data/current-weather.ts`,
  `src/data/week-forecast.ts`, `src/data/codes.ts` — combineren de
  remote data met een bundel-fallback en de huidige taal.
- `src/data/next-event-recipes.ts` + `src/app/volgend-event.tsx` —
  Premium-tab "Volgend Event", toont `nextEventRecipes` of "Niks bekend".
- `src/data/event-meta.ts` — naam/data van het huidige event, gedeeld
  tussen het homescreen-kaartje en `src/app/events.tsx`.
- `src/app/events.tsx` — combineert `payload.event` met de gebundelde
  `useEventFish()`/`useEventBirds()`/`useEventRecipes()`-hooks.
- `src/app/(tabs)/index.tsx` — toont bovenaan het homescreen: weer,
  weekvoorspelling, huidig event, Rainbow/Meteorenregen-status, en de
  dagelijkse plots.
- `src/lib/event-groups.ts` — combineert `payload.event` + `payload.pastEvents`
  tot gegroepeerde `EventGroup[]`-lijsten (per catalogus-categorie).
- `src/components/heartopia/event-groups-list.tsx` — de UI die zo'n
  gegroepeerde lijst rendert (kopje met naam+datum, daaronder de items).
- `src/components/heartopia/hobby-list-screen.tsx` — de `HobbySubTab`
  ondersteunt nu ook `eventGroups` (i.p.v. `items`) voor een "🎉 Events"-
  subtab; zoek/filter-chips worden dan verborgen.
  Vooralsnog alleen live op `src/app/vissen.tsx` (pilot) — de andere
  catalogi (Insecten/Vogels/Koken) volgen na goedkeuring.

## Kalenderafbeelding (Zwervende Eik/Fluoriet-plots per maand)

Los van het JSON-schema hierboven: de "📅 Kalender"-knop op het
homescherm (tussen de Zwervende Eik- en Fluoriet-plot) toont een
afbeelding die rechtstreeks van een vast pad in de repo wordt
opgehaald: `remote-images/plot-calendar.jpg`
(`PLOT_CALENDAR_IMAGE_URL` in `src/constants/remote.ts`). Zelfde
principe als `remote-content.json` — vervang het bestand op datzelfde
pad (altijd dezelfde bestandsnaam) door de nieuwe maand-kalender, en de
update is instant live, geen `eas update` nodig.
