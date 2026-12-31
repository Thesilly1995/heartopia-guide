# Sessielog — Heartopia Gids

Doel van dit bestand: een nieuwe Claude-chat kan dit lezen om snel te snappen wat er al is gebouwd, welke keuzes zijn gemaakt, en wat er nog open staat. Voeg bij een volgende sessie een nieuwe sectie bovenaan toe (nieuwste eerst).

## 2026-12-30/31 — Town Moments-event, stale-standing-branch-bijna-ongeluk, giftcode BIZBOOM, meteorenregen-locaties, kalenderafbeelding januari (ingepland), receptafbeeldingen-project gestart, RevenueCat-premium-migratie uitgelegd

**⚠️ Belangrijke les, eerst (stale standing branch bijna live data overschreven)**: de langlevende standing branch `claude/rewards-gift-code-vylbj0` bleek 684 commits achter `origin/main` te lopen. Een eerste edit-poging voor het Town Moments-event (zie hieronder) ging uit van de lokale `remote-content.json` op die branch — die was nog van vóór de echte Whimsy Business Wave-content (vissen/insecten/bloemen/recepten) en zou die, met een gewone edit, hebben overschreven met lege arrays. **Gelukkig gezien vóór er iets gepusht was** (gebruiker stuurde screenshots van de live app die realtime Whimsy-data toonden die niet overeenkwam met wat ik op het punt stond te schrijven; bevestigd via `git diff origin/main -- remote-content.json`). Fix: edit weggegooid, nieuwe branch **vanaf `origin/main`** gemaakt, daar alleen de bedoelde wijziging toegevoegd. **Afspraak voor elke volgende sessie**: nooit meer `remote-content.json` (of een ander door externe kanalen bijgewerkt bestand) bewerken vanaf de standing branch zonder eerst `git fetch origin main -q && git diff origin/main -- <bestand>` te checken — bij twijfel gewoon altijd een verse branch vanaf `origin/main` gebruiken voor zulke edits (zoals al wel de gewoonte was voor losse feature-branches, maar nu dus ook verplicht voor content-only wijzigingen op dit bestand).

**Town Moments-event toegevoegd** (PR #472, `pastEvents`): 8 Herdenkingstaarten (Mixed Market, Ancient Summoning, Beaver Cup, Whale Hunting Season, Snow Season, Dream Light and Shadow, Near Gathering, Party Festival Commemorative Cake) uit een wiki-gids van de gebruiker, 31 dec 2026 – 18 jan 2027, elk Tarwe/Boter/Melk/Gepasteuriseerd Ei, 690→1035→1380→2760→5520 goud (standaard 1×/1.5×/2×/4×/8×-multiplier). Apart event van het lopende Whimsy Business Wave (19 dec – 30 jan), alleen recepten, geen vissen/vogels/insecten.

**Giftcode BIZBOOM toegevoegd** (PR #474, via de dagelijkse codes-check-routine): 30x Maanlichtkristal, verloopt 31 jan 2027.

**Meteorenregen-locaties bijgewerkt** (PR #475): 10 nieuwe coördinaten voor het 18-00-blok van 31 december (incl. Doris op plek 10), `meteorSpotsUpdatedAt` + top-level `updatedAt` gebumpt zodat de vers-check (`useActiveKindBlockStart`) ze accepteert.

**Kalenderafbeelding januari 2027 — archiefbestand toegevoegd, live-wissel INGEPLAND maar nog niet uitgevoerd** (PR #473): gebruiker maakte een eigen branded "Bronnenkalender"-afbeelding voor januari; alle 31 dagen handmatig geverifieerd tegen de live in-app kalenderdata (kwam exact overeen). Afbeelding verkleind naar 896×1200 (zelfde conventie als bestaande maandbestanden) en toegevoegd als `remote-images/plot-calendar-january-2027.jpg`. **De live `remote-images/plot-calendar.jpg` zelf is bewust nog NIET overschreven** — gebruiker wil de wissel pas op "1 januari 00:00 servertijd" (haar server is Global, offset +1, dus **2026-12-31T23:00:00Z** UTC). Hiervoor is een eenmalige `send_later`-herinnering ingepland (`trigger_id: trig_01VKRBFaZuhF2jtMGdEbSYCj`) met instructies om dan `remote-images/plot-calendar-january-2027.jpg` naar `remote-images/plot-calendar.jpg` te kopiëren en te mergen naar main. **Als deze sessie om wat voor reden dan ook niet meer actief is wanneer die herinnering afgaat, moet een volgende sessie dit handmatig alsnog doen** (simpele bestandskopie + commit/PR, geen build nodig — zie `src/constants/remote.ts` voor de uitleg van dit mechanisme).

**Receptafbeeldingen-project gestart (nog in uitvoering, geen code/schema gewijzigd)**: gebruiker wil alle 125 recepten (`src/data/recipes.ts`) een eigen afbeelding geven, in een realistische foto-stijl, zelf gegenereerd met Gemini (tekst-only prompts, geen screenshot-"redraws" — bewust gekozen i.v.m. copyright-risico/de eerdere Google Play DMCA-schorsing van de oude app). Recepten zijn ingedeeld in 17 categorieën (Jams, Taarten, Rolcakes, Milkshakes, Thee/koffie, Maankoeken, Zongzi, Gegrilde paddenstoelen, Eieren, Zeevruchten, Pasta/Italiaans, Burgers/vlees, Sauzen/soepen, Maaltijd-sets, Crossover-items ⚠️ geen personagenamen gebruiken i.v.m. Sanrio/hondenras-IP, Halloween-event, Overige bijzondere gerechten) en worden groep voor groep aangeleverd/beoordeeld. **Voortgang**: Jams t/m Sauzen/soepen (13 groepen) zijn binnen en goedgekeurd; Maaltijd-sets is de eerstvolgende groep (net doorgegeven: House Salad, Picnic Set, Candlelight Dinner, Egg Rice Bowl). Nog geen `RecipeItem`/`recipes.ts`-schemawijziging of UI-werk gestart — dat volgt pas als alle 125 afbeeldingen binnen zijn.

**RevenueCat-premium-migratie (oude app → nieuwe app) uitgelegd, niets nieuws gebouwd**: gebruiker vroeg of premium van oude-app-kopers kan worden doorgezet als ze de e-maillijst heeft. Uitgelegd dat Play Billing-aankopen per app-package gescoped zijn, dus "Restore purchases" dat niet kan herstellen na een package-wijziging. Bleek bij nazoeken dat de benodigde koppeling (RevenueCat-klant-ID aan Supabase-account-ID koppelen via `Purchases.logIn`/`logOut`, zodat een klant later opzoekbaar is op e-mailadres) al op 15 dec was gebouwd en gemerged (PR #413 nieuwe RevenueCat-app/API-key voor het nieuwe package, PR #414 de identity-koppeling zelf, `src/hooks/use-auth.tsx` + `src/constants/purchases.ts`) — stond nog niet in dit sessielog. Plan, zodra gebruiker de lijst heeft: oude kopers laten inloggen op Cloud Save met hetzelfde e-mailadres, daarna handmatig een "promotional entitlement" toekennen in het RevenueCat-dashboard.

## 2026-12-26 — Event Whimsy Business Wave: Horn Box Puffer, 5 insecten + eerste event-bloem (PR #454)

Gebruiker stuurde 3 community-screenshots ("Seasonal Limited Insects/Fish", "*Limited flowers") met data voor het huidige event. Bevestigd door gebruiker: het huidige event is **Whimsy Business Wave** (19 dec 2026 – 30 jan 2027, niet My Little Pony — dat was al afgelopen, stond al goed in `remote-content.json`).

- **Vissen** (`event.fish`): van de 4 vissen in het plaatje stonden er al 3 in de data (Golden Bristlenose Pleco = "golden bearded fish", Medaka = "observe the blue medaka" — bleek een knoptekst, geen naam, Golden Pink Guppy, Sky Blue Ribbon Guppy = "Ribbon Guppy"). Alleen **Horn Box Puffer** (NEW-badge in het plaatje) was nieuw, toegevoegd met prijzen berekend via de in het plaatje vermelde multiplier (2★=1★×1.5 naar beneden afgerond, 3★=×2, 4★=×4, 5★=×8 — zelfde patroon als de al bestaande Golden Bristlenose Pleco-rij, geverifieerd).
- **Insecten** (`event.insects`, stond nog leeg): Pictograph Spodoptera, Longan Lanternfly (naam gecorrigeerd — het plaatje toonde "Longan Chicken", een letterlijke machine-vertaling van 龙眼鸡, de Chinese naam voor een lantaarndrager-insect/lanternfly; gebruiker gaf expliciet toestemming om duidelijke vertaalfouten zelf te corrigeren), Violin Beetle, Golden Comb Tortoise Beetle, en Poodle Moth (nog vergrendeld — "Special Oddity Beetle Event", pas vrij in week 3 van fashion season, prijzen daarom bewust op `null`).
- **Nieuwe "flowers"-categorie in het event-schema**: events hadden tot nu toe nooit een eigen bloem-sectie. `RemoteEventOverride`/`RemoteEventArchiveEntry` (`src/lib/remote-content.ts`) en het Events-scherm (`src/app/events.tsx`) uitgebreid met een volwaardige `flowers`-tab (zelfde opzet als Vissen: naam/spot/note/emoji/goud+token-sterrentabel, eigen AsyncStorage-sterren-key `heartopia:event:bloemen:stars`). Eerste gebruik: **Red Water Hyacinth** (Eichhornia crassipes) — volledige 1-5★ prijstabel was al compleet aangeleverd in het plaatje, dus geen multiplier-berekening nodig.
- **Bewuste keuze**: de permanente Flowers-cataloguspagina zelf (`flowers.ts`) is NIET aangepast — dit is event-exclusieve content, hoort dus in het Events-scherm, niet in de permanente bloemenlijst.

**Les voor vervolgsessies**: community-screenshots van Chinese bronnen bevatten soms machine-vertaalfouten die evident zijn (een UI-knoptekst die als itemnaam wordt gelezen, een letterlijke woord-voor-woord vertaling van een soortnaam) — bij twijfel navragen bij de gebruiker of zelf corrigeren mag, niet blind overnemen.

## 2026-12-25 — Dagelijkse codes-check, Iris-bloem, Pinguïn-terugkeer + kaartpin, level 14/15-content

**Dagelijkse codes-check (nieuwe scheduled task)**: op verzoek een dagelijkse Routine ingepland (cron `13 8 * * *` UTC, self-bind op deze sessie, `trig_01FMye7kySQ4fhWzzVsoxrSL`) die https://heartopia.life/codes/#active-codes ophaalt, vergelijkt met `remote-content.json`, en alleen bij een nieuwe code een PR aanmaakt — blijft stil (geen melding) als er niets nieuws is. Eerste run (nog dezelfde dag) bevestigde: alle 10 actieve codes op de site stonden al in `remote-content.json`, dus terecht stille noop.

**Iris-bloem toegevoegd** (PR #451): lvl 7, Zeldzaam, groeitijd 1 dag 6 uur, 1★ 360 munten — 2★-5★ (540/720/900/1440) berekend via de bestaande ster-prijs-multiplier (3★=1★×2, 5★=1★×4, 2★/4★=×1.5/×2.5 afgerond naar boven op 5-tal), seedPrice 120 (zelfde als Anjer, ook lvl 7). Eigen illustratie (`assets/images/flowers/iris.png`) gemaakt van een door de gebruiker aangeleverde stockfoto: gecropt tot alleen de bloem, achtergrond transparant gemaakt (zelfde crop/alpha-pipeline als eerdere bloem-/vissen-artwork), formaat afgestemd op de bestaande bloem-illustraties (~154×216). Geplaatst direct na Ochtendglorie in `FLOWERS_RAW`/`FLOWER_IMAGES`, zoals gevraagd.

**Pinguïn weer actief sinds 26 december** (PR #449): de pinguïn (tijdelijk dier, Winter Frost Season) is vanaf 26 dec weer te voeren/levelen (max niveau 5, stond al goed in `WILD_ANIMAL_MAX_BOND`). Note-teksten in `src/data/wild-animals.ts` aangepast van "afgelopen event, kan niet meer gevoerd worden" naar "terug sinds 26 december 2026". Daarna (PR #450) ook een kaartpin voor de pinguïn toegevoegd aan `src/data/wild-animal-locations.ts` (`{ num: 9, name: 'Penguin', x: 42.5, y: 16, emoji: '🐧' }`), coördinaat aangeleverd via de kaart-tool.

**Level 14/15-content: 4 hobby's naar max niveau 15** (PR #452): gebruiker meldde dat Tuinieren, Insecten vangen, Vogels fotograferen en Vissen nu max niveau 15 kennen (was 13/14), en gaf een grote batch nieuwe, permanente content door (niet event-gebonden):
- `HOBBY_LEVEL_MAX` (`src/data/hobby-levels.ts`): `vissen`/`tuinieren`/`insecten`/`vogels` → 15 (koken en ocean_cleanup ongewijzigd).
- **Bloemen**: Canna (lvl 14, Legendarisch, groeitijd 3 dagen, 1★ 845 → 2★-5★ 1270/1690/2115/3380 via de ster-multiplier) en Korenbloem/Cornflower (lvl 15, Legendarisch, 3 dagen, 1★ 300 → 450/600/750/1200). SeedPrice bij gebrek aan bevestigde waarde op 300 gehouden (plateau van de bestaande Legendarisch-reeks lvl 10-13) — nog niet expliciet door gebruiker bevestigd, mag gecorrigeerd worden zodra ze dit weet.
- **Insecten**: Bruin Dikkopje/Dingy Skipper (lvl 14, Bloemenveld/Walvisberg, altijd weer, **verkoopprijzen bewust op `null`** — gebruiker gaf expliciet aan dat deze nog niet bekend zijn, niet gokken), Rode Rozentakinsect/Red Rose Stick Insect (lvl 15, Fishing Village/East Pier, 's Nachts/Avond, Zonnig/Regenboog, 1★-5★ 370/555/740/1480/2960 — nieuwe categorie "Wandelende Tak"/"Stick Insect" toegevoegd, bestond nog niet), Dunvleugelcicade/Thin-winged Cicada (lvl 15, Bos/Springpuzzel, Ochtend/Overdag, Zonnig/Regenboog, 1★-5★ 295/442/590/1180/2360, categorie Wants/Bug hergebruikt van de bestaande Cicade).
- **Vogels**: Feepitta/Fairy Pitta (lvl 15, Bos/Hertentoren, Overdag/Avond, enkel Regenboog, prijzen `null`) en Regenboogtoekan/Keel-billed Toucan (lvl 15, Onsen Berg/Ruïnes, Overdag/Avond, elk weertype, prijzen `null`) — beide expliciet "nog niet bekend" van gebruiker.
- **Vissen**: Arapaima (lvl 15, Buitenwijkmeer/Suburban Lake, Ochtend/Overdag, Zonnig/Regenboog, 1★-5★ 850/1275/1700/3400/6800) en Mantarog/Manta Ray (lvl 15, nieuwe locatie Kalme Zee/Calm Sea, Overdag/Avond, Zonnig/Regenboog, zelfde prijzen als Arapaima).
- Tijdvak-vertaling (bv. "06-00" → "Ochtend / Overdag / Avond") afgeleid uit het vaste 6-uursblokken-patroon van het spel (00-06 's Nachts, 06-12 Ochtend, 12-18 Overdag, 18-00 Avond) — woordvolgorde in de data is altijd vast Nacht→Ochtend→Overdag→Avond, ongeacht de chronologie van de subset.
- ES/PT/FR/DE-namen voor de 3 nieuwe insecten en 2 nieuwe vogels zijn eigen vertalingen (geen heartodex-brondata beschikbaar, is te nieuw) — op basis van bestaande/reële soortnamen, maar **niet community-bevestigd**. Bij twijfel/correctie van de gebruiker later aanpassen.
- **Bewust nog niet toegevoegd**: de 4 nieuwe zaden (Komkommer, Lemon, Onion, Cherry) — gebruiker zoekt deze zelf nog op in het spel en stuurt morgen foto's.

**Les voor vervolgsessies**: bij "nieuw en voor altijd"-content (niet events) altijd in de hoofdbestanden (`flowers.ts`/`insects.ts`/`birds.ts`/`fish.ts`), nooit in de `event-*.ts`-varianten. Het vaste 6-uursblokken-schema (00-06/06-12/12-18/18-00) is herbruikbaar voor toekomstige tijdvak-vertalingen van insecten/vogels/vissen.

## 2026-12-21 — Puzzels/Boeken/CD's: layout als Badges, zonder icoon

Gebruiker wilde de item-weergave van Puzzels/Boeken/CD's (`src/components/heartopia/collection-list-screen.tsx`, gebruikt door `src/app/puzzels-boeken.tsx`) hetzelfde als het Badges-scherm: een nette lijst onder elkaar, zonder afbeelding/icoon, alleen de naam + een vinkbox om 'm als verzameld te markeren. Eerste interpretatie (afbeeldingen per item toevoegen, zoals bij Beeldhouwen/sculptures) was verkeerd — gebruiker verduidelijkte dat ze juist het tegenovergestelde wilde (icoon wég, niet een icoon toevoegen).

**Fix**: `emojiBadge`/`emoji`/`collectedOverlay`-weergave vervangen door hetzelfde vinkbox-patroon als `src/app/todo.tsx` (22×22 afgerond vinkje, geel bij aangevinkt, naam doorgestreept). Geverifieerd via Playwright (lijst + aanvink-interactie) vóór mergen. PR #444, gemerged.

**Let op voor vervolgsessies**: bij het testen bleek de standing-branch `claude/rewards-gift-code-vylbj0` een sterk verouderde versie van dit bestand te bevatten (nog de oude 2-koloms-grid-met-icoon-layout) — altijd verifiëren/bouwen vanaf een verse branch op `main`, nooit vanaf de standing-branch zelf, anders overschrijf je per ongeluk recentere wijzigingen.

## 2026-12-21 — Redesign-concept uitgewerkt als Artifact (nog GEEN code gewijzigd, bewust uitgesteld tot na Apple-goedkeuring premium)

**Context**: gebruiker wil een compleet nieuwe layout voor de app, maar pas uitrollen zodra Apple de premium/IAP-feature heeft goedgekeurd — want layout/navigatie-wijzigingen zitten in de JS-bundle en vereisen dus (anders dan alle `remote-content.json`-only wijzigingen deze sessie) een nieuwe `eas build` + App Store/Play Store-resubmissie. Gebruiker heeft wel expliciet gezegd dat het ontwerp/plannen nu al mag beginnen ("Je mag zeker alvast beginnen"). Referentiebeeld: screenshot van een andere app ("Petit Pocket", fan-gids voor game "Petit Planet") met een "open je mobieltje"-homescreen (4-koloms grid van gekleurde app-icoon-tegels) en een 3-tabs-onderbalk (Zoeken/Home/Profiel).

**Expliciete eisen van de gebruiker** (verbatim-samenvatting):
- Homescreen moet aanvoelen als "je mobieltje openen en de apps zien staan" — icoon-grid i.p.v. de huidige lange verticale lijst met kaarten.
- In de kleuren van Heartopia (niet de paars/roze van het voorbeeld).
- Rechtsonderin een **Profiel**-tab — alles wat nu met profiel te maken heeft (naam, UID, level, membership, server-keuze, taalkeuze, donkere-modus-schakelaar) gaat daar naartoe, dus weg uit Home.
- Middenonder een **Home**-knop.
- Linksonderin een **Zoeken**-tab — gebruiker kan bv. een gerecht zoeken en wordt direct naar die pagina geleid.
- Het event, de weersverwachting, de dagelijkse plots (eik/fluoriet + kalenderknop) en de bubbels-voortgang moeten bovenin Home blijven staan (net als nu) — alleen het weer-blokje mag kleiner/compacter.

**Wat is opgeleverd (Artifact "Heartopedia redesign", Design-canvas type, 3 gekoppelde telefoon-mockups 390×844, klikbaar doorlinkbaar)**: https://claude.ai/artifact/MdLpmvyKL7XbNeus5JjDLG
- **Home**: header (geen server/taal/donkere-modus-knoppen meer — die staan nu in Profiel), event-kaart, compact weer-widgetje, daarna weer de 3 herkenbare kaartjes voor 🌈/☄️ regenboog&meteoor, 🌳/💎 dagelijkse plots + kalenderknop, en 📋/🫧 missies&bubbels (eerste opzet had dit te veel samengeperst tot onleesbare chips — hersteld na feedback gebruiker). Daaronder een 4-koloms icoon-grid, gegroepeerd per bestaande categorie (Hobby's 8, Extra 2, Spel 4, Premium 6 — met 🔒 op de 2 nog-vergrendelde items Meldingen/Cloud Save t.t.z. in de mockup, Overig 3).
- **Zoeken**: zoekbalk + voorbeeldresultaten (recept/vis/zaad) die naar de juiste pagina zouden springen.
- **Profiel**: naam/level/UID-kaart, membership-kaart, instellingenlijst (server/taal/donkere modus).
- **Dark mode**: alle 3 schermen hebben een echte ☀️/🌙-schakelaar (via component-`state`, niet alleen een Tweaks-prop) die live omschakelt naar exact de donkere kleuren uit `src/constants/heartopia-colors.ts` (`dark`-object). Op gebruikersverzoek ook een losse PNG-screenshot van de donkere Home-mockup gestuurd (gerenderd met Playwright vanaf een losse statische HTML-kopie, niet vanaf de Artifact-runtime zelf, puur om een downloadbaar plaatje te kunnen leveren).

**Nog open/niet besloten**:
- **Zoeken is technisch het grootste nieuwe stuk werk**: op dit moment heeft geen enkele lijst (vissen/recepten/insecten/...) losse detailpagina's per item — alleen categorie-overzichtspagina's. Om echt "naar het gerecht zelf" te kunnen springen moet er óf per item een detailroute komen, óf de bestaande lijstpagina's moeten een item kunnen highlighten/scrollen-naar op basis van een query-param. Nog geen keuze gemaakt.
- Huidige navigatie-basislijn vóór deze wijziging: `src/components/app-tabs.tsx` had maar 1 tab (Home) via `expo-router/unstable-native-tabs`'s `NativeTabs` — de 3-tabs-onderbalk is dus een netto-nieuwe toevoeging, geen herstructurering van een bestaande multi-tab-opzet.
- Premium-sectie in de mockup toont bewust niet alles vergrendeld (zoals het Petit Pocket-voorbeeld ook maar een deel van z'n tegels als 🔒 toont) — welke premium-features straks écht een slotje krijgen in de nieuwe grid-stijl is nog niet 1-op-1 vastgelegd, volgt de bestaande `premium`-gating-logica in `src/app/(tabs)/index.tsx`.

**Beslissing (vastgelegd na vraag van gebruiker)**: de losse "Lv."-invoervakjes die nu nog los naast sommige hobby-kaarten op Home staan (`hobbyLevelBox`/`HobbyLevelBox`-gebruik in `src/app/(tabs)/index.tsx`, alleen voor Vissen/Koken/Tuinieren/Insecten/Vogels/Ocean Cleanup) vervallen in de nieuwe grid-opzet — er is geen ruimte voor naast een klein icoon-tegeltje. Dit is geen verlies: `src/components/heartopia/hobby-list-screen.tsx` (het gedeelde component achter al die hobby-pagina's, én Beeldhouwen) toont al een eigen "Jouw niveau"-invoerveld bovenin de hobby-pagina zelf (`HobbyLevelBox`, 'header'-variant — dezelfde die de dark-mode-contrastbug had). Dus: in de nieuwe Home-grid geen niveau-invoer meer per tegel, die blijft gewoon staan op de hobby-pagina zelf, waar 'ie al was.

- **Geen regel productiecode is aangepast.** Dit is puur een visueel/interactief concept in een Artifact; de daadwerkelijke React Native-implementatie (nieuwe routes voor Zoeken/Profiel, `app-tabs.tsx` uitbreiden, Home herbouwen als grid, dark-mode-tokens hergebruiken) start pas zodra de gebruiker het ontwerp definitief goedkeurt én Apple premium heeft goedgekeurd (dan toch al een nieuwe build nodig).

## 2026-12-21 — Fix: niveau-invoerveld onleesbaar in dark mode (alle hobby-schermen)

Gebruiker meldde dat het "Jouw niveau"-invoerveld (bv. bij Beeldhouwen) het ingevoerde cijfer niet goed toont. Oorzaak gevonden in `src/components/heartopia/hobby-level-box.tsx`: de 'header'-variant (het witte invoervakje bovenop de gekleurde gradient-header, gebruikt op élk hobby-scherm — vissen, insecten, vogels, beeldhouwen, etc.) had een **hardcoded witte achtergrond** (`#FFFFFF`) maar een **thema-reactieve tekstkleur** (`c.forest`). In dark mode wordt `c.forest` bijna wit (`#EAF3EA`, bedoeld voor donkere achtergronden elders in de app) — wit-op-wit, dus het cijfer was vrijwel onzichtbaar.

**Fix**: tekstkleur van de 'header'-variant losgekoppeld van het thema — altijd vast donkergroen (`#2B4739`), want die doos blijft sowieso altijd wit, in beide thema's. De 'card'-variant (elders gebruikt, met een wél-thema-reactieve achtergrond) kreeg expliciet `color: c.forest` zodat die daar nog steeds goed meekleurt. Geverifieerd via Playwright met `heartopia:theme-override` op `dark` gezet — cijfer nu scherp leesbaar.

Branch: `claude/fix-level-input-dark-mode`.

## 2026-12-21 — Membership-countdown verloopt nu op de dagelijkse reset i.p.v. het letterlijke activatie-klokmoment

Community-feedback (Shoto): "since the GAMG membership expiration is following the game reset time, I suggest to remove setting time, only the date remain, and set time in each server instead." — de oude countdown (`src/components/heartopia/membership-card.tsx`) telde simpelweg `dagen × 24u` op bij het exacte uur/minuut dat de speler had ingevuld, los van het bestaande servertijd-concept dat de rest van de app al gebruikt (`src/lib/reset-schedule.ts`, dagelijkse reset op 06:00 servertijd).

**Fix**: uur/minuut-invoer volledig verwijderd (alleen Dag/Maand/Jaar), en de countdown rekent nu met de 06:00-servertijd-reset als grens — `totalDays` na de 06:00-reset van de ingevulde activatiedag, in de geselecteerde server (`useServer()`, zelfde hook als bij rainbow/meteor-vensters). `activatedAt` wordt opgeslagen als UTC-middernacht van de ingevulde dag (geen tijd meer relevant). Geverifieerd via Playwright: Junior (7d) geactiveerd op 20 dec op Global (UTC+1) geeft "Nog 6d 0u" vanaf "nu" (21 dec 04:38 UTC) — klopt exact met handmatige berekening (verloopt 27 dec 05:00 UTC = 06:00 Global-tijd).

Branch: `claude/membership-reset-time-fix`.

## 2026-12-18 — Eigen illustraties voor alle 13 hondenrassen (Dog & Cat Moments)

Zelfde patroon als de katten-illustraties (PR #428): `dogs.ts` had het `image?`-veld en de `DogItem`-interface al klaarstaan ("nog niet voor elk ras aanwezig"), nu ingevuld met een `DOG_IMAGES`-lookup op `nameEn` en gekoppeld in `useDogs()`. `huisdieren.tsx` had de render-logica (`pet.image ? <Image/> : <Text>{emoji}</Text>`) al generiek voor beide diersoorten vanuit de kattenwerk, dus daar waren geen wijzigingen nodig.

Alle 13 rassen kwamen in één grid-afbeelding binnen (Poodle, Corgi, Husky, Shiba Inu, Golden Retriever, Dalmatian, Labrador, German Shepherd, Beagle, Rottweiler, Bernese Mountain Dog, Rural Dog, Sled Dog) — standaard foto-pipeline toegepast (pad=8, fuzz=15%, de geleerde photo-realistische default uit de kattenbatch).

**Nieuwe pitfall herkend: "leak-through" ook mogelijk bij foto's (niet alleen illustraties)**: Corgi's witte borst-/pootvlek lag zo dicht tegen de achtergrond dat fuzz=15% er een gat in brandde (zichtbare hap uit de borstvacht op een donkere achtergrond, gevonden tijdens de verplichte visuele montage-check — de automatische opacity-check zag er niets geks in, exact zoals bij de eerdere Tiger Lucine-schelp). Blob-mask-methode gaf hier géén verbetering (sneed per ongeluk de achterkant van de hond af, want "grootste losse component" koos alleen kop+borst). Juiste fix bleek simpelweg een lagere fuzz (8% i.p.v. 15%) — zelfde les als bij Tiger Lucine: leak-through los je op met lager fuzz, stuck-floodfill met hoger fuzz/blob-mask; het is per geval uitproberen welke van de twee zich voordoet.

Overige 12 rassen (incl. de lichte/witte Poedel, Husky, Sledehond) kwamen in één keer goed door pad=8/fuzz=15% — geen verdere escalatie nodig, bevestigd via volledige visuele montage-review op lichte én donkere achtergrond plus live Playwright-verificatie op `/huisdieren` (Honden-tab).

Branch: `claude/dog-artwork`.

## 2026-12-17 — Hobby-lijsten: exact niveau-filter + aparte "sorteer op level" optie (reactie op community-feedback)

Feedback uit de app: *"could you at least add a sorting feature in the hobbies that list them by level/unlock order... the level filters are labeled like '3⭐+' [so] whatever level you choose also shows everything after that level, which kinda defeats the reason why I was trying to filter by that specific level"*. Gold voor Vissen/Insecten/Vogels/Gewassen/Bloemen/beeldhouwwerken via het gedeelde `HobbyListScreen`-component.

**Niveau-filter werd exact i.p.v. "en hoger"** (`src/components/heartopia/hobby-list-screen.tsx`): `maxLevel`/`>=`-filter vervangen door `levelFilter`/`===`-filter (chip-label `Lv.X` i.p.v. `Lv.X+`). De vaste chipset `[1,3,5,7,9]` (sloot oneven-overgeslagen niveaus zoals 2, 4, 6... stilzwijgend uit) is vervangen door een dynamisch berekende `LEVEL_FILTERS` op basis van de daadwerkelijk voorkomende niveaus in die subtab — elk niveau is nu filterbaar en er wordt nooit een leeg filter getoond.

**Losse "Op level sorteren"-optie toegevoegd**, naast de bestaande "A-Z sorteren" (beide nu mutually exclusive via nieuwe `sortMode: 'default' | 'az' | 'level'` state, was een losse boolean `sortAz`). Data-arrays bleken niet altijd al oplopend naar niveau geordend (bv. `crops.ts` heeft Pompoen (level 1) achteraan) — vandaar een expliciete sorteerfunctie i.p.v. vertrouwen op de volgorde in de brondata.

**Bug gevonden tijdens het testen** (niet veroorzaakt door bovenstaande wijziging zelf, maar erdoor aan het licht gekomen): `keyExtractor={(item) => item.name}` in de FlatList gaf problemen zodra de sorteervolgorde verandert, omdat twee verschillende insecten ("Asian Lady Beetle" lvl 5 en "Greater Asian Lady Beetle" lvl 11) toevallig dezelfde Nederlandse naam delen ("Aziatisch Lieveheersbeestje") — FlatList's keyExtractor gebruikte alleen de (niet-unieke) naam, waardoor na het wisselen van sorteervolgorde één item op een verkeerde positie bleef hangen. Dit was onzichtbaar zolang de lijst altijd in vaste volgorde werd getoond, maar werd meteen zichtbaar met deze nieuwe sorteerfunctie. Fix: `keyExtractor={(item, index) => \`${item.name}-${item.level}-${index}\`}` — geen wijziging aan de spelgegevens nodig, beide insecten zijn legitiem verschillend (andere rarity/level/vindplek), alleen de NL-vertaling van hun naam valt toevallig samen.

Backward-compat: opgeslagen filters lezen oude sleutelnamen (`maxLevel`, `sortAz`) nog in als fallback bij het laden, zodat bestaande gebruikers geen filters "verliezen" bij het updaten. Getest via Playwright op `/insecten`: exact-match filter (Lv.3 toont alleen de 7 Lv.3-insecten, niet alles vanaf 3), oplopend sorteren op niveau (volledige lijst 1→14 correct, inclusief de twee gelijknamige insecten), en A-Z deactiveert automatisch "Op level sorteren" en vice versa.

Branch: `claude/level-sort-and-exact-filter`.

## 2026-12-17 — Dog & Cat Moments: vriendschap/acties/voeding nu per individueel dier i.p.v. per ras

Gebruiker had meerdere katten/honden van hetzelfde ras (bv. 2x Siamees) en kon ze al apart benoemen via "+ Nog een naam", maar vriendschapsniveau, getrainde acties en voedingslijst werden gedeeld door alle dieren van dat ras — vroeg om dat per dier te scheiden.

**Databasewijziging** (`src/app/huisdieren.tsx`): `petNames` ging van `Record<string, string[]>` (namen zonder eigen identiteit) naar `Record<string, PetSlot[]>` met `PetSlot = { id: string; name: string }`. Vriendschap (`bonds`), acties (`actions`), voedingslijst (`feeding`) en geprobeerde items (`triedDishes`) zijn nu gesleuteld op dat stabiele `id` i.p.v. op de rasnaam. **Belangrijk**: een stabiel ID per dier (niet de array-index) is noodzakelijk — bij array-index-gebaseerde sleutels zou het verwijderen van dier 1 uit een lijst van 3 de opgeslagen data van dier 2 en 3 laten "opschuiven" naar de verkeerde dieren.

**Migratie van bestaande data** (`migratePetState`): bestaande gebruikers hadden ofwel het oudste formaat (1 naam-string per ras) of het tussenformaat (naam-array zonder IDs), met vriendschap/acties/voeding/geprobeerd nog steeds per ras opgeslagen. Het eerste dier van elk ras krijgt een voorspelbaar `${ras}::legacy0`-ID, en alle bestaande per-ras-data verhuist daar automatisch naartoe bij de eerstvolgende keer laden — geverifieerd met een Playwright-test die oude-formaat-data in `localStorage` zette en bevestigde dat naam, vriendschapsniveau (7/15), getrainde acties (specifieke sterwaarden per actie) en voedingslijst (incl. favoriet-vinkje) allemaal correct overkwamen. Oude per-ras-sleutels worden niet actief opgeruimd (onschadelijke restjes in de opslag).

**Nieuw dier toevoegen**: "+ Nog een naam" voegt nu een volledig nieuw blok toe (naam + vriendschapsniveau + getrainde acties + voedingslijst, met een scheidingslijn tussen dieren) i.p.v. alleen een extra naam-invoerveld. Dier verwijderen ruimt ook de bijbehorende vriendschap/acties/voeding/geprobeerd-data voor dat specifieke dier op. De rasnaam-header toont het hoogste vriendschapsniveau onder alle dieren van dat ras (`breedMaxBond`).

Branch: `claude/per-pet-progress-tracking`. Getest via Playwright: migratie van oude data (zie boven) en onafhankelijkheid van een 2e dier (vriendschapsniveau van dier 2 omhoog zetten liet dier 1's niveau ongemoeid).

## 2026-12-17 — Katten (25/25) artwork — eerste keer met ECHTE FOTO's i.p.v. AI-illustraties

Eerste catalogus deze sessie met **fotorealistische** Gemini-afbeeldingen (echte kattenrassen-foto's op witte achtergrond) i.p.v. de getekende/geïllustreerde stijl van eerdere catalogi. Pipeline bleek identiek bruikbaar, met twee punten van aandacht:

- **Stuck floodfill kwam veel vaker voor dan bij illustraties**: 7 van de 9 katten in de eerste batch liepen vast op de standaard fuzz=10% (opaciteit ~0,80, tekstlabel zichtbaar doorheen). Waarschijnlijke oorzaak: foto's hebben meer natuurlijke kleurvariatie/ruis in de "witte" achtergrond dan een vlakke illustratie-achtergrond, waardoor fuzz=10% vaker net niet genoeg is. **Nieuwe aanpak voor foto-catalogi**: start meteen met pad=8 (ipv 14) + fuzz=15% als eerste poging i.p.v. de oude standaard pad=14/fuzz=10%, en reprocess pas omlaag als dat ergens tóch te veel wegvreet.
- **Witte/bleke katten (White Cat, Piebald Cat, Panda Cat, Silver British Shorthair, Cow Cat, Silver Shaded Cat, White Tabby) werden op fuzz=15% zichtbaar aangevreten** (stukken wit vacht verdwenen, exact het patroon van de witte-bloemblaadjes-valkuil) — opgelost met de bestaande `subject_mask_alpha.py`/`flower_pipeline.sh`-methode (largest-connected-component i.p.v. corner-floodfill). Voor White Tabby moest de grens-marge (border-clear) van `flower_pipeline.sh` opgehoogd worden van 16 naar 24, omdat bij de grotere pad=14-crop (nodig om niet tegen het tekstlabel te botsen bij deze brede foto) het dunne kaderlijntje verder van de rand af staat dan bij de eerdere kleinere pad=8-crops.
- **Vuistregel bevestigd voor foto-catalogi**: visueel beoordelen of een dier "overwegend wit/lichtgekleurd vacht" heeft is vooraf al een sterke voorspeller van welke aanpak nodig is — bij twijfel gewoon meteen met de blob-mask-methode beginnen i.p.v. eerst fuzz-escalatie te proberen en pas bij zichtbare schade om te schakelen.

`src/data/cats.ts` kreeg een `image?`-veld (patroon zoals overal elders); `src/data/dogs.ts` kreeg hetzelfde veld alvast mee (nog ongevuld) omdat `huisdieren.tsx` beide typen door elkaar rendert in één `(CatItem | DogItem)[]`-lijst — zodra de hondenfoto's binnenkomen is alleen een `DOG_IMAGES`-lookup + de `image:`-regel in `useDogs()` nog nodig, de render-kant (`huisdieren.tsx`) is al klaar.

Branch: `claude/cat-artwork-icons`. Alle 25 katten geverifieerd met de 3 automatische checks + volledige visuele montage (licht én donker) + live app via Playwright (volledige lijst gescrolld).

## 2026-12-17 — Puzzels/Boeken/CD's: layout omgezet naar de Badges-stijl (geen eigen illustraties gepland)

Gebruiker gaf aan dat Puzzels (134), Boeken (40) en CD's (20) — in tegenstelling tot de dieren/planten/schelpen-catalogi hierboven — **geen** eigen AI-illustraties krijgen (te veel items, te generiek/abstract van aard voor een zinvolle Gemini-prompt). Ze vroeg om deze catalogus daarom visueel te laten aansluiten bij hoe `badges.tsx` zijn items toont (enkele-kolom lijst: icoon-badge + naam op één rij, i.p.v. de eerdere 2-koloms grid-kaarten), zodat het emoji-only karakter niet als "nog niet afgemaakt" oogt.

**Wijziging**: `src/components/heartopia/collection-list-screen.tsx` (gebruikt door `puzzels-boeken.tsx`, het enige scherm dat dit component gebruikt) omgezet van `numColumns={2}` grid-kaarten naar een enkele-kolom `FlatList` met rij-kaarten (`flexDirection: 'row'`), met dezelfde afmetingen/stijl als de bestaande `emojiBadge` in `badges.tsx` (52×60, rechthoekig i.p.v. vierkant). Verder ongewijzigd: zoekbalk, subtabs, disclaimer, "verzameld"-toggle-gedrag en -teller werken identiek aan daarvoor.

Branch: `claude/collections-badge-style-layout`. Geverifieerd via Playwright: Puzzels- en Boeken-tab, en het aanvinken van een item (doorstreep-tekst + overlay-vinkje, exact zoals bij Badges).

## 2026-12-17 — Schelpen (30/30) artwork + nieuwe valkuil: floodfill kan dóór een fijn getextureerd oppervlak heen lekken

Ocean Cleanup → Schelpencatalogus (`src/app/ocean-cleanup.tsx`, `src/data/shells.ts`) kreeg dezelfde behandeling als eerdere catalogi: alle 30 schelpen (3 grids: 9+9+12) hebben nu een eigen illustratie i.p.v. het 🐚-emoji. Dit scherm is géén `HobbyListScreen`-instantie maar een eigen custom component — `shellEmoji`-`<Text>` kreeg dezelfde `item.image ? <Image/> : <Text>{emoji}</Text>`-fallback als elders, met een nieuwe `shellImage`-stijl (28×28, iets kleiner dan de gebruikelijke 34×34 omdat er hier geen ronde badge-container omheen zit).

**Nieuwe valkuil — Tijgerlucine (Tiger Lucine)**: na de normale pipeline (pad 14, fuzz 10%) verscheen een duidelijk donker "krabbel"-patroon midden op de schelp zodra tegen een donkere achtergrond gecomposit werd — zag eruit als tekst die er doorheen schemerde, maar de brontekst-labelcrop zelf was volledig schoon (geverifieerd door elke pipeline-stap los te inspecteren: de ruwe crop was intact, pas ná `make_transparent3.sh` verscheen het patroon). **Werkelijke oorzaak**: deze schelp heeft een fijn geweven/rooster-achtig oppervlaktepatroon (lichte en iets donkerdere ruitjes); bij fuzz=10% matchten sommige van de lichtste ruitjes toevallig binnen de fuzz-tolerantie van de witte achtergrond, en omdat die ruitjes via de kleinste kiertjes tóch verbonden waren met de buitenrand, "lekte" de corner-floodfill via die kiertjes het oppervlak zelf in — met als resultaat losse transparante vlekjes tussen de nog-opake rasterlijntjes, wat bij compositing tegen een donkere achtergrond als een net/krabbel-patroon zichtbaar wordt. **Oplossing**: fuzz verlagen (5% loste het volledig op, zonder enig verlies van de schelp zelf) — het omgekeerde van de eerdere valkuilen waarbij juist een hógere fuzz nodig was. **Les voor volgende catalogi**: bij een onderwerp met een fijn rooster-, vlecht- of streeppatroon (rieten mand, geweven textiel, fijn geribd schelpoppervlak) is **lekken-naar-binnen** een reëel risico naast het bekende **vastlopen** (stuck floodfill) — controleer daarom altijd de donkere-achtergrond-compositie van élk item visueel, ook als de rand-clip- en isolated-lines-checks én de ondoorzichtigheids-fractie allemaal "schoon" melden, want dit specifieke faalpatroon verlaagt de ondoorzichtigheids-fractie juist (ziet er qua getal dus "gezond" uit) in plaats van hem te verhogen.

Branch: `claude/shell-artwork-icons`. Alle 30 schelpen geverifieerd met de 3 automatische checks + volledige visuele montage (licht én donker, expliciet gecheckt op het nieuwe lek-patroon) + live app via Playwright (volledige lijst gescrolld).

## 2026-12-17 — Gewassen (15/15) en Bloemen (13/13) artwork + NIEUWE methode voor witte/lichte onderwerpen op (bijna-)wit

Zelfde grid-pipeline als eerder (Vissen/Insecten/Vogels/Wilde Ingrediënten), ditmaal in één keer 2 complete grids ontvangen (één 3×5-grid voor alle 15 gewassen, één niet-uniform 3+3+3+4-grid voor alle 13 bloemen) i.p.v. in losse batches.

**Gewassen**: verliep grotendeels volgens het standaard `auto_bbox_crop.py`-recept, met twee nieuwe losse lessen:
- **Wortel en Rijst (Paddy Rice) liepen vast (floodfill-fractie 0,92–0,94)** — net als de Tak (Branch) bij Materialen eerder deze sessie: een dunne, vertakte vorm (wortelloof, rijst-aartjes) tegen een effen witte achtergrond is een herhaald risicopatroon. Fuzz 15% loste het in beide gevallen volledig op zonder de vorm zelf aan te tasten.
- **Losse geïsoleerde randlijn-pixels die de 4-staps `clear_isolated_lines*.py`-check misten**: bij Aardappel, Tarwe, Ananas, Maïs en Pompoen bleef een 1–3px brede, met een duidelijke (≥10px) transparante tussenruimte geïsoleerde opaque lijn exact op de laatste rij/kolom staan — blijkbaar buiten het gevoeligheidsbereik van de bestaande detectoren (die werken met een iets ruimere marge rond de rand). Opgelost met een simpele gerichte `-crop` die een paar pixels van de betreffende rand afsnijdt, middenin de gemeten transparante tussenruimte — nooit zomaar een vast aantal pixels afknippen zonder eerst de exacte locatie van de geïsoleerde lijn en de ruimte eromheen te meten (`convert x.png -alpha extract txt:-` per kolom/rij tellen), anders loop je alsnog het risico een echt randdetail (vingertop, blaadje) mee af te snijden.

**Bloemen — nieuw en fundamenteel ander probleem, niet eerder gezien bij dieren/insecten/voedsel**: 12 van de 13 bloemen (alles behalve Tulp) liepen compleet vast op de standaard corner/edge-floodfill-aanpak (floodfill-fractie 0,74–0,82, vrijwel de hele canvas bleef ondoorzichtig wit) — zelfs bij fuzz tot 20–25%. Root cause, zorgvuldig uitgezocht met px-voor-px sampling: elke grid-cel heeft een flinterdun (1–2px), bijna-wit maar niet-puur-wit kaderlijntje (bv. RGB 225,225,225) vlak binnen de celrand. Bij bloemen met overwegend wít/crème bloemblaadjes ligt de fuzz-tolerantie die nodig is om dát lijntje "wit genoeg" te laten lijken (±fuzz 12%) griezelig dicht bij de fuzz-tolerantie die ook delen van de bloemblaadjes zelf als achtergrond gaat meenemen — bij elke geprobeerde fuzz-waarde brokkelden de blaadjes zichtbaar af (vergelijkbaar met de eerder gedocumenteerde Orchid Mantis-/Common Blue Butterfly-valkuil, maar nu systematisch voor een hele catalogus i.p.v. een uitzondering).

**Nieuwe, fundamenteel andere oplossing — "subject blob mask" i.p.v. floodfill-van-buitenaf**: in plaats van de achtergrond van buiten naar binnen wit-wegvloeien (wat altijd een afweging dwingt tussen "genoeg fuzz om vast te komen" vs. "niet te veel fuzz om het onderwerp aan te vreten"), wordt nu **het onderwerp zelf gemarkeerd**, niet de achtergrond: eerst wordt (net als bij `auto_bbox_crop.py`) de grootste samenhangende niet-(bijna-)witte connected component gevonden (threshold ca. 238 i.p.v. een fuzz-percentage), en DIE pixelverzameling wordt direct de alfa-mask (1 = ondoorzichtig, verder transparant) — een lichte dilatie (1px) en blur (0,4px) maken de rand zacht. Dit verwerkt bloemblaadjes met zachte interne schaduwtinten gewoon correct, ongeacht hoe dicht die tinten bij wit liggen, zolang ze via 8-richtingsverbondenheid aan de rest van de bloem vastzitten (wat via de gele/gekleurde kern praktisch altijd het geval is). **Belangrijke valkuil hierbij**: het dunne kaderlijntje wordt zelf óók als "niet-wit genoeg" gezien en kan aan de bloem vastgeknoopt raken tot één groot samenhangend gebied — dit moet je apart wegsnijden door na de maskering een vaste marge (empirisch bepaald: minstens net zo breed als de gebruikte crop-padding, bv. 12px bij padding 8px) rondom de hele afbeelding alsnog op transparant te zetten, ongeacht wat de mask daar zegt. Script: `/tmp/subject_mask_alpha.py` (BFS-connected-component + grens-marge-wegsnijden), aangeroepen via `/tmp/flower_pipeline.sh cell.png out.png [pad] [thresh] [grensmarge]`. **Deze methode is nu de aanbevolen aanpak specifiek voor onderwerpen die zelf grotendeels wit/crème/lichtgetint zijn tegen een witte achtergrond** (andere witte bloemen zoals Calla Lelie, Vlinderorchidee hadden er ook baat bij) — voor onderwerpen met voldoende kleurcontrast met de achtergrond blijft de bestaande corner-floodfill-aanpak (`make_transparent3.sh` + `reprocess_full.sh`) prima werken en eenvoudiger.

Branch: `claude/crops-flowers-artwork-icons`. Beide catalogi (`src/data/crops.ts`, `src/data/flowers.ts`) kregen hetzelfde `image?`-veld-patroon als eerdere catalogi; `hobby-list-screen.tsx` had al generieke `item.image`-rendering (hergebruikt uit de Vissen/Insecten/Vogels-wijzigingen, geen aanpassing nodig). Alle 28 items geverifieerd met de 3 automatische checks + volledige visuele montage (licht én donker) + live app via Playwright (beide subtabs, gescrolld).

## 2026-12-17 — "Bloemen breeden"-tabblad (Premium) + nieuwe community-kweekgids-afbeelding

**Afbeelding vervangen**: `assets/images/tips/bloemen-kweekgids.jpg` (gebruikt door de Tips & Tricks-pagina) was een 3-panelen-composiet (Cultivation Principles / Crossbreeding Genetics / Specimen Identification) met wat glitchy AI-gegenereerde tekst in de eerste twee panelen. De gebruiker leverde een nieuwe, schonere 2-panelen-versie van alleen de eerste twee panelen aan ("de huidige verwijderen") maar wilde het derde paneel (Specimen Identification — toont echte in-game Daisy-fenotypes) behouden ("de onderste geeft nog bloem van in-game aan"). Opgelost door het bestaande derde paneel uit de oude afbeelding te knippen (`convert oud.jpg -crop 1024x364+0+660`) en onder de nieuwe 2-panelen-afbeelding te plakken (`convert nieuw.png oud_paneel3.png -append`) — resultaat: 1024×1002, naadloze overgang, zelfde bestandsnaam/pad dus geen losse code-wijziging nodig voor de Tips-pagina zelf.

**Nieuw "Bloemen breeden"-tabblad in Tuinieren → Bloemen** (`src/app/tuinieren.tsx`): gebruiker vroeg om naast Gewassen/Bloemen een derde subtab die bij het klikken de hierboven genoemde afbeelding toont, achter Premium. Dit kon niet met de bestaande `HobbySubTab`-opties (`items` of `eventGroups`), dus `src/components/heartopia/hobby-list-screen.tsx` (het gedeelde scherm-component voor Vissen/Insecten/Vogels/Gewassen/Bloemen/Beeldhouwen/etc.) uitgebreid met een derde subtab-vorm: `imageContent?: { image, aspectRatio, premiumLocked? }`. Bij een actieve `imageContent`-subtab worden alle zoek-/filter-chips en het niveau-invoerveld verborgen (zelfde patroon als de bestaande `eventGroups`-tak), en wordt i.p.v. de FlatList een `ZoomableImage` (pinch/pan/zoom-modal, al bestaand component) getoond — of, als `premiumLocked` gezet is en de gebruiker geen Premium heeft, een vergrendeld kaartje met `PremiumCrownIcon` dat doorlinkt naar `/dashboard` (zelfde interactiepatroon als het premium-slot bij Paddenstoelen-locaties in `wilde-ingredienten.tsx`).

**Les voor volgende keer**: deze `imageContent`-uitbreiding zit nu in het gedeelde `hobby-list-screen.tsx`, dus is herbruikbaar voor elke andere catalogus die ooit een losse community-afbeelding/gids achter een subtab wil tonen (bv. Pompoen beeldhouwen heeft al een vergelijkbare gids via `tips.ts` — zou op dezelfde manier naar een eigen subtab verplaatst kunnen worden, mocht dat gevraagd worden).

**Test**: lokale premium-override getest via `localStorage.setItem('heartopia:premium:test', 'true')` vóór het laden van de pagina (werkt op web dankzij de `__DEV__`-testschakelaar in `use-premium.tsx`) — bevestigd dat zowel de vergrendelde als de ontgrendelde staat correct renderen, inclusief de zoom-modal.

## 2026-12-17 — Wilde Ingrediënten-artwork: Fruit (4/4), Paddenstoelen (18/18) en Materialen (8/8) compleet

Zelfde pipeline als Vissen/Insecten/Vogels (zie secties hieronder), nu toegepast op de `wilde-ingredienten.tsx`-catalogus (3 sub-tabs: Fruit, Paddenstoelen, Materialen). Vanaf het begin de nieuwe bbox-auto-crop-methode (`auto_bbox_crop.py`) gebruikt, dus geen afsnij-problemen opgetreden.

- **Fruit** (`src/data/wild-fruit.ts`, `assets/images/wild-fruit/`): 1 grid, 2×2, 4/4 items.
- **Paddenstoelen** (`src/data/wild-mushrooms.ts`, `assets/images/wild-mushrooms/`): 2 grids van 3×3, 18/18 items — de "bizarre" kleurvarianten (groen/roze/blauw/oranje/paars/zwart/rood) kwamen in de Gemini-prompt zónder het woord "bizar" in het label (bv. "Button Mushroom (Green)" i.p.v. "Bizarre Button Mushroom (Green)") omdat Gemini anders in de war raakte — de kleur in het label is voldoende om 1-op-1 te matchen met de juiste `nameEn`-sleutel in de data (let op de inconsistente spelling "Bizzare" vs "Bizarre" die al in de brondata zat, zie bestaande entries).
- **Materialen** (`src/data/wild-materials.ts`, `assets/images/wild-materials/`): 1 grid, 4×2, 8/8 items. **Nieuwe valkuil hier ontdekt**: Tak (Branch) — een dunne diagonale twijg tegen een witte achtergrond — liep bij de standaard fuzz=10 volledig vast (ondoorzichtigheidsfractie 0.80!, hele achtergrond bleef wit) omdat de twijg de achtergrond in stukken knipt die niet allemaal verbonden zijn met de 8 floodfill-vertrekpunten (hoeken + randmiddens) van `make_transparent3.sh`. Pas bij fuzz=15 loste dit volledig op zonder de twijg zelf aan te tasten. **Les**: een dunne diagonale/vertakte vorm op een effen achtergrond is een extra-waarschijnlijke kandidaat voor vastgelopen floodfill, naast de al bekende "legs/antennae"-gevallen — altijd de ondoorzichtigheids-check runnen, ook als de rand-clip-check en isolated-lines-check beide schoon zijn.
- Ook herbevestigd: een hoge ondoorzichtigheidsfractie (>0.55) is een **heuristiek**, geen harde eis — bij een object dat van nature weinig negatieve ruimte heeft binnen zijn bounding box (bv. een compacte boomstam-doorsnede, of een volle oesterzwam-bos-vorm) kan 0.55-0.58 volkomen legitiem zijn. Altijd eerst visueel verifiëren tegen een donkere achtergrond vóórdat je de fuzz ophoogt — fuzz verhogen zonder dat de achtergrond écht vastzit, vreet onnodig in de rand van het onderwerp.
- Branch: `claude/wild-ingredients-artwork-icons`.
- Alle 3 sub-tabs geverifieerd in de echte draaiende app via Playwright (niet alleen ImageMagick-composiet), inclusief scroll door de volledige paddenstoelen-lijst.
- `ForagedItem`/`image?`-veld was tot nu toe alleen in `wild-fruit.ts` gedefinieerd geweest; nu ook toegevoegd aan `wild-mushrooms.ts` en `wild-materials.ts` (elk bestand heeft zijn eigen losse `ForagedItem`-interface, niet gedeeld) zodat `wilde-ingredienten.tsx` voor alle 3 tabs dezelfde `item.image ? <Image/> : <Text>{emoji}</Text>`-fallback kan gebruiken (patroon overgenomen uit `hobby-list-screen.tsx`).

## 2026-12-17 — Belangrijkste les: crop per-cel automatisch bepalen, nooit een gedeelde meting hergebruiken

**Wat er misging (twee rondes achter elkaar)**: bij het wegwerken van de kaderlijn-restjes (zie sectie hieronder, punt 8) werd voor elke grid-rij **één** keer de linker/rechter crop-breedte gemeten (op één representatieve cel) en daarna op alle cellen in die rij toegepast. Die aanname bleek fout: niet elke illustratie in dezelfde rij heeft precies dezelfde breedte/positie binnen z'n cel. Gevolg: ~38 van de 76 insecten en ~59 van de 77 vogels hadden een vleugelpunt, pootje of sprietje afgesneden aan de rand — pas opgemerkt doordat de gebruiker het zelf zag bij Postbodevlinder, Sulkowsky's Morphovlinder en Hommel (PR #420, #421 lossen dit op).

**De nieuwe, betrouwbare methode — gebruik dit vanaf nu altijd, ook voor Vissen 2.0 of nieuwe catalogi**:
1. Ga uit van de **ongecropte volledige grid-cel** (de hele 342×342 of vergelijkbare cel, inclusief kader en tekstlabel), niet van een al bijgesneden versie.
2. Detecteer **automatisch de grootste samenhangende niet-witte vorm** (connected component / flood-based blob-detectie) in die cel — dat is de illustratie zelf, los van het dunne kader en los van de tekst (die meestal niet verbonden zijn met de illustratie). Script: `/tmp/auto_bbox_crop.py` (BFS-gebaseerde connected-component op een `convert ... txt:-`-dump, met `is_bg` als eenvoudige "pixel is (bijna) wit"-test).
3. Neem de **bounding box van alleen die grootste blob**, en snijd bij met een ruime marge (±20px werkte goed) rondom die box — dit kán nooit een vin/poot afsnijden, want de box komt uit de illustratie van déze cel zelf, niet uit een buurcel of gedeelde meting.
4. Als de marge toevallig tot in het tekstlabel reikt (gebeurt als de illustratie zelf al dicht bij de onderkant van de cel staat, bv. een insect op een tak die ver doorloopt): marge verkleinen naar ~8px voor dat specifieke beestje, niet de aanpak loslaten.
5. Daarna gewoon de bestaande transparantie-pipeline (punt 3 hieronder) + de hulpscripts tegen geïsoleerde randlijntjes (zie punt 8) toepassen zoals normaal.
6. **Verifieer altijd met drie geautomatiseerde checks vóór het committen**, op de hele catalogus:
   - **Rand-afsnijding**: scan alle 4 randen van elke PNG op een aaneengesloten stuk ondoorzichtige pixels (bv. ≥4 op een rij) — dat duidt op een echt afgesneden lichaamsdeel, niet op het bekende "dun lijntje"-probleem. Zie `/tmp/detect_edge_clip.py`.
   - **Geïsoleerde lijntjes**: zie punt 8 hieronder (`clear_isolated_lines*.py`).
   - **Vastgelopen floodfill**: bereken de ondoorzichtige-pixel-fractie van de hele afbeelding (`convert x.png -alpha extract -format "%[fx:mean]" info:`) — bij een normaal volledig-verwerkt dier ligt dit rond de 0.15–0.45; een waarde boven ~0.55 betekent vrijwel altijd dat de achtergrond grotendeels wit/ondoorzichtig is blijven staan (floodfill niet doorgekomen), ook al meldt de rand-check niets. Los op door de fuzz-waarde per afbeelding te verhogen (15/18/20%) — dit kwam op zowel insecten als vogels tientallen keren voor, dus reken er altijd mee.
7. **De enige echte autoriteit voor "is dit goed?" is de draaiende app zelf** (`npx expo start --web` + Playwright-screenshot op het echte 34×34-formaat in de ronde badge), niet een ImageMagick `-background X -flatten`-compositie op volle resolutie. Een randartefact dat op volle resolutie nauwelijks zichtbaar is, kan bij het verkleinen naar het kleine icoon ineens duidelijk zichtbaar worden (en omgekeerd: een ImageMagick-compositie kan soms een vals-positief randje tonen dat in de echte app niet bestaat — altijd in de app zelf eindcontroleren, niet alleen op basis van een los samengesteld composiet-plaatje concluderen).

## 2026-12-16 — Vissen-artwork: crop/transparantie-pipeline voor eigen illustraties i.p.v. emoji

**Uitgangspunt**: gebruiker wil de 🐟-emoji's in Vissen (en straks Insecten, Vogels, etc.) vervangen door echte illustraties. Ze genereert deze zelf via Gemini, puur uit een lijst Engelse naam-prompts (tekst-only, geen bestaande afbeelding als input) — dus auteursrechtelijk veilig, zelfde principe als bij het premium-kroon-icoon eerder in de sessie. Gemini levert een grid-screenshot (bv. 3×3, 1024×1024) met per vakje: een dunne grijze kaderlijn om de illustratie, en de naam als tekst eronder.

**Verwerkingsproces (herhaalbaar, ook voor insecten/vogels)**:
1. **Grid-coördinaten meten** — nooit uit het oog schatten. Sample met ImageMagick een dunne lijn (`convert bron.jpg -crop 1x1024+X+0 +repage` of `1024x1+0+Y`) op een y/x waar geen illustratie-inhoud zit (bv. net boven/onder het vakje), dump als `txt:-`, en detecteer met een klein Python-scriptje de overgangen wit→niet-wit om de exacte pixel-posities van de kaderlijnen te vinden. Hieruit volgt kolom-/rij-pitch en de exacte box-coördinaten (links/boven/breedte/hoogte) per vakje.
2. **Bijsnijden**: `convert bron.jpg -crop WxH+X+Y +repage` per vakje, met de gemeten box-coördinaten plus wat ruimte — laat liever iets té veel witruimte staan (randlijn incluis) dan te weinig, want de floodfill-stap hieronder ruimt zowel de kaderlijn als de rest van de witte achtergrond toch op, en te krap bijsnijden kan juist een vin/kop afknippen.
3. **Achtergrond transparant maken (floodfill vanaf de 4 hoeken, NIET simpelweg alle witte pixels vervangen)**: zie de valkuil-sectie onderaan voor de volledige uitleg waarom — kort samengevat:
   ```bash
   convert in.png -alpha set -bordercolor white -border 2 bordered.png
   W=$(identify -format "%w" bordered.png); H=$(identify -format "%h" bordered.png)
   convert bordered.png -fuzz 20% \
     -fill none -draw "color 0,0 floodfill" \
     -fill none -draw "color $((W-1)),0 floodfill" \
     -fill none -draw "color 0,$((H-1)) floodfill" \
     -fill none -draw "color $((W-1)),$((H-1)) floodfill" \
     -shave 2x2 +repage out.png
   ```
   **Geen `-trim` aan het eind** — zie de valkuil-sectie hieronder voor waarom dat soms een compleet wit/niet-transparant resultaat oplevert. Werkt verrassend goed, ook bij lastige vormen (kwal met doorschijnend lijf, vuurvis met fijne stekels, koi met grote witte vlakken, vlindervleugels) zónder legitiem wit op het dier zelf te verliezen. Voor insecten bleek 20% fuzz te veel (vrat door dunne, bijna-witte vleugelranden heen) — gebruik daar 10%.
4. **Weergave in de app**: binnen de bestaande ronde `emojiBadge` (44×44, achtergrondkleur = `c.iconBg`) een `<Image resizeMode="contain" style={{width:34,height:34}} />` i.p.v. de emoji-`<Text>`, zodra `item.image` gezet is. Met transparante PNG + `contain` (nooit `cover` — dat snijdt koppen/staarten af bij een niet-vierkante bron) toont de illustratie volledig, met de bestaande cirkelkleur er "doorheen" zichtbaar in plaats van een wit blokje — werkt automatisch correct in zowel licht als donker thema.
5. Deze `image`-prop zit generiek op `HobbyItem`/`HobbyListScreen` (`src/components/heartopia/hobby-list-screen.tsx`), dus herbruikbaar voor élk hobby-scherm (Insecten, Vogels, Tuinieren, ...), niet alleen Vissen.
6. **Databestand**: per catalogus een `<Naam>_IMAGES: Record<string, ImageSourcePropType>`-lookup op de Engelse naam (bv. `FISH_IMAGES` in `src/data/fish.ts`), gevuld met `require('@/assets/images/<catalogus>/<slug>.png')`, en in de `use<X>()`-hook toegevoegd als `image: <NAAM>_IMAGES[r.nameEn]`. Bestandsnamen: lowercase, spaties/leestekens → `-` (bv. "Blue-and-Yellow Wrasse" → `blue-and-yellow-wrasse.png`).
7. **Altijd eerst preview tonen vóór mergen** (expliciete wens van de gebruiker): plaats de plaatjes tijdelijk in `assets/images/<catalogus>-preview-tmp/`, patch de databron + het scherm tijdelijk, run `npx expo start --web` + Playwright-screenshots (ook met `colorScheme: 'dark'` emuleren voor donkere modus!), toon de screenshots, en draai bij elke correctieronde de tijdelijke wijzigingen terug met `git checkout -- <bestanden> && rm -rf assets/images/<tmp-map>` — pas na expliciete goedkeuring ("dit is perfect!") de wijziging permanent doorvoeren (vaste map, geen "tmp" in naam, echte commit).
8. **Workflow-afspraak voor deze uitrol**: gebruiker stuurt alle 97 vissen (in meerdere grid-batches) vóórdat er gemerged wordt — dus steeds nieuwe vissen toevoegen aan dezelfde branch/PR (niet per batch een losse PR), pas helemaal aan het einde ready-for-review + mergen. **Status: Vissen is compleet (97/97), PR #415 gemerged. Insecten is ook compleet (76/76), branch `claude/insect-artwork-icons` gemerged. Vogels is ook compleet (77/77), branch `claude/bird-artwork-icons`.** Zelfde aanpak nu te herhalen voor eventueel Tuinieren/Wilde Dieren/Wilde Ingrediënten later zodra de gebruiker daarvoor grid-afbeeldingen aanlevert — telkens een nieuwe branch, zelfde pipeline (inclusief de floodfill-valkuilen hieronder).
   - **Niet-uniforme grids met tekstlabel onder elke illustratie** (zoals sommige insect-batches): ga nooit uit van één vaste crop-box voor het hele grid, ook al oogt het grid zelf uniform (3×3, gelijke celgrootte). Het kaderrondje/de illustratie kan **per rij** op een andere verticale positie binnen de cel staan (horizontale positie bleek wel steeds constant). Meet daarom per cel opnieuw via een pixel-sampling-scan door het midden (zoek de dunne kaderlijn: een korte, scherpe dip terug naar wit, niet de geleidelijke lichte "schaduw-bleed" die van de cel erboven kan lekken — onderscheid: een echte kaderlijn is 1-2px en springt direct terug naar zuiver wit; bleed-ruis is een trage, meerdere pixels brede geleidelijke overgang).
   - **Geïsoleerde witte achtergrond-"zakjes" tussen poten (niet verbonden met de 4 hoeken)** lossen soms wél op door ook vanaf de 4 rand-middens te floodfillen (niet alleen de 4 hoeken) — zie `make_transparent3.sh`-variant hieronder. Werkte bij Atlas Beetle en Red Milkweed Locust, maar niet bij Orchid Mantis (zelfs niet bij hogere fuzz tot 18%) — als het zakje volledig omsloten blijft door kleur die zelf al dicht bij wit ligt (bleke roze mantis-poten), accepteer het dan als bekende, kleine cosmetische beperking in plaats van verder fuzz op te schroeven (risico op het aanvreten van het dier zelf). **Kwam bij Vogels heel vaak voor** (bijna elke vogel zit op een tak, met een klein wit driehoekje tussen de twee pootjes en de tak) — geaccepteerd als terugkerend, niet-oplosbaar cosmetisch detail, geen tijd meer aan besteden per vogel.
   - **Geneste kaders (dubbele rand) bij sommige grid-layouts** (ontdekt bij de laatste vogel-batch, een 3+2-layout i.p.v. een nette 3×3): zo'n kaartje kan een **buitenste rand om de hele kaart** (illustratie + witruimte + tekstlabel samen) hebben, los van een **binnenste rand strak om alleen de illustratie**. Een frame-detectiescript dat van boven/onder naar binnen scant en bij de eerste duidelijke dip stopt, vindt dan al snel de **buitenste** rand (voorbij het tekstlabel) in plaats van de gezochte binnenste — het label wordt dan per ongeluk mee bijgesneden. Altijd visueel controleren (niet alleen op pixel-dips vertrouwen) of een "BOTTOM"-meting echt vlak boven de illustratie zit en niet voorbij een tekstlabel; bij twijfel een kolom dumpen tot ver voorbij de gevonden rand en kijken of daarachter nog een label + nóg een randlijn opduikt.

**Belangrijke valkuilen (al een keer fout gegaan, dus niet herhalen)**:
- Direct op de gemeten kaderlijn-coördinaten knippen (zonder een paar px inset) laat de grijze rand zelf nog staan.
- `resizeMode="cover"` in een vierkante badge met een rechthoekige (niet-vierkante) bronfoto snijdt de kop/staart af zodra de vis dicht tegen de rand van het originele vakje getekend is — altijd `contain` gebruiken, eventueel de afbeelding iets kleiner dan de badge zelf.
- Zonder transparantie oogt elke afbeelding als een wit blokje/rondje in de badge — vooral storend in donkere modus tegen de donkere kaart-achtergrond.
- **Kritieke fout, pas ontdekt bij de Clownfish/Nemo-batch (door de gebruiker zelf gezien, niet door mij)**: `convert in.png -fuzz 10% -transparent white -trim` vervangt élke pixel die dicht bij wit zit, **overal in de afbeelding** — dus ook wit dat gewoon bij het dier zelf hoort (Nemo's witte strepen, een vis z'n witte buik, vinranden, de doorschijnende kwal). Dat viel in eerdere batches niet meteen op omdat de dunne zwarte contourlijn de vorm toch nog leesbaar hield, maar ingezoomd was het wit écht weg (transparant, geen "wit" meer). Dit trof vermoedelijk een flink deel van de eerste 37 verwerkte vissen (vooral opvallend bij Angelfish, Lionfish, White-Faced Surgeonfish, Mahi Mahi, Moon Jelly — allemaal met duidelijk wit/lichte vlakken).
  - **Juiste methode**: achtergrond **vanaf de 4 hoeken naar binnen toe** (floodfill) transparant maken i.p.v. elke witte pixel los te vervangen — dan blijft wit dat door een donkerdere contour "ingesloten" is (niet verbonden met de buitenrand) altijd intact, ongeacht de fuzz-waarde:
    ```bash
    convert in.png -alpha set -bordercolor white -border 2 bordered.png
    W=$(identify -format "%w" bordered.png); H=$(identify -format "%h" bordered.png)
    convert bordered.png -fuzz 20% \
      -fill none -draw "color 0,0 floodfill" \
      -fill none -draw "color $((W-1)),0 floodfill" \
      -fill none -draw "color 0,$((H-1)) floodfill" \
      -fill none -draw "color $((W-1)),$((H-1)) floodfill" \
      -shave 2x2 -trim +repage out.png
    ```
    (de 2px witte rand + shave is nodig zodat de floodfill altijd een "schoon" startpunt heeft in elke hoek, anders mislukt de floodfill soms stil als de hoekpixel zelf toevallig niet-wit is door anti-aliasing.) Dit is nu de **standaardmethode**, niet meer het simpele `-transparent white`.
  - Als een vin/kop zo dicht tegen de rand van het brongrid staat dat er nauwelijks marge overblijft (bv. Clownfish's rugvin), kan een geïsoleerd wit "zakje" tussen twee vinpunten in de hoek-floodfill niet bereikt worden — oplossing: iets ruimer bijsnijden (meer witruimte boven/onder laten staan) zodat de achtergrond overal verbonden blijft met de hoeken.
  - Alle al gecommitte vissen tot nu toe zijn met terugwerkende kracht opnieuw verwerkt met deze methode (zelfde bijgesneden bronbestanden, alleen de transparantie-stap overgedaan).
- **Tweede kritieke fout, ontdekt bij Insecten (Common Blue Butterfly + Mini Moon Moth)**: de `-trim` aan het eind van de floodfill-pipeline gaat soms **volledig mis** bij een erg vaalbleke/egale illustratie — het resultaat is dan een PNG die er in de app uitziet als een **compleet wit vierkant/rechthoek** (alle transparantie lijkt weg, alsof er niks gebeurd is). Oorzaak: ImageMagick's `-trim` bepaalt de bijsnijd-box op basis van gelijkende **kleur** tegen een rand, niet op basis van het alpha-kanaal — bij een illustratie die zelf bijna wit is, raakt die kleurvergelijking in de war en knipt (of reset) het de transparantie volledig weg i.p.v. alleen de overbodige marge. **Fix: laat `-trim` gewoon weg** uit de pipeline (alleen `-shave 2x2 +repage` aan het eind, geen trim) — een beetje extra transparante marge rond het dier is volkomen onschadelijk met `resizeMode="contain"`. Controleer *elke* afbeelding altijd visueel (compositie tegen een donkere achtergrond) vóór het committen — dit is de enige manier waarop deze fout zichtbaar wordt, een snelle blik op de ingesloten (bijgesneden, nog niet transparante) brontekening laat het probleem niet zien.
- **Derde valkuil**: sommige illustraties hebben een merkbaar **donkerder/dikker kadertje** dan anderen (bv. Mini Moon Moth) — dat overleeft de floodfill zelfs bij hogere fuzz-waarden (15-18%) omdat de kleur te ver van wit afligt om nog "verbonden" te worden gezien met de buitenste achtergrond. Oplossing: niet de fuzz verder opschroeven (risico op het wegvreten van vale kleuren in het dier zelf), maar het grid-vakje gewoon **ruimer herkalibreren** (visueel, met een brede test-crop) zodat de kaderlijn zelf buiten de crop valt.
- **Vierde valkuil**: soms blijft bij de standaard fuzz (10% voor insecten) een flink stuk van de witte achtergrond gewoon **ondoorzichtig wit** staan (geen kadertje-probleem — de pixels zijn overal gemeten gewoon wit, 253-255, zonder zichtbare gradient of vlek), terwijl `identify -format "%[opaque]"` toch `false` teruggeeft (want een paar pixels bij de hoeken zíjn wel transparant geworden). Dit overkwam "Four-Spotted Ladybug", "Large Banded Grasshopper" en "Horned Beetle" — pas zichtbaar in de visuele montage-check (donkere achtergrond), niet in de opaciteits-scan. Oorzaak onduidelijk (ImageMagick 6.9's floodfill lijkt bij sommige JPEGs vast te lopen ver vóór de fuzz-grens bereikt is, ook al is elke losse pixel wel binnen fuzz-afstand van wit), maar de fix is simpel: fuzz per bestand opschroeven tot de floodfill wél doorzet (bij deze drie werkte 15%, getest via een fuzz-sweep die het gemiddelde alpha-kanaal meet: `convert in.png -alpha set -fuzz X% -fill none -draw "color 0,0 floodfill" -alpha extract -format "%[fx:mean]" info:` — een lage waarde (~0.2, overeenkomend met het aandeel van het dier zelf) betekent dat de achtergrond goed is weggevallen, een hoge waarde (~0.8+) betekent dat de floodfill is vastgelopen). Veilig om te doen bij solide dieren zonder doorschijnende randen (kevers, sprinkhanen) — **altijd elk plaatje visueel controleren tegen een donkere achtergrond**, de opaciteits-scan alleen is niet genoeg om dit te vangen.

## 2026-11-15 (vervolg) — Productiecrash door nieuwe native dependency via OTA, direct gehotfixt

**Wat er misging**: de bubbelkaart-deelfunctie uit PR #310 (zie sectie hieronder) voegde `react-native-view-shot` + `expo-sharing` toe — nieuwe *native* dependencies die nog niet in een echte `eas build` zaten. Deze is per ongeluk via `eas update` (OTA) live gezet. `app.json`'s `runtimeVersion.policy` staat op `"appVersion"` (niet `"fingerprint"`), dus Expo Updates checkt alleen het versienummer (1.0.1) en niet of de native modules daadwerkelijk aanwezig zijn in de geïnstalleerde build. Gevolg: elk toestel op versie 1.0.1 kreeg de OTA-update binnen, en crashte zodra het JS de ontbrekende native modules aanriep ("Heartopedia stopt steeds") — gemeld door een vriendin van de gebruiker, later ook bij de gebruiker zelf (bij het openen van de bubbelkaart).

**Hotfix**: `git revert` van PR #310 (commit `788f63b` → revert-commit `14b9539`, PR #314) — deelfunctie + beide dependencies volledig teruggedraaid uit `main`/`package.json`/`package-lock.json`/`app.json`, meteen daarna via `eas update` gepubliceerd. De feature-code blijft bewaard in de git-historie en kan na de eerstvolgende écht nieuwe `eas build` opnieuw toegevoegd worden (dan zitten de native modules wél in de build).

**Les/afspraak voor volgende sessies**:
- **Nooit** een `eas update` draaien over code die een nieuwe native dependency toevoegt/gebruikt, tenzij er al een passende `eas build` voor is uitgerold — ook al is de bedoeling "vast klaarzetten voor de volgende build". Zet zulke code liever op een aparte branch (niet mergen naar `main`) totdat de build er is, of voeg 'm pas toe ná de build.
- Na een `eas update` wordt de nieuwe bundel pas **bij de eerstvolgende volledige herstart** (niet zomaar heropenen) van de app toegepast — bij het testen/verifiëren van een hotfix de app dus 2x helemaal afsluiten+heropenen voor je concludeert dat 'ie niet werkt.
- Zou overwogen kunnen worden: `runtimeVersion.policy` omzetten naar `"fingerprint"` i.p.v. `"appVersion"` — dan blokkeert Expo Updates zelf OTA-updates die niet matchen met de native build, in plaats van dat dit soort crashes pas achteraf opvalt. Nog niet doorgevoerd, bewust niet zonder overleg (verandert build-gedrag).

## 2026-11-12/15 — Weekly-tab als dailies, bubbels 14-21 nov, My Little Pony-event-afbeelding, bubbelkaart deelbaar, Play Store-update-popup, weekvoorspelling 16-22 nov + nieuw weertype sneeuw

**Missies-scherm**: "Weekly"-tabblad nu hetzelfde patroon als "Daily" — uitklapbaar, met daaronder een eigen uitklapbare sectie voor eigen/custom weekly-taken (`src/app/missies.tsx`, PR #306).

**Content-updates in `remote-content.json`**: `rainbowSpots` bijgewerkt (8 nieuwe coördinaten, zelfde regio-namen als voorheen); `bubbleWeek` volledig vervangen voor 14-21 nov (19 locaties, bewust generieke "Locatie N"-namen i.p.v. gokken); `nextEventName` toegevoegd ("My Little Pony: Friendship Journey").

**"Volgend Event"-scherm**: ingrediënten-voorbereidingsafbeelding voor My Little Pony: Friendship Journey geplaatst (premium-only, alleen de afbeelding, geen losse receptnamen) — `src/app/volgend-event.tsx` (PR #308), afbeelding 1x gecorrigeerd na verkeerde eerste versie (PR #309). Mag rond 21 nov eruit als het echte event van start gaat.

**Bubbelkaart deelbaar**: `react-native-view-shot` + `expo-sharing` toegevoegd (nieuwe native dependencies — nog niet in een build, zit klaar voor de volgende `eas build`). Schermopname van de kaart + native deelvenster via een "📤 Delen"-knop onder beide kaarten (`src/app/bubbels.tsx`, PR #310).

**Eenmalige Play Store-update-popup (Android, alle gebruikers, niet alleen Premium)**: crashpercentage liep weer op (3,08%) doordat niet iedereen van de crashende versie 29 naar versie 30 was geüpdatet. Pure JS/AsyncStorage-oplossing (geen nieuwe native dependency nodig), dus direct uitrolbaar via OTA naar iedereen, ook toestellen die nog op de oude build zitten — `src/lib/play-store-update-notice.ts` + `src/components/heartopia/play-store-update-modal.tsx`, ingehaakt in `_layout.tsx` met een gedeelde `anyModalShownRef` zodat 'ie nooit overlapt met de Premium-popups (PR #311).

**Weekvoorspelling 16-22 nov + nieuw weertype**: "sneeuw" bestond nog niet als `WeekForecastKind` (alleen regen/regenboog/warme zon/meteor/hittegolf) — toegevoegd met eigen emoji (❄️) en label in alle 6 talen, omdat de gebruiker meldde dat zondag 22 nov sneeuw i.p.v. regen is. Week: zonnig ma/di/do/vr, meteorenregen woensdag 18-00u, regen+regenboog zaterdag, sneeuw zondag in 3 blokken (`src/lib/remote-content.ts`, `src/data/week-forecast.ts`, `remote-content.json`, PR #312).

**Apple App Store**: iOS 1.0.1 zat 8+ dagen vast op "Waiting for Review" zonder reviewer-activiteit — gebruiker heeft via App Store Connect (Contact Us → App Submission → Expedited App Review Request) een versnelde beoordeling aangevraagd en Apple heeft dat geaccepteerd. Nog niet bevestigd of de status inmiddels is veranderd.

**Staande afspraken (ongewijzigd, ter herinnering)**: weer-events mogen altijd automatisch live per server, zonder te vragen; bubbels komt elke zaterdag; weer-/bubbel-bevestigingen gebeuren in deze chat (niet een andere "routine"-chat); gebruikers eigen server is Global.

## 2026-11-07/12 — Android-productiecrash gevonden+gefixt, build 30 live, debug-code per ongeluk live geweest, Rainbow/meteor per-server vers-check structureel gefixt

**Android-crash (18-26% crashpercentage op versie 29)**: dependency-bump van 3 nov (`3ac5c3d`, bedoeld om een iOS-buildfout met `expo-store-review`/`SceneGeometry` op te lossen) bleek niet compatibel met de laatste Android-native-build (22 aug, versionCode 29) — elke daaropvolgende OTA-update crashte de app meteen bij openen voor Android-gebruikers. **Hotfix**: `package.json`/`package-lock.json` teruggezet naar de staat van vóór de bump (`77230cb`) + `eas update`, als directe verlichting. **Permanente fix**: nieuwe volledige Android-native-build (versionCode 30) gemaakt en geüpload, door Google goedgekeurd op 11 nov. Crashpercentage van versie 29 (cumulatief, incl. de crash-periode) lag op bevestigingsmoment rond 1,86%, zou niet verder moeten stijgen; versie 30 is de echte oplossing voor al wie 'm binnenkrijgt via de Play Store.

**Debug-code per ongeluk een week live geweest**: tijdens het debuggen van bovenstaande crash is tijdelijk een onmisbare `Alert.alert()` met update-diagnose-info toegevoegd aan `UpdateBanner` (`6b6c9d5`, 8 nov), en vlak daarna weer opgeruimd (`2eb24da`, 8 nov, 7 min later). **Maar**: na die opruim-commit is er nooit meer een `eas update` gedraaid — dus de productie-OTA-channel bleef de debug-build (met de popup) serveren, en alle daarna gemergede app-code-fixes (Green Metalwing/Moai-naam, sterrenteller, Overzicht-tabblad) kwamen ook niet live, tot een gebruiker (vriendin van de hoofdgebruiker, iPhone) de popup meldde op 12 nov. **Les/afspraak**: na elke `eas update`-aankondiging ook echt expliciet navragen/controleren of de gebruiker 'm heeft gedraaid, niet aannemen dat "ik geef het commando door" hetzelfde is als "het is live" — en zeker nooit een andere chat/sessie "het staat online" laten claimen zonder dat er een bijbehorende commit/`eas update` te vinden is (gebeurde op 12 nov met een "routine-chat" die onterecht bevestigde dat Rainbow-locaties live stonden).

**Rainbow/meteor per-server vers-check — structurele bug gevonden+gefixt**: `rainbowSpots`/`meteorSpots` tonen zich alleen als `rainbowSpotsUpdatedAt`/`meteorSpotsUpdatedAt` op of na de start van het huidige `weekForecast`-blok ligt (sinds `78b2bf8`, 5 nov — maar dat tijdstempel-veld was sindsdien nooit gezet, dus Rainbow/meteor zijn sinds 5 nov nooit zichtbaar geweest totdat dit op 12 nov werd opgemerkt). Bij het uitzoeken bleek de vers-check (`useActiveKindBlockStart` in `src/lib/event-window.ts`) het *letterlijke* blok-tijdstip uit de JSON terug te geven (bv. "18:00 UTC"), ongeacht welke server geselecteerd is — voor servers met een offset groter dan het venster (Sea +7, Tw/Hk/Mo +8, Asia +9, bij het gangbare 6-uursvenster) sluit hun venster in de praktijk altijd vóórdat dat letterlijke tijdstip bereikt wordt, dus die konden sowieso nooit een geldige bevestiging krijgen. **Gefixt** (`src/lib/event-window.ts`): de functie trekt nu de server-offset af zodat ze het échte (absolute) tijdstip teruggeeft waarop het blok voor dié specifieke server inging — daarmee werkt een simpele "nu"-tijdstempel voortaan correct op alle 5 servers. Vereist `eas update` (pure JS, geen build nodig).

**Nieuwe staande afspraken van de gebruiker (12 nov)**:
- Weer-events (Rainbow/meteorenregen-locaties) mogen **altijd automatisch live gezet worden** op het aangegeven moment per server, zonder los te bevestigen/vragen — gebruiker geeft de coördinaten door (via de kaart-tool, zie `docs/coordinate-picker-tool.html`, ook als Artifact gepubliceerd), ik zet ze direct in `remote-content.json` + een verse `rainbowSpotsUpdatedAt`/`meteorSpotsUpdatedAt`.
- **Bubbels** (`bubbleWeek`) geeft de gebruiker elke **zaterdag** door, bij de start van de nieuwe Heartopia-speelweek.
- Dit soort content-bevestigingen ("zelfde locaties als vorige keer" e.d.) doet de gebruiker voortaan **in deze chat** i.p.v. in een andere ("routine") chat die niet kan verifiëren/committen.
- Gebruikers eigen in-game server is **Global** (niet Sea — dat was een eerdere aanname in deze sessie die onjuist bleek).

**Overig deze periode**: nieuwe gift code `q8a2n7m5r3k9` toegevoegd, iOS-appicoon-fix (per ongeluk naar het Expo-placeholder-icoon wijzend), Engelse App Store-tekst geleverd, "Overzicht"-tabblad met seizoenspunten + sterrenteller per tabblad toegevoegd aan het Huidig Event-scherm, Green Metalwing-weer- en Moai-standbeeld-naamfix, 3 ontbrekende Pompoenroom Soep-varianten toegevoegd.

## 2026-10-17 — Ruwe data genoteerd: "Nearby Gathering" limited vogels (nog niet verwerkt in de app)

Gebruiker heeft 2 screenshots (bron: Xiaohongshu @tomatotomatojuice) gestuurd met event-vogeldata. **Nog NIET in code verwerkt** — alleen hier genoteerd zodat het niet kwijtraakt, in afwachting van de ster-prijzen die de gebruiker nog nastuurt. Vermoedelijk bedoeld voor `src/data/event-birds.ts` (momenteel een lege `EVENT_BIRDS_RAW: EventSightingRaw[] = []`, met fallback-only rol — `events.tsx` gebruikt normaal `remote-content.json`'s `event.birds`, dus deze data moet uiteindelijk naar dat JSON-bestand op `main`, niet naar deze lokale bundle).

**Gekleurde kraaien** (te fotograferen via het vogelevent, Birdwatching hobby level 1 unlock nodig, 5-sterren pas vanaf Birdwatching enthusiast level 6):
| Naam | Tijd/weer | Plek | 1-ster item | 1★ goud | 1★ token |
|---|---|---|---|---|---|
| Apple Raven | full time, alle weer | hot spring mountain — Shi'an Cliff | Apple +1 | 10 | 2 |
| Orange Raven | full time, alle weer | hot spring mountain — hot spring | Orange +1 | 10 | 2 |
| Strawberry Raven | full time, alle weer | hot spring mountain — crater lake | Strawberry Seed +1 | 10 | 2 |
| Pumpkin Raven | full time, alle weer | hot spring mountain — remains | Pumpkin seeds +1 | 10 | 2 |
| Truffle Raven | full time, alle weer | "Raven hiding food" incident, random trigger, 2e fase | Black truffle +1 | 15 | 5 |

Verkoopprijs-multiplier voor hogere sterren (geldt voor alle items hierboven): 2★ = 1★×4, 3★ = 1★×8, 4★ = 1★×16, 5★ = 1★×32.

**Uilen en vleermuizen** (bij de holle boom op Forest Island — uilen overdag, vleermuizen 's nachts):
| Naam | Weer | Tijd | Plek | 1★ goud | 1★ token |
|---|---|---|---|---|---|
| Eastern Scops Owl | alle weer | 6:00–18:00 | Forest Island | 2 | 1 |
| White-faced Screech Owl | alle weer | 6:00–18:00 | Forest Island | 2 | 1 |
| Palau Scops Owl | alle weer | 6:00–18:00 | Forest Island | 2 | 1 |
| Downy Bat | alle weer | 0:00–6:00 en 18:00–24:00 | Forest Island | 2 | 1 |
| Honduran White Bat | alle weer | 0:00–6:00 en 18:00–24:00 | Forest Island | 2 | 1 |
| Sharp-toothed Flying Fox | alle weer | 0:00–6:00 en 18:00–24:00 | Forest Island | 2 | 1 |

**Nog openstaand**: sterprijzen boven 1★ voor de uilen/vleermuizen-tabel (de kraaien-tabel heeft al de multiplier-formule), en bevestiging of dit een apart "Limited"-event is naast de normale vogelcatalogus of een toevoeging daaraan. Verwerken in `remote-content.json` zodra de gebruiker de rest stuurt.

## 2026-10-16 (vervolg) — Ordering Machine: items afvinken als "besteld"

**Nieuwe feature** (`src/app/ordering-machine.tsx`), op verzoek: "Is het ook mogelijk om de afbeeldingen af te kunnen vinken zoals met de badges?" Zelfde patroon als `badges.tsx`: tik op een item-kaart om 'm aan/uit te vinken, state persisteert via AsyncStorage (`heartopia:ordering-machine:besteld`). Afgevinkte items krijgen een gedimde afbeelding + een ✓-overlay; elke catalogus-header toont nu een voortgang zoals "2/68 besteld" (vertaald in alle 6 talen, incl. een nieuwe disclaimer-zin). Geverifieerd met Playwright: toggle werkt visueel en blijft staan na een page-reload. Gepusht direct naar `main` (commit `3a082e0`).

**Bleed-artefact-cleanup (voorgaande sessie) blijft van kracht**: zie de les hieronder over de "opgerolde hoekje"-herkenning — de uiteindelijke regel was: als gap-detectie meerdere transparante segmenten vindt, altijd bijsnijden naar het grootste segment, ook als het op het eerste gezicht op een normale hoek-curl lijkt (de app's eigen `cardImageWrap`-stijl rondt sowieso af, dus bijsnijden heeft geen nadeel).

## 2026-10-15/16 — Ordering Machine Fashion tab compleet + gemerged, diverse bugfixes

**Vaste afspraak (belangrijk voor elke sessie)**: zodra er na een code-wijziging een `eas update`-commando relevant is, stuur dat commando **meteen zelf** door zonder dat de gebruiker erom hoeft te vragen. De gebruiker draait `eas update` altijd zelf lokaal (geen Expo-login in deze cloud-omgeving); wij leveren alleen de exacte commandoregel.

**Ordering Machine — Fashion tab 100% afgerond en gemerged naar `main`** (PR #273, na maanden in draft). 7 catalogi, ~750 items: Grimkin Season, Ode to Golden Ridge, New Animal Neighbours, Under the Galaxy, Youthfull Kingdom, Spring Camping Season (87), Spring Festival (156), Beach Utopia Season (75) — deze laatste 3 zijn deze sessie helemaal vanaf nul opgebouwd (prijzen uit prijslijst-screenshots, daarna afbeeldingen knippen uit item-card screenshots volgens de vaste crop-stijl, zie eerdere sessie-secties). Gebruiker heeft daarna zelf **Clothing en Furniture tabs** als vervolgwerk aangekondigd (deze week), dus die blijven voorlopig leeg/ongebouwd.

**Belangrijke les: prijzenlijst-thumbnails zijn vaak mis**, pas de item-card screenshots zijn leidend. Meerdere malen dit sessie een eerste gok (naam/plaatje) volledig herzien zodra de scherpere screenshot binnenkwam — o.a. hele categorieën bleken iets anders te zijn dan gedacht (bijv. "Ducky Castle" bleek een ballon-knutsel-thema, geen letterlijke eendjes-meubels; een "pickaxe" bleek een speelgoedhamer; een "birdcage" bleek een broodrooster-duplicaat; "Lion Dance Costume Stand" bleek hetzelfde item als een al gecropte lantaarnpaar). Les: bij twijfel een item-naam/plaatje expliciet "voorlopig" behandelen tot een scherpere screenshot het bevestigt, en durven hernoemen zonder schroom.

**Bugs gevonden ná de merge (via gebruikersfeedback in de live app) en gefixt op `main`**:
1. De Ordering Machine-tile stond nergens in de navigatie (`src/app/(tabs)/index.tsx`) — "Add nav tile" was ooit als taak afgevinkt maar nooit echt gedaan. Toegevoegd onder de Premium-sectie.
2. Alle catalogus-secties stonden standaard **open** (`expanded[catalog] ?? true`) — bij 750+ items tegelijk laden liep de app vast. Default omgezet naar `?? false` (dichtgeklapt, gebruiker klapt zelf open).
3. New Animal Neighbours had 6 items met een per ongeluk verkeerd toegewezen dans-pose-afbeelding (panda-toy, black-white-panda-toy, fishing-rod-toy, wood-slat-fence, wood-fence-2, wood-fence-vertical) — originele screenshots niet meer beschikbaar, dus de foute afbeeldingen verwijderd (placeholder) en later, op gebruikersverzoek, deze + 2 overbodige dans-pose-duplicaten (dance-pose-an-monkey/standing) helemaal uit de data verwijderd.
4. Spring Festival: "Lion Dance Costume Stand" was een dubbele data-entry voor hetzelfde item als de al-gecropte "Standing Lanterns (Orange, Pair)" — verwijderd.
5. Spring Camping Season: laatste ontbrekende afbeelding (`camp-table-supplies`, "Folding Table with Supplies") alsnog gecropt uit een item-card screenshot.
6. Grimkin Season (de allereerste, oudste catalogus): 5 van de 68 afbeeldingen hadden een "bleed"-fout (stukje van het naburige item in de crop meegepakt) uit de tijd vóór de huidige CELL_MARGIN-conventie: `pumpkin-mirror-floor`, `pumpkin-stair-floor`, `hay-floor`, `wood-plank-floor-dark`, `bare-tree-tan` — in-place gefixt (geen originele screenshots meer nodig: content-bbox opnieuw gedetecteerd via een transparante-kolom-gap-scan, bijgesneden en opnieuw gecentreerd op een schoon 240×240-canvas). **Val niet voor het paarse "opgerolde hoekje" linksboven/rechtsboven op perkament-stijl kaarten** — dat is een normaal, bedoeld ontwerpelement op élke scroll-kaart in élke catalogus, geen bleed-fout (dat kostte deze sessie bijna een paar onnodige "fixes" die het juist slechter maakten; eerst altijd vergelijken met een bevestigd schone referentie-kaart uit een andere catalogus voor je concludeert dat iets een fout is).

**Werkwijze-herbevestiging**: zodra de gebruiker zegt dat een volledige tab (fashion/clothing/furniture) klaar is, mag die tab zonder verdere vraag naar `main` gemerged worden (PR uit draft, squash-merge). Losse app-bugfixes (nav, crashes, data-duplicaten) gaan ook gewoon direct naar `main`, net als in eerdere sessies.

## 2026-10-14 (vervolg 2) — Recepten-fixes, Midsummer Rhyme-archief, membership-stapeling, volgende Ordering Machine-catalogi genoteerd

**Recepten (`src/data/recipes.ts`)**: Blue European Crayfish Sashimi en Crayfish Sashimi gebruikten allebei het generieke "Schelpdier"-ingrediënt — gecorrigeerd naar resp. "European Crayfish ×3" en "Any Crayfish ×3". Orange Milkshake verwijderd (bestond niet/klopte niet volgens gebruiker). Zongzi-recepten (6x) en Sea Grape & Shiitake Chawanmushi stonden al in de normale lijst van een eerdere sessie.

**`remote-content.json` — "Midsummer Rhyme" toegevoegd aan `pastEvents`** (19 juni – 6 juli 2026) met de 6 zongzi-recepten, zodat ze zichtbaar zijn onder de 🎉 Events-tab bij Koken (dit tabblad draait sinds een eerdere sessie ook op Insecten/Vogels/Koken, niet meer alleen de Vissen-pilot — `docs/remote-content.md` regel ~297 is op dat punt verouderd). **Belangrijke herontdekking**: `remote-content.json` wordt altijd van de `main`-branch gelezen (raw GitHub-link in `src/constants/remote.ts`), ook als er een lopende feature-branch is — dus contentwijzigingen in dit bestand moeten los naar `main` gepusht worden (cherry-pick vanaf de feature-branch) om live te komen, onafhankelijk van of de rest van die branch al gemerged is.

**Nieuwe feature — membership-stapeling** (`src/components/heartopia/membership-card.tsx`): spelers kunnen dezelfde membership-tier meerdere keren achter elkaar kopen (bv. 4x Junior = 28 dagen i.p.v. 7). Een "aantal"-veld per tier (`COUNT_KEY`, AsyncStorage, 1-24) vermenigvuldigt de looptijd én de totaalbeloningen. Een klein rood "+"-badge rechtsonder op het 🌰-icoontje op het homescherm stapelt direct 1 keer bij zonder de modal te openen; in de modal zelf staat een nette stepper ("− ×N +") om het aantal in te stellen/corrigeren. Reset naar 1 bij "Verwijderen".

**Bugfix in dezelfde modal**: de dag/maand/jaar/uur/min-velden werden vooraf ingevuld met de huidige datum, maar selecteerden de tekst niet bij focus — met `maxLength` al bereikt deed typen dus niets totdat je eerst handmatig wiste. Spelers konden hierdoor geen datum in het verleden invoeren (bv. "10 oktober" terwijl het veld al "14" toonde). Gefixt met `selectTextOnFocus` op alle 5 velden; gereproduceerd én geverifieerd met Playwright (`pressSequentially` zonder voorafgaande selectie).

**Werkwijze bevestigd**: beide bovenstaande fixes + de membership-feature zijn **los van de Ordering Machine-draftbranch** (`claude/rewards-gift-code-vylbj0`) naar `main` gecherrypickt en gepusht, met expliciete toestemming van de gebruiker per wijziging — dit soort losstaande app-code-fixes hoeft niet te wachten tot de hele Ordering Machine-branch klaar is. Gebruiker heeft hierna zelf `eas update --channel production` gedraaid en bevestigd dat het voltooid is.

**Ordering Machine — volgende catalogi (nog niet gestart, wacht op screenshots van de gebruiker)**: Spring Camping Season, Beach Utopia, Spring Festival. Zelfde werkwijze als de vorige 5 catalogi: eerst prijs-screenshots → `src/data/ordering-machine.ts`, dan losse item-screenshots → crop volgens de vaste stijl (zie sectie hieronder) → `src/constants/ordering-machine-images.ts` regenereren. Alles blijft in draft PR #273 tot de gebruiker aangeeft dat echt alle catalogi klaar zijn.

## 2026-10-14 (vervolg) — Ordering Machine: New Animal Neighbours + Under the Galaxy catalogi, definitieve afbeelding-uitsnede-stijl

**Twee nieuwe catalogi toegevoegd** aan `src/data/ordering-machine.ts` (nog ongemerged, draft PR #273, wacht op "alles tegelijk mergen"-signaal van de gebruiker): **New Animal Neighbours** (193 items, prijzen + bijna alle afbeeldingen compleet, ~20 meubel-items uit de grote prijslijst missen nog een eigen foto) en **Under the Galaxy** (79 items, volledig compleet — prijzen én afbeeldingen).

**BELANGRIJKE LES — definitieve afbeelding-uitsnede-stijl voor Ordering Machine-items.** De gebruiker wees er expliciet op dat afbeeldingen die tot een kaal silhouet werden "schoongeveegd" (transparante achtergrond, geen eigen kaartje) er minder netjes uitzagen dan simpelweg het kaartje uit de screenshot zelf laten staan. **Vanaf nu voor alle nieuwe catalogi**: het eigen kaartje van het item (het crème afgeronde kaartje bij losse item-screenshots, of het perkament-scroll-kaartje bij de meubel-prijslijst-screenshots) blijft intact — alleen de buitenste paginaondergrond (navy/paars) en het prijsbalkje onderaan worden weggehaald. Geen diagonale hoek-uitsnede meer (die was bedoeld om een "lint"-decoratie te verwijderen die normale kaartjes niet eens hebben — leverde alleen een lelijk schuin afgesneden hoekje + een dun paars randje anti-aliasing op). Herbruikbare pipeline-aanpak (Python + Pillow):
1. Flood-fill vanaf de rand van de cel tegen de bekende buitenste pagina-achtergrondkleur (navy/paars, sample uit de hoekpunten van het hele brongescreenshot).
2. Hard `bottom_cut` (~22-30% van de celhoogte) om het prijsbalkje onderaan weg te snijden, dan opnieuw bbox-trim + flood-fill om restjes op te ruimen.
3. **Elke cel een kleine marge (~5%) naar binnen knippen vóór alle verwerking** — anders lekt bij onnauwkeurige rij/kolom-grenzen een dun randje van het buurkaartje mee door (vooral zichtbaar als de buur toevallig het "geselecteerde item" was, zie hieronder).
4. **Geselecteerde/uitgelichte items** (het item dat toevallig open stond toen de gebruiker de screenshot maakte) hebben een gekleurde selectiering + vergrootglas-icoontje overlay die NIET weggaan met gewone flood-fill (andere kleur dan de paginaondergrond). Fix: een symmetrische voorbeknipping van de ruwe cel (~15-20% marge aan alle 4 kanten, iets minder aan de onderkant) vóórdat er iets anders gebeurt — dit haalt zowel de ring als het icoontje weg. Niet te veel marge nemen (item wordt dan onevenredig klein t.o.v. buren in hetzelfde rijtje) — eerst een paar percentages testen op het specifieke item.
5. Eindresultaat op een vast 240×240 transparant canvas met ~10px padding, net als de bestaande `to_canvas()`-helper in de oudere Grimkin/Golden-Ridge-pipelines.

Deze stijl is met terugwerkende kracht ook toegepast op **alle eerder al bestaande catalogi** (Grimkin Season — al gemerged naar main geweest, Ode to Golden Ridge, en de kleding/accessoire-afbeeldingen van New Animal Neighbours) zodat alles er straks bij de eindmerge consistent uitziet. De meubel-stijl "perkament-scroll intact laten" was toevallig al de juiste aanpak voor de New Animal Neighbours-meubel-batch (90-102) en Under the Galaxy-meubels — die hoefden niet opnieuw.

**Werkwijze die hierbij hoort, voor vervolgsessies**: bij elke nieuwe catalogus die de gebruiker aanlevert (eerst prijs-screenshots, dan losse item-afbeeldingen) — crop met bovenstaande recipe, bouw een contact-sheet (meerdere afbeeldingen op een rij) om zelf te verifiëren vóór commit, en scan expliciet op resterende ring/vergrootglas-restjes en inter-cel-bleed met een klein Python-scriptje (hoge-saturatie-pixels tellen vlak bij de celrand, buiten de normale crème/perkament-kleur) in plaats van alleen visueel te vertrouwen op een paar steekproeven — dat miste bij de eerste poging meerdere losse gevallen.

## 2026-10-11/12 (deel 67) — Night of Divination: event-data correcties, nieuwe tab "Wilde ingrediënten", sterrating-migratie bij naamswijzigingen

**Event-data correcties**: de gebruiker las de werkelijke in-game namen af en liet in losse stappen corrigeren wat er eerder (op basis van social-media-infographics) verkeerd in `remote-content.json` was gezet: Honingzwam/Honey Mushroom (was ten onrechte gekoppeld aan "Gloeiende Paddenstoel"), Ruggengraatloze Inktvis/Spineless Cuttlefish (was Needleless Squid), Farao-Inktvis/Pharaoh Cuttlefish (was Tiger Squid), Golden Cuttlefish (was Golden Squid), Blauwe Zee-engel/Blue Sea Angel (was "Blue **Light** Sea Angel"), Shiitake Mestkever/Shiitake Dung Beetle (was Mushroom Dung Beetle), de 8 hot cocoa-recepten hernoemd naar "Cape Gooseberry [& Fruit] Hot Cocoa" (hoofdingrediënt Lantaarnvrucht/Lantern Fruit → Physalis/Cape Gooseberry), Tom Yum Kung Cuttlefish Noodles (was Squid Noodles), en "Gloomwood Meal" (was "Wonderful Meal in the Forest"). Daarnaast bleken 7 recepten die eerder op basis van een infographic waren toegevoegd niet te bestaan in het event — verwijderd: Candied Fruit, Pumpkin Milk Pudding, Winter Scallion Pancake, Mushroom Cream Pasta, Pumpkin Creamy Mushroom/Tomato Bisque, Pumpkin Creamy Corn Chowder. 17 recepten blijven over. Elke correctie als losse PR, direct gemerged op verzoek.

**Nieuwe tab "Wilde ingrediënten" op het event-scherm** (`events.tsx`): nieuw `RemoteEventIngredient`-type in `remote-content.ts` (naam/locatie/note per taal + losse `price`-veld i.p.v. de 5-sterren gold/tokens-arrays van vissen/insecten, want dit zijn vaste pickup-items zonder kwaliteitsvarianten — de sterrenbeoordeling wordt voor deze tab dan ook overgeslagen). Twee Halloween-items toegevoegd: Honingzwam (16 goud, Vissersdorp Plein) en Holle Boom (Boseiland, geeft decoratieve items, geen vaste prijs).

**Belangrijke structurele fix — sterrating-migratie bij naamswijzigingen**: de gebruiker wees er terecht op dat een naamscorrectie in `remote-content.json` een speler's al-gegeven sterrenbeoordeling liet "verweesd" achter, omdat die in AsyncStorage wordt opgeslagen onder de weergavenaam zelf (`item.name`) i.p.v. een stabiele ID. **Vanaf nu geldt**: bij elke naamswijziging van een event-vis/-vogel/-insect/-recept in `remote-content.json`, ook een `{ tab, from, to }`-entry toevoegen aan de `NAME_ALIASES`-lijst bovenin `events.tsx`. De migratielogica in de tab-laad-`useEffect` verhuist dan automatisch de opgeslagen score van de oude naar de nieuwe naam (per taal waarin de naam veranderde — NL en EN zijn in de praktijk genoeg, want ES/PT/FR/DE vallen terug op EN tenzij een eigen vertaling is gezet). Dit volgt hetzelfde patroon als de bestaande eenmalige `LEGACY_STORAGE_KEY`-migratie verderop in hetzelfde bestand. **Let op voor vervolgsessies**: dit dekt alleen `events.tsx` (het event-tabblad); de vaste catalogusschermen (vissen/vogels/insecten/koken via `hobby-list-screen.tsx`) gebruiken ook naam-als-sleutel maar hebben nog geen alias-mechanisme, omdat die brondata veel stabieler is. Mocht daar ooit een naam veranderen, is hetzelfde patroon te kopiëren.

## 2026-10-10 (deel 66) — Halloween: pompoen-beeldhouwen, badge-omschrijvingen (Premium), mushroom-locaties, Night of Divination live

**Lifetime Premium-bedankpopup** (vervolg op deel 65): `isLifetimePremium` alsnog toegevoegd aan de geëxposeerde `PremiumContextValue` in `use-premium.tsx` (stond al in de provider-waarde maar ontbrak in het type) — getest en bevestigd werkend op het device van de gebruiker.

**Pompoen-beeldhouwen (Halloween-catalogus)**: nieuwe `usePumpkinSculptures()` hook (`src/data/pumpkin-sculptures.ts`, 19 items over 5 niveaus) + derde subtab "Pompoen" op `beeldhouwen.tsx`, plus een Tips & Tricks-gids met aangeleverde infographic (`tips.ts`, categorie `beeldhouwen`).

**Mushroom-locaties (Premium-only carousel)**: nieuwe herbruikbare `ImageCarousel`-component (`src/components/heartopia/image-carousel.tsx`) — horizontaal scrollend met dot-indicator. **Let op**: gebruikt `onScroll` i.p.v. `onMomentumScrollEnd` om de index bij te houden, want dat laatste vuurt niet betrouwbaar bij wheel/trackpad-scrollen op web (gevonden en gefixt tijdens Playwright-testen). Ingebouwd als inklapbare, Premium-gated sectie onder Wilde Ingrediënten > Paddenstoelen, met 3 aangeleverde screenshots.

**Badges — grote update**:
- Alle 71 badge-iconen (`assets/images/badges/*.png`) omgezet van JPG naar transparante PNG (custom flood-fill script tegen baked-in zwarte hoekpixels in de originele screenshots) + container aangepast naar 52×60 met `contentFit="contain"` (was `cover`, croppte de iconen).
- Elke badge heeft nu een "hoe behaal je dit"-omschrijving (`howTo`-veld, NL/EN/ES/PT met FR/DE-fallback naar EN) — **expliciet alleen zichtbaar voor Premium-leden** (niet-Premium ziet "👑 Alleen voor Premium-leden" i.p.v. de tekst), aangeleverd door de gebruiker in twee rondes (eerste grote lijst + een aantal losse aanvullingen later). Great Literary Tycoon en Book Reader (Astralis) hebben nog geen omschrijving ("nog aan te kondigen" volgens de gebruiker).
- 3 nieuwe verborgen badges toegevoegd (Volhardende Veer (Lezers), Spook bij Jou Thuis, Met de Wind Mee) en "Quick Start" hernoemd naar "Snelle Schutter"/"Quick Draw Starter" (bleek dezelfde badge, geen duplicaat).
- Nieuw: Premium-only "📷 Bekijk details"-knopje onder 5 badges (Zeevissen Meester, Insecten Meester, Ballonvaart Avontuur, Ontdekkingsgids/easter eggs, Opruimmeester) dat een losse titel-/easter-egg-afbeelding opent via `ZoomableImage` (`src/constants/badge-detail-images.ts`).
- Geen van de badges bleek achteraf verkeerd gesorteerd tussen standaard/verborgen — expliciet geverifieerd op verzoek van de gebruiker.
- Screenshot van het niet-Premium Badges-scherm gemaakt en naar de gebruiker gestuurd ter bevestiging dat de Premium-gating zichtbaar werkt.

**Event-rotatie: Echo of Ancients → Night of Divination**: op verzoek precies om 06:00 Nederlandse tijd (10 okt) via een geplande trigger uitgevoerd. Echo of Ancients (29 aug – 10 okt) gearchiveerd naar `pastEvents` (verkorte vorm, geen gold/tokens/Es/Pt-velden). Night of Divination (10 okt – 21 nov) live gezet met 🎃-icoon (`EVENT_EMOJI_BY_NAME_EN` in `src/lib/event-groups.ts`); `fish`/`birds`/`insects` nog leeg (geen vangstdata bekend). De 5 pompoenrecepten die eerder onder "Volgend Event" stonden zijn verhuisd naar `event.recipes` (dus nu zichtbaar onder Recepten > Events + homescreen event-tegel) i.p.v. simpelweg leeggemaakt — expliciete correctie van de gebruiker op het oorspronkelijke plan. PR #244 (draft, wacht op bevestiging naam/datums/icoon/recepten voordat gemerged wordt).

**GitHub Actions cron-onbetrouwbaarheid (notify-server-timed.yml)**: opnieuw meerdere gaten van meerdere uren geconstateerd in de eigen `schedule`-cron van de workflow (los van de per-server/weertype-vensterlogica, die bij controle steeds correct bleek). Op expliciet verzoek van de gebruiker ("Ja dat is goed zet dat maar op") een **permanente uurlijkse backup-trigger** ingesteld (self-bound Routine, cron `0 * * * *`) die de workflow handmatig via `workflow_dispatch` aanroept. Dubbele meldingen worden al voorkomen door de bestaande Supabase-dedup in het script, dus veilig om elk uur te doen. **Let op voor vervolgsessies**: de eerste poging gebruikte `create_new_session_on_fire: true`, wat niet werkt omdat verse sessies geen GitHub MCP-toegang erven — de trigger moest verwijderd en opnieuw aangemaakt worden als self-bound (standaard, zonder die flag). Later die dag expliciet opnieuw getest (nieuwe sessie aangemaakt + zelf laten bevestigen) om zeker te weten dat dit nog steeds zo is — bevestigd: een verse sessie heeft écht geen `mcp__github__*`-tools, ook niet binnen dezelfde omgeving (de GitHub-koppeling zit vast aan déze specifieke sessie, niet aan de omgeving). Een losse achtergrondsessie als vangnet-doelwit is dus geen optie. Op verzoek van de gebruiker ("blijft deze chat overzichtelijker") is het gedrag daarom aangepast: bij een geslaagde uurlijkse trigger-run wordt voortaan **niets meer teruggeschreven in de chat** — alleen nog een bericht als de trigger zelf een fout geeft.

## 2026-10-08 (deel 65) — Eenmalige bedank-popup voor bestaande (vaste) Premium-leden

**Aanleiding**: na de omzetting van Premium naar een abonnement (deel 64) vond de gebruiker het netjes om bestaande eenmalige-aankoop-kopers hiervan op de hoogte te stellen, met een bedankje voor hun aankoop en de geruststelling dat hun eigen Premium voor altijd blijft werken zonder actie van hun kant.

**Implementatie**: `getPremiumStatus()`/`addPremiumStatusListener()` in `src/constants/purchases.ts` + `.web.ts` geven nu een `PremiumStatus`-object (`{ active, isLifetime }`) terug i.p.v. een bare boolean — `isLifetime` is `true` zodra `entitlement.expirationDate === null` (dus de oude eenmalige aankoop, niet een abonnement). `src/hooks/use-premium.tsx` exposeert dit als `isLifetimePremium`. Nieuw `src/lib/premium-lifetime-notice.ts` (mirrort `premium-promo.ts`, maar "toon precies 1x ooit" i.p.v. wekelijks) en `src/components/heartopia/premium-lifetime-modal.tsx` (6 talen, zelfde stijl als `premium-promo-modal.tsx`). Wiring in `src/app/_layout.tsx` met dezelfde 2s-opstartvertraging als de bestaande promo-modal, zodat de twee popups elkaar nooit overlappen (een abonnee krijgt nooit deze, een vast lid nooit de wervingspromo). PR #235, gemerged.

**Distributie**: pure JS/UI-wijziging, geen nieuwe native dependency — kan live via `eas update` (de app heeft EAS Update geconfigureerd, `channel production`), geen nieuwe `eas build`/Play Console-upload nodig.

## 2026-10-08 (deel 64) — Premium omgezet naar abonnement (maand + jaar), naast bestaande eenmalige aankoop

**Aanleiding**: gebruiker liep aan tegen de doorlopende onderhoudskosten van de app (servers, API's) t.o.v. een eenmalig Premium-bedrag, en wilde overstappen naar een abonnement — zonder bestaande eenmalige kopers ineens te laten betalen. Gekozen: €2,99/maand + €29,99/jaar ("2 maanden gratis" — 10 maanden voor de prijs van 12, makkelijk uit te leggen framing).

**Technisch bleek dit opvallend eenvoudig**, omdat Premium al via RevenueCat's entitlement-systeem loopt (`PREMIUM_ENTITLEMENT_ID = 'premium'`, zie `docs/revenuecat-setup.md`): de app checkt alleen of die ene entitlement actief is (`isPremiumActive()` in `src/constants/purchases.ts`), niet welk product 'm geactiveerd heeft. Dat betekent dat je gewoon **meerdere producten (eenmalig + 2 abonnementen) aan dezelfde entitlement kunt hangen** — bestaande kopers van de oude eenmalige `premium.lifetime`-aankoop blijven zonder enige migratie voor altijd premium.

**Codewijzigingen** (`src/constants/purchases.ts` + `.web.ts`, `src/hooks/use-premium.tsx`, `src/components/heartopia/premium-locked.tsx`): `purchasePremium()` accepteert nu `plan: 'monthly' | 'annual'` en pakt `offering.monthly`/`offering.annual` (RevenueCat's package-type-gebaseerde lookup) i.p.v. altijd `availablePackages[0]`. Nieuwe `getPremiumPackagePrices()` (vervangt `getPremiumPrice()`) haalt beide live Play Store-prijzen op. Het premium-slotscherm toont nu twee knoppen i.p.v. één, met een "2 maanden gratis"-badge op de jaarlijkse — getest met een tijdelijke `isPurchasesConfigured = true`-override op web (teruggedraaid na screenshot).

**Play Console/RevenueCat-configuratie** (door de gebruiker zelf doorlopen, stap-voor-stap begeleid, nu ook vastgelegd in `docs/revenuecat-setup.md` als migratie-sectie):
- Nieuw **abonnement-product** `heartopedia_premium_sub` (Play Console gebruikt sinds enige tijd een apart producttype "Abonnementen" i.p.v. "In-app-producten" voor terugkerende betalingen) met twee **basisplannen**: `monthly` (€2,99, Google rondde zelf af van de voorgestelde €3) en `annual` (€29,99). Beide op Actief gezet.
- In RevenueCat: beide basisplannen gekoppeld aan de bestaande `premium`-entitlement (naast de oude `premium.lifetime`), en als Monthly/Annual-package toegevoegd aan de bestaande "default"-offering (die al op Current stond).
- **Licentietests**: een mailinglijst "premium test" bleek al te bestaan van een eerdere sessie — gebruikers eigen hoofdaccount (dat al een eenmalige Premium-aankoop had) is daaraan toegevoegd zodat test-aankopen niet echt afgeschreven worden, ook al had dat account al premium (geen conflict: een tweede actief product naast de bestaande lifetime-aankoop onder dezelfde entitlement is normaal).
- **Getest en bevestigd werkend**: na `eas update` toonde het slotscherm beide knoppen met de juiste live prijzen; een test-aankoop van het maandabonnement werd in RevenueCat's event-log bevestigd ("Started a subscription of heartopedia_premium_sub:monthly for EUR 2.99 from offering default") en activeerde premium in de app.

**Les voor volgende keer**: Play Console's "Licentietests" zit op account-niveau (niet binnen een specifieke app) en verplaatst qua navigatie regelmatig — zoeken via het zoekicoon (indien aanwezig) of via Instellingen op het hoofdoverzicht is sneller dan een vast menupad aanhouden.

### Overig (kleine losse punten, zelfde dag)
- **Qiaoguo**-verkoopprijs (was `null`, niet online te vinden) alsnog ingevuld nadat de gebruiker een screenshot van heartodex.com aanleverde: `[830,1245,1660,3320,6640]` (#228).
- **Fried Shrimp Sushi** en **Egg Rice Bowl** — de twee recepten uit de eerder aangeleverde lijst van 37 die online niet te vinden waren — alsnog toegevoegd nadat de gebruiker screenshots van heartodex.com aanleverde (#229).
- **Rainbow/meteor-melding kwam niet door** (venster 8 okt 18:00 servertijd) — cron had sinds het begin van het venster nog niet gedraaid (zelfde onbetrouwbaarheid als in deel 63 gefixt, nu binnen het verbrede 6-uursvenster). Workflow handmatig getriggerd via `workflow_dispatch`, melding alsnog verstuurd naar alle 8 abonnees. Geen nieuwe code-actie nodig — de fix werkt, de cron was simpelweg nog niet gefeed.
- **Patroon bevestigd in `rainbowSpots`/`meteorSpots`/`bubbleWeek`**: gebruiker merkte op dat deze vaak op dezelfde plekken zitten. Geverifieerd met coördinaten-vergelijking over meerdere losse vensters/weken — vastgelegd in `docs/remote-content.md`: Whalefall Canyon-helft van `rainbowSpots` is over 4 momenten steeds **exact identiek** (vaste set), hoofdeiland-boeketplekken wisselen tussen een klein aantal vaste clusters, `meteorSpots` deelt 70-90% overlap tussen losse vensters, `bubbleWeek` toont hetzelfde maar zwakker (~40-60%, grotere pool van 19 plekken). Wijst op een vaste, beperkte pool spawn-locaties in de game zelf, geen bug in onze data.

## 2026-10-07 (deel 63) — Nieuwe gift code, vaste ontwikkelbranch gereset wegens drift, IARC-rating live

**Nieuwe gift code** `r2q7a4m9k3n6` (3x Wensterren, 3x Meermin Vislokmiddel, 10x Mest, vervaldatum 3 dec 2026) toegevoegd aan zowel `CODES_RAW` (`src/data/codes.ts`) als de live `remote-content.json`, zelfde patroon als eerdere codes.

**Workflow-probleem gevonden en opgelost**: de vaste ontwikkelbranch `claude/rewards-gift-code-vylbj0` bleek al een tijd niet meer na elke gemergede PR gereset te zijn vanaf `main` (de afgesproken routine, zie AGENTS.md) — hij liep 34 commits achter terwijl `main` intussen o.a. een notificatiescripts-refactor had gehad (`send-server-timed-notifications.mjs`, `event-window.ts`, `volgend-event.tsx`, `next-event-recipes.ts` daar bewust verwijderd/samengevoegd). Een PR vanaf die branch (#217) zou dat werk hebben teruggedraaid, dus **niet gemerged** — in plaats daarvan is de gift-code-wijziging via een losse kortstondige branch rechtstreeks vanaf verse `main` gemerged (#218, zelfde aanpak als eerder bij de meteorSpots-trigger-taak in deel 57). Daarna is `claude/rewards-gift-code-vylbj0` zelf hard gereset naar `main` (force-with-lease, geverifieerd dat er geen uniek/nog-niet-gemerged werk op stond — alles netto nul tegen `main` behalve verouderde/al-vervangen content). **Les**: bij twijfel of de vaste branch nog synchroon loopt met `main`, eerst `git log origin/main..HEAD` en een `--stat`-diff checken vóórdat een PR vanaf die branch gemerged wordt.

**IARC-rating**: gebruiker ontving een "Live Rating Notice" van IARC (Google Play) voor Heartopedia, naar aanleiding van een vragenlijst ingevuld op 9 sep 2026. Dit is een routinematige bevestiging dat de content rating nu live staat — geen actie nodig, tenzij de uiteindelijke classificatie in de Play Console onverwacht blijkt.

**Volgend Event-infographic gecorrigeerd**: `assets/images/events/night-of-divination-prep.jpg` vervangen door een door de gebruiker gecorrigeerde versie (zelfde afmetingen 928×1152, geen codewijziging nodig) (#221).

**Discord-tabblad toegevoegd**: nieuw scherm `/discord` (community-afbeelding + knop "Join onze Discord" naar `https://discord.gg/Nj9HPEEyTG`), als menu-item in de "Overig"-sectie op het homescherm. Items in `SECTIONS` ondersteunen nu een optioneel `langs`-veld (`src/app/(tabs)/index.tsx`) om een item alleen voor bepaalde talen te tonen — hier gebruikt om de Discord-tegel alleen bij NL/EN te laten zien, voor de andere vier talen (es/pt/fr/de) blijft hij verborgen. Geverifieerd met Playwright dat de tegel bij taal=es volledig verdwijnt (#222).

## 2026-10-03 (deel 62) — Nieuw Premium-tabblad "Volgend Event" (recepten-vooraankondiging)

**Aanleiding**: gebruiker wilde een pagina waar spelers vooruit kunnen kijken naar aankomende Heartopia-events om zich voor te bereiden. Diverse fansites (theheartopia.com, heartopia.life, heartopia.town, heartopia.web.id) bleken bij navraag verouderd/onbetrouwbaar (afgezet tegen de eigen in-game Echo of Ancients-datum van de gebruiker) — geen enkele toont betrouwbaar een "nog niet begonnen"-sectie, dus automatisch scrapen was geen optie.

**Gekozen aanpak**: in plaats van een generieke "aankomende events"-pagina, specifiek een Premium-tabblad **"Volgend Event"** dat laat zien welke **recepten** in het volgende (nog niet gestarte) event komen, zodat spelers de benodigde crops/ingrediënten alvast kunnen verzamelen — geen handmatige checklist, puur een preview van de receptenlijst (net als het bestaande "Huidig Event"-scherm, maar dan voor wat nog moet komen). Gebruiker geeft de info zelf door (uit de officiële Heartopia Discord) zodra ze het weet, zelfde werkwijze als bij codes/events.

**Implementatie**:
- `src/lib/remote-content.ts`: nieuw optioneel veld `nextEventRecipes` (zelfde vorm als `event.recipes`, los van eventnaam/datum).
- `src/data/next-event-recipes.ts`: nieuwe hook, puur remote content (geen gebundelde fallback — per definitie tijdelijke content).
- `src/app/volgend-event.tsx`: nieuw Premium-gated scherm. Leeg → "Niks bekend"-melding i.p.v. verborgen tabblad (expliciete wens gebruiker, niet het hele tabblad verstoppen).
- `src/app/(tabs)/index.tsx`: nieuwe entry onder de "Premium"-sectie.

**Bijvangst-fix**: tijdens het bouwen bleek `mapSighting`/`mapRecipe` in `src/app/events.tsx` (het bestaande "Huidig Event"-scherm) exact dezelfde taalbug te hebben als de catalogus-zoekfunctie-fix van deel 61 — `name`/`ingredients`/`spot` vielen voor elke niet-es/pt/fr/de-taal terug op Engels i.p.v. het nl/en-onderscheid te maken. Gelijk meegefixt, want het was hetzelfde bestand dat al open stond.

## 2026-10-01 (deel 61) — Catalogus-zoekfunctie: Nederlandse naam werd genegeerd in nl-taalmodus (#200)

**Aanleiding**: gebruiker kreeg feedback dat zoeken op "oranje" (NL) in de insecten-catalogus de oranje vlinder niet vond, terwijl "orange" (EN) wel werkte. Gevraagd om alle zoekfuncties in alle catalogi/talen te checken op dezelfde fout.

**Root cause**: de `name`-ternary in de `useX()`-hooks van **alle** catalogus-databestanden miste de laatste `language === 'en' ? r.nameEn : r.nameNl`-afsplitsing die andere velden (zoals `time`/`weather` in `insects.ts`) in dezelfde bestanden al wél correct hadden — zonder die afsplitsing viel elke taal die niet es/pt/fr/de was (dus ook `nl`, de default) terug op `r.nameEn`. Zoeken (`collection-list-screen.tsx`/`hobby-list-screen.tsx`, beide filteren op `item.name.toLowerCase().includes(...)`) matchte daardoor een Nederlandse zoekterm niet met de (foutief Engelse) weergavenaam.

**Fix**: zelfde patroon gevonden en gecorrigeerd in 16 actieve catalogi (`insects.ts`, `birds.ts`, `fish.ts` ×2, `cats.ts`, `dogs.ts`, `recipes.ts` ×2, `badges.ts`, `crops.ts`, `flowers.ts`, `shells.ts`, `wild-animals.ts`, `wild-fruit.ts` ×2, `wild-materials.ts`, `wild-mushrooms.ts` ×2, `sand-sculptures.ts`, `snow-sculptures.ts` — 20 occurrences in totaal), plus de nog ongebruikte `event-birds.ts`/`event-fish.ts`/`event-insects.ts`/`event-recipes.ts` (lege data-arrays, voor toekomstige event-catalogi) zodat dezelfde fout niet terugkomt zodra daar data aan toegevoegd wordt. Puur lokale databestanden (geen `remote-content.json`) — vereist dus een `eas update` om live te komen, geen nieuwe build.

## 2026-09-30 (deel 60) — Kaart-tool v2 (tabbladen/Doris-toggle), bubbelweken t/m 26 sep-2 okt, rainbow-locaties (Doris op beide kaarten)

**Kaart-coördinaten-tool grote upgrade**: gebruiker leverde zelf een herbouwde versie aan (geüpload bestand, niet door mij geschreven) en vroeg om die live te zetten op dezelfde artifact-URL. Nieuw t.o.v. de vorige versie (met losse 📍/🌊-knoppen): beide kaarten (hoofdeiland + Whalefall Canyon) worden nu als tabbladen tegelijk bijgehouden (eigen punten-lijst per kaart, wisselen van tabblad verliest niks), nummering loopt automatisch door over beide kaarten heen, `underwater` wordt automatisch gezet op basis van het actieve tabblad (lost de eerdere kopieerfout structureel op i.p.v. steeds handmatig corrigeren), en een Doris-toggle (🎀) per punt zet `isDoris: true` in de output. Eén gecombineerde JSON-output voor beide kaarten samen. Gepubliceerd over dezelfde artifact-URL (blijft `https://claude.ai/code/artifact/1012aa23-...`).

**Bubbelweken verwerkt**: 12-18 sep (#127), 19-25 sep, 26 sep-2 okt (#185) — telkens hoofdeiland + Whalefall Canyon via de tool, richting-gebaseerde NL/EN/ES/PT-omschrijvingen (schema van `remote-content.json` had inmiddels Spaans/Portugees gekregen door ander werk, dus vanaf 19-25 sep ook die twee talen ingevuld). Onderweg twee keer een mergeconflict op alleen het `updatedAt`-veld gehad doordat `main` tussentijds door parallel werk was bijgewerkt — opgelost door de branch opnieuw vanaf `origin/main` te resetten en te mergen.

**Rainbow-locaties ingevuld** (#196): 3 hoofdeiland- + 5 Whalefall Canyon-punten via de nieuwe tool, met 2 Doris-punten — gebruiker bevestigde expliciet dat Doris dit keer op **beide** kaarten tegelijk is gezien (wijkt af van de eerdere vastgelegde aanname "Doris alleen bij Whalefall Canyon", dus dat gold kennelijk niet universeel).

**Belangrijke correctie over multi-server-timing**: gebruiker vroeg om bij het live zetten van rainbow/meteor rekening te houden met de 5 verschillende servers (Global GMT+1, Sea GMT+7, Tw/Hk/Mo GMT+8, America GMT-5, Asia GMT+9 — zie `src/hooks/use-server.tsx`), omdat Asia/Sea eerder in hun venster zitten dan Global. Eerst per ongeluk een merge ingepland op "12:00 UTC" (verkeerde aanname dat het merge-moment het venster bepaalt). **Bleek onnodig**: sinds deel 59 bepaalt `useKindWindowActive` (`src/lib/event-window.ts`) het venster al volledig automatisch per geselecteerde server, puur uit het `block`-veld in `weekForecast` (hier: 30 sep, blok "12-18") — geen enkele render-tijd-afhankelijkheid. De enige relevante vraag is dus: **hoe eerder gemerged, hoe beter** (zodat geen enkel server-venster de data mist), nooit hoe laat. Geplande 12:00-merge geannuleerd, meteen gemerged (09:15 UTC) — Asia's venster (03:00-09:00 UTC) bleek al net gesloten toen de coördinaten binnenkwamen, Sea/Tw-Hk-Mo/Global konden nog (deels) profiteren. **Les voor mezelf**: bij toekomstige rainbow/meteor-locaties nooit meer een geplande merge-tijd instellen — altijd zo snel mogelijk mergen zodra de data compleet is, en het per-server-venster aan de bestaande client-side logica overlaten.

### Nog open

- Weekvoorspelling na 30 sep nog niet ingevuld.
- Overige oude punten (pushmeldingen-setup, RevenueCat-key, productietoegang) staan nog steeds open uit eerdere delen.

### Repo-status

Alles gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-09-27 (deel 59) — Rainbow-locaties (incl. 1x foutieve coördinaten gecorrigeerd) + per-server automatische offline-detectie voor Rainbow

**Rainbow-locaties ingevuld** (8 punten via de kaart-tool: 3 hoofdeiland, 5 Whalefall Canyon, Doris op beide kaarten tegelijk, #186) voor het venster van 27 sep 18:00-00:00 servertijd. Gebruiker meldde meteen daarna dat de 3 hoofdeiland-coördinaten per ongeluk op de verkeerde kaart waren aangewezen — gecorrigeerd (#187, Doris verschoof van punt 3 naar punt 2), Whalefall Canyon-punten klopten al en bleven ongewijzigd.

**Aanleiding volgende fix**: gebruiker kreeg feedback dat de SEA-server de Rainbow-locaties "10 uur te laat" zag verschijnen. Verklaring: `rainbowSpots` werd (anders dan `meteorSpots` sinds deel 58) nog steeds als kale aan/uit-lijst behandeld, ingesteld op één vast wereldwijd moment (Global's 18:00). Een Sea-speler (GMT+7, 6u vóór op Global GMT+1) bereikt zijn eigen lokale 18:00 juist eerder in echte tijd — dus tegen de tijd dat de pins (getimed op Global) live gingen, was voor Sea het venster alweer een tijd bezig/voorbij, vandaar de "te laat"-klacht.

**Fix**: dezelfde aanpak als bij `meteorSpots` nu ook voor `rainbowSpots`, en de gedeelde logica geëxtraheerd naar `src/lib/event-window.ts` (`useKindWindowActive(kind, windowHours)` — herbruikbare hook die aan de hand van `weekForecast` + de **geselecteerde server** van de speler zelf bepaalt of een blok van dat `kind` nog binnen `windowHours` na de start valt). `useMeteorSpots()` en `useRainbowSpots()` roepen 'm nu allebei aan i.p.v. hun eigen gedupliceerde blokstart-berekening. Voor Rainbow geldt één window van 6u (het blok zelf, geen extra hakvenster zoals bij meteor-ertsplekken) voor alle plekken incl. Doris. **Kernpunt**: elke speler ziet het venster nu automatisch opengaan/sluiten op zíjn eigen servertijd 18:00, niet op één gedeeld wereldwijd moment — lost het Sea-probleem structureel op (en voor alle andere servers ook, niet alleen Sea).

**Nog een aandachtspunt**: gebruiker gaf aan op zoek te gaan naar een Discord/Facebook-community die Rainbow/meteor-locaties op **Asia-tijd** deelt, om zeker te weten dat updates op tijd binnenkomen — Asia bereikt 18:00 servertijd als eerste van alle vijf servers (GMT+9), dus als de bron op Asia-tijd werkt, is er voor alle andere servers nog ruim de tijd om de coördinaten te verwerken vóór hun eigen venster opent.

## 2026-09-27 (deel 58) — Meteorenregen-ertsplekken/Doris gaan nu automatisch offline

Terugkerend pijnpunt sinds deel 34/40: na afloop van een meteorenregen-venster moest `meteorSpots` handmatig geleegd worden (via een `send_later`-reminder die elke keer opnieuw ingepland moest worden) — één keer vergeten, waarna de plekken ten onrechte "actief" bleven staan. Gebruiker vroeg of dit automatisch kan.

**Oplossing**: `useMeteorSpots()` (`src/data/meteor-spots.ts`) filtert de ruwe `meteorSpots`-lijst nu zelf o.b.v. `weekForecast` i.p.v. blind te vertrouwen op wat er in `remote-content.json` staat. Voor elke `weekForecast`-entry met `{"kind": "meteor", "block": "18-00"}` wordt de blokstart omgerekend naar een `Date` (zelfde "servertijd-als-UTC-velden"-truc als `serverNow`/`currentDailyResetKey` in `src/lib/reset-schedule.ts`, nu ge-exporteerd als `serverNow`). Ertsplekken (`isDoris: false`) blijven zichtbaar tot 24u na die blokstart, Doris (`isDoris: true`) alleen tijdens het 6-uursblok zelf (6u) — zelfde regels als voorheen handmatig toegepast, nu automatisch per render herberekend t.o.v. de geselecteerde server (`useServer().offsetHours`, elke server kan een andere real-world-tijd voor "servertijd 18:00" hebben).

**Belangrijk gedragsdetail**: als `weekForecast` voor geen enkele dag een `meteor`-kind met `block` bevat, worden de plekken **altijd** verborgen, ook als `meteorSpots` zelf toevallig nog (verouderde) coördinaten bevat — bewust fail-safe, want `weekForecast` wordt sowieso elke week door de gebruiker aangeleverd en is dus de betrouwbare bron van "is er deze week een meteorenregen en wanneer". Gevolg: coördinaten mogen voortaan gewoon vooraf ingevuld worden zodra bekend (geen handmatig "tijdelijk terugzetten" meer nodig zoals in deel 57/PR #170) — de app toont ze vanzelf pas zodra het blok daadwerkelijk begint, en verbergt ze vanzelf weer 24u later. **Geen `send_later`-reminders meer nodig voor `meteorSpots`.**

**Nog niet meegenomen**: `rainbowSpots` heeft dit probleem ook (zelfde "vergeten te legen"-risico, zie deel 34), maar gebruiker vroeg specifiek naar de meteorenregen — `rainbowSpots` moet dus nog steeds handmatig geleegd worden. Zou met dezelfde aanpak te doen zijn (Rainbow-venster staat alleen niet met een vast blok in `weekForecast` op dezelfde manier, dus vereist eerst uitzoeken hoe dat venster wél betrouwbaar te detecteren is).

## 2026-09-21/26 (deel 57) — Events-tabblad uitgerold, voedingslijsten hond/kat, meteorenregen-cyclus, event-iconen, Tips & Tricks-bloemencategorie

Lange doorlopende sessie (deel 56 werd niet na elke losse wijziging bijgewerkt) met veel losse, kleine gebruikersverzoeken, elk als eigen commit/PR gemerged (#151 t/m #182). Belangrijkste lijnen:

**Events-tabblad**: uitgerold als pilot op Vissen (#152, met event-archief in `remote-content.json`), daarna naar Insecten/Vogels/Koken (#153). Call of Whales toegevoegd aan het archief (#154), events-rijen uitklapbaar gemaakt (#155), sterren-rating gesynchroniseerd tussen home-events en catalogusschermen (#156, #163). Mid-Autumn Festival-recepten toegevoegd (#174) en dat event vervolgens bovenaan het archief gezet met exacte einddatum, 25 sep t/m 12 okt (#175) — **afspraak: events worden van nieuw naar oud getoond**. Events hebben nu ook een eigen icoon i.p.v. het generieke 🎉/🗓️ (`EVENT_EMOJI_BY_NAME_EN` in `src/lib/event-groups.ts`): Call of Whales 🐳, Mid-Autumn Festival 🍂, Echo of Ancients 🗿 (#177).

**Voedingslijsten hond/kat**: meerdere correctierondes naar écht eetbare items (#158, #159), 10 extra hondengerechten (#160), appel als enige wilde vrucht die honden lusten (#161), Dalmatiër toegevoegd + size-eigenschap verwijderd + kruisje als "hate"-knop (#162), lijst/rassen verder uitgebreid met community-tracker van AthenaMM (#164), eekhoorntjesbrood toegevoegd aan wilde paddenstoelen voor hond (#165), "37 hondenrassen"-tekst verwijderd en de let-op-notitie ook bij katten gezet (#166).

**Meteorenregen-cyclus** (steeds hetzelfde 24u-hakvenster-patroon als bij Rainbow): weekvoorspelling 25 sep gecorrigeerd naar meteorenregen i.p.v. regen (#168), locaties ingevuld (#169) en na een correctie tijdelijk teruggezet (#170), het item hernoemd van "erts" naar "kristalfragmenten"/"shards" (#171), locaties online gezet toen het venster begon 18:00 Global-servertijd (#173), Doris na afloop van haar eigen venster (18:00-00:00) verwijderd uit `meteorSpots` terwijl de ertsplekken bleven staan (#178), en tot slot — via een `send_later`-scheduled trigger — `meteorSpots` volledig geleegd (`[]`) toen het 24u-hakvenster om was (#182, deze sessie-continuatie, 26 sep 17:00 UTC). **Zelfde vaste les als bij `rainbowSpots`: na afloop van zo'n venster moet de lijst handmatig/via trigger geleegd worden, anders blijft het als "actief" getoond staan.**

**Overig**: "Zee dailies" (sea dailies, whalefall-canyon-missies, per-speler verschillend) toegevoegd aan de dagelijkse missielijst + homescreen-teller 15→16 (#176). Nieuwe gift code `moonlike2609` toegevoegd (#167). Gewasnaam Theeboom/Tea Tree gecorrigeerd naar Theeblad/Tea Leaf (#157). Notificatie-tekst gefixt + waarschuwing tegen te-vroege publicatie toegevoegd (#172). Tips & Tricks kreeg een nieuwe categorie "Bloemen kweken" met een community-kweekgids-infographic van @liviafae (`TipItem` ondersteunt nu een optioneel `image`-veld, #179); het personage rechtsonder op die infographic had een AI-art-fout (3 handen) — eerst handmatig gepatcht met een riem/band (#180), later heeft de gebruiker zelf een volledig gecorrigeerde versie aangeleverd die de patch heeft vervangen (#181).

**Workflow-les deze sessie**: de vaste ontwikkelbranch (`claude/rewards-gift-code-vylbj0`) wordt na elke gemergede PR gereset vanaf de actuele `main` vóór een nieuwe wijziging (zie AGENTS-instructie "restart branch from latest default branch"). Bij een scheduled-trigger-taak die niet aansluit op een net geopende, nog-niet-gemergede PR op die branch (zoals de meteorSpots-leegmaak terwijl PR #181 nog open stond) is in plaats daarvan een losse kortstondige branch+PR gebruikt, direct gemerged, zodat de twee ongerelateerde wijzigingen niet vermengd raakten.

## 2026-09-21 (deel 56) — Nieuwe gift code toegevoegd

Gebruiker leverde een nieuwe redemption-code aan (`p5m1k9q6a2r7`, zelfde beloning als de andere lopende "3x Wensterren/2x kleurstoffen/1x Vlekkeloze fluoriet"-codes, vervaldatum 30 sep 2026). Toegevoegd aan zowel de bundel-fallbacklijst `CODES_RAW` in `src/data/codes.ts` áls aan de live `remote-content.json` (die laatste heeft voorrang zodra bereikbaar — zie `docs/remote-content.md`), zodat de code ook echt zichtbaar wordt in de app zonder nieuwe release.

**Workflow-afspraak spelweer bevestigd**: `weekForecast` in `remote-content.json` klopt gewoon en hoeft niet gecorrigeerd te worden — gebruiker levert dit standaard elke **zondag** aan voor de week erna (dus niet iets om zelf te controleren/als verouderd te flaggen tenzij de gebruiker aangeeft dat het niet klopt). Het losse `weather`-veld (huidig 6-uursblok, `validUntil`) stond nog op een oude datum (6 aug) — dat is dus kennelijk geen actief bijgehouden veld meer nu `weekForecast` de wekelijkse aanlevering afdekt; niet zelf gaan updaten zonder dat de gebruiker het aangeeft.

## 2026-09-20/21 (deel 55) — Frans + Duits als volledige app-talen, kaart-tool-uitbreidingen, meerdere UI-bugfixes

**Frans als volledige app-taal**: zelfde architectuur als de ES/PT-uitrol uit deel 54 (`Language`-type uitgebreid met `'fr'`, homescreen + `SECTIONS`-array zelf gedaan, ~26 scherm-/componentbestanden via 4 parallelle achtergrond-agents, 18 catalogusdatabestanden uitgebreid met `nameFr`/`labelFr` op basis van een door de gebruiker aangeleverde complete namenlijst per categorie, `remote-content.ts` uitgebreid met optionele `*Fr`-velden, lokaal beheerde content — bubble-locations/codes/event-meta/week-forecast/catalog-progress/current-weather/daily-plots/meteor-rainbow-spots — echt vertaald). Proactieve scan aan het eind vond 12 bestanden waar secundaire velden (growTime/method/ability/size/weather/spot/note/tool/ingredients/tips) bij ontbrekende Franse brondata stil terugvielen op **Nederlands i.p.v. Engels** — gefixt met een gerichte regex-ronde. Duitse namen (uit eerdere screenshot-staging, `docs/translations-de-fr-staging.md`, PR #129) bewust nog niet meegenomen, zoals gebruiker had gevraagd ("nog niet mergen").

**Overige kleine features/fixes vóór de taal-uitrollen**: "Daily reset 06:00 GMT+X" op het homescherm vereenvoudigd naar gewoon "Daily reset 06:00" (zonder offset-suffix, op gebruikersverzoek). Getrainde Acties bij Dog & Cat Moments uitklapbaar gemaakt (zelfde patroon als de bestaande voedingslijst). Engelse app-beschrijving geschreven op verzoek. Uitgelegd waar premium-aankopen te zien zijn (RevenueCat-dashboard + Play Console). GMT+8-speler-feedback ("kan geen server aanklikken") gediagnosticeerd als OTA-fingerprint-mismatch door de R8/code-shrinking-wijziging van 11 sep — geen codefix, wel duidelijk uitgelegd.

**Kaart-coördinaten-tool (`docs/coordinate-picker-tool.html`) drie keer uitgebreid** op gebruikersverzoek: (1) tabbladen voor hoofdeiland- én Whalefall Canyon-kaart naast elkaar, met doorlopende nummering en automatische `underwater`-waarde per tabblad; (2) een klik op het uploadvak plakt nu eerst automatisch vanuit het klembord (na een screenshot), met terugval naar de bestandskiezer; (3) een knop die de échte app-kaartafbeeldingen (`assets/images/maps/*.jpg`, als base64 ingebed) direct inlaadt, geen upload/plak meer nodig. Ook een pinnen-formaat-verkleining doorgevoerd op het losstaande `PinMap`-component (24px → 16px → uiteindelijk 12px, met een live preview vooraf) plus **pinch-to-zoom + pan** in de kaartmodal: de oude `ScrollView`-zoom bleek stiekem **iOS-only** (`minimumZoomScale`/`maximumZoomScale` werken niet op Android in RN), vervangen door een cross-platform implementatie met `react-native-gesture-handler`/`react-native-reanimated` (`GestureHandlerRootView` nodig in zowel de root-layout als binnen de `Modal` zelf, want `Modal` rendert in een eigen native root).

**Rainbow-locaties verwerkt + Doris-aanname gecorrigeerd**: gebruiker leverde 8 punten aan via de kaart-tool (3 hoofdeiland, 5 Whalefall Canyon). Bleek dat Doris deze keer op **twee plekken tegelijk** staat (zowel hoofdeiland als Whalefall Canyon) — eerder werd aangenomen dat ze bij `rainbowSpots` altijd alleen in Whalefall Canyon staat (deel 34/40); bevestigd door gebruiker, `dorisNoteWhalefall`-tekst in `rainbow-meteor.tsx` en `docs/remote-content.md` aangepast zodat die niet meer één vaste locatie claimt maar verwijst naar de 👧-pin die op beide kaarten kan voorkomen. **Belangrijke les herbevestigd**: na afloop van een Rainbow-/meteorenregen-venster moet `rainbowSpots`/`meteorSpots` handmatig geleegd worden — dit was een keer vergeten (bleef "Actief" staan na middernacht), gebruiker meldde het, direct gefixt. Voor het lopende meteorenregen-venster (21 sep 18:00 - 22 sep 00:00 servertijd Global/GMT+1) zijn nu twee `send_later`-herinneringen ingepland: **23:00 UTC (00:00 servertijd)** Doris weghalen uit `meteorSpots` (ertsplekken laten staan), **22 sep 17:00 UTC (18:00 servertijd)** de ertsplekken zelf legen (24u-hakvenster voorbij) — `meteorSpots` was op het moment van inplannen nog leeg, gebruiker levert de coördinaten later aan.

**Duits als volledige app-taal**: exact dezelfde aanpak als Frans, inclusief 4 parallelle achtergrond-agents voor de UI-schermen en dezelfde fallback-naar-Engels-bugfix-ronde (nu met een `de`-branch in dezelfde 12 bestanden). Namenlijst kwam deze keer in één keer compleet van de gebruiker; aantallen per categorie vooraf geverifieerd tegen de bestaande arrays (allemaal exact gelijk) vóór positioneel verwerken. **Bijvangst uit een proactieve dubbele-naam-scan** (React `FlatList`-key-botsingen op vertaalde namen, `keyExtractor={(item) => item.name}`): drie bestaande soort-/gerecht-identiteitsfouten gecorrigeerd waarbij twee verschillende items dezelfde vertaalde naam hadden gekregen — "Europese Kreeft" (lobster) had de Duitse naam van "Europese Rivierkreeft" (crayfish), "Greater Asian Lady Beetle" deelde zijn Duitse/Franse naam met de gewone variant, "Lionhead"-goudvis deelde zijn Franse naam met "Lionfish". Ook "Barmsijs" (Redpoll) had per ongeluk de Duitse naam van een compleet andere vogel gekregen (Bartmeise = Bearded Reedling) — gecorrigeerd naar Birkenzeisig. Later bleek uit de al bestaande screenshot-staging-doc dat ook "Europese Rivierkreeft" zelf fout stond (Europäischer Flusskrebs i.p.v. de echte in-game naam Edelkrebs) — gebruiker bevestigde, gecorrigeerd. `docs/translations-de-fr-staging.md` bijgewerkt met een notitie dat beide talen nu via een andere weg (eigen aangeleverde lijst/eigen vertaling) live staan, dus die screenshot-tabellen zijn nu puur referentiemateriaal.

**EAS-project-verwarring**: gebruiker publiceerde per ongeluk een `eas update` vanuit de verkeerde lokale map (een ander project, "cod-team-finder" onder een ander EAS-account) — herkend aan de dashboard-URL in de terminal-output, gebruiker loste dat zelf al op in een andere chat vóór het een probleem kon worden voor die andere app.

**Twee bugfixes in `hobby-list-screen.tsx`** (het gedeelde component achter alle catalogusschermen): (1) bij Vogels bevroor het scherm zodra je de locatiefilter opende — de uitgeklapte locatie-chips (tientallen unieke, deels rommelige `spot`-waarden bij vogels) stonden in de niet-scrollbare header, werden hoger dan het scherm. Eerste fix: een aparte `ScrollView` met `maxHeight` alleen voor die chips. Gebruiker meldde vlak daarna hetzelfde bij Insecten — **robuustere tweede fix**: de hele header (incl. alle filterrijen) is nu de `ListHeaderComponent` van de `FlatList`, zodat header + kaartenlijst één doorlopend scrollbaar geheel vormen, ongeacht hoeveel filters/locaties een catalogus ooit heeft.

**Filters onthouden tussen sessies**: op verzoek (iemand had gevraagd of bv. "Vogels op 5★" onthouden kon worden) — niveau/voortgang/weer/tijd/locatie worden nu net als sterren/mastery opgeslagen in AsyncStorage per catalogus/subtab (onafhankelijk van elkaar, zoekterm bewust niet onthouden). Weer/tijd-filter intern omgezet naar index-gebaseerde state i.p.v. de vertaalde tekst zelf, zodat de keuze ook geldig blijft (en in de juiste taal getoond wordt) bij een taalwissel — de oude reset-bij-taalwissel-`useEffect` kon daardoor helemaal vervallen.

Alle bovenstaande PR's (ruwweg #121 t/m #144) zijn steeds vanaf een verse branch op `origin/main` gebouwd en na verificatie (`tsc --noEmit` + Playwright) direct gemerged, volgens de doorlopende merge-toestemming van de gebruiker. De losse Duitse-staging-branch (PR #129, `docs/translations-de-fr-staging.md`) is bewust nooit met de taal-uitrollen vermengd — telkens via een `git reset --hard`/opnieuw-mergen-routine gescheiden gehouden op de gedeelde ontwikkelbranch `claude/app-development-continue-h4xjcn`.

### Nog open
- `meteorSpots` voor het huidige/lopende meteorenregen-venster — gebruiker levert coördinaten later aan; twee `send_later`-herinneringen staan al klaar (zie hierboven) om Doris resp. de ertsplekken op de juiste momenten te verwijderen zodra de data er is.
- Vogel-`spot`-waarden zijn inconsistent/rommelig (bv. "Fishing Village" naast "Fishing Village (East Pier)" naast "Fishing Village Lighthouse" als aparte filterwaarden) — aangeboden aan gebruiker om op te schonen, nog niet opgepakt.
- Overige oude punten (RevenueCat afmaken, productietoegang-status) staan nog open, zie eerdere delen.

## 2026-09-17 (deel 54) — Serverkeuze (vaste UTC-offset) + Spaans/Portugees als volledige app-talen

**Serverkeuze**: speler vroeg of de app zich kon aanpassen aan de Heartopia-server (Global GMT+1, Sea GMT+7, Tw/Hk/Mo GMT+8, America GMT-5, Asia GMT+9 — vaste offsets, geen zomer-/wintertijd). Nieuwe `useServer()`-context (`src/hooks/use-server.tsx`, zelfde opzet als `use-language.tsx`), gekozen server rechtsboven naast de taalknop via een keuzemodal, persistent via AsyncStorage. `src/lib/reset-schedule.ts` herschreven: `currentDailyResetKey`/`currentWeeklyResetKey` nemen nu een `offsetHours`-parameter i.p.v. impliciet device-lokale tijd; kern-truc: `new Date(Date.now() + offsetHours * 3600000)` + `getUTC*`-accessors (nooit lokale getters, die zouden de tijdzone van het toestel er weer overheen leggen). Missies/bubbels/weekvoorspelling/dagelijkse plots gebruiken nu allemaal deze server-bewuste reset-logica (weekvoorspelling en dagelijkse plots hadden voorheen zelfs geen 06:00-daggrens — nu gelijkgetrokken met missies/bubbels, klein bugfixje als bijvangst).

**Spaans/Portugees**: speler vroeg (via de gebruiker) om Frans, Spaans, Portugees en Duits. Onderzocht welke bronnen er zijn voor officiële item-namen: de game zelf heeft volledige officiële FR/DE/ES(LatAm)/PT(BR)-lokalisatie (bevestigd via Steam-taallijst), maar niemand had toegang tot alle 300+ item-namen in die talen. Community-wiki **heartodex.com** bleek een betrouwbare ES+PT-bron met apart-vertaalde databases voor vissen/insecten/vogels/gewassen (matched op Engelse naam, want heartodex heeft andere aantallen/volgorde dan de app) — geen FR/DE-equivalent gevonden, dus die twee talen volgen later zodra er in-game screenshots van spelers zijn.

Gekozen aanpak (gebruiker koos expliciet "meteen de hele app" i.p.v. alleen namen): `Language`-type uitgebreid naar `'nl' | 'en' | 'es' | 'pt'`, taalknop rechtsboven omgezet van NL/EN-toggle naar een keuzemodal (`LANGUAGES` in `use-language.tsx`). Werk verdeeld over **11 parallelle achtergrond-agents** (elk een duidelijk afgebakende bestandenset): 4x UI-schermteksten, 4x algemene databestanden (rechtstreekse vertaling, geen bron nodig), 1x recepten, en losse agents voor vissen/insecten/vogels (heartodex-sourcing, elk met een expliciete matching-instructie + "geen gefabriceerde naam, wel eerlijk rapporteren als een item niet zeker gematcht kon worden"). Na afronding een handmatige opschoonronde voor wat de agents misten (ze zochten op `{nl:..., en:...}`-objecten, maar een paar losse `language === 'en' ? 'X' : 'Y'`-ternaries in schermtitels zaten daar niet in): 5 schermtitel-ternaries (vissen/koken/insecten/vogels/tuinieren), tijd-/weerlabels bij vissen/insecten/vogels (kleine gedeelde woordenlijst i.p.v. ~250 items los bewerken, `src/lib/time-weather-labels.ts`), en een paar `remote-content.json`-afhankelijke velden (huidig event, weekweer, codes, bubbels-/meteor-/rainbow-locaties) die nu netjes op Engels terugvallen voor es/pt i.p.v. abusievelijk op Nederlands.

**Bekende beperking**: content die uit `remote-content.json` komt heeft zelf nog geen es/pt-velden (alleen nl/en) — dat vergt een aparte vervolgstap in de JSON-workflow zelf, niet alleen in de app-code.

Getest: `tsc --noEmit` schoon, Playwright-doorloop van taalkeuze-modal + Vissen-scherm (titel, namen, tijd/weer-labels) + Tuinieren-scherm (subtabs, gewasnamen) in Spaans, geen console-errors buiten een bekend sandbox-certificaatprobleem.

**Beide zijn pure app-code** (geen `remote-content.json`-wijzigingen), dus na deze sessie is één `eas update` nodig — geen nieuwe build.

## 2026-09-03/04 (deel 52) — Catalogus vergeleken en aangevuld met community-guide "Heartopia Price List (AthenaMM)"

**Aanleiding**: gebruiker meldde na terugkomst van vakantie dat namen van vissen/insecten in de app niet klopten. Eerst 2 kleine bugs gefixt (meteorenregen-plekken bleven "Actief" staan zonder vervaldatum — geleegd; level 11-recepten hadden maar 1 generieke "Milkshake"-regel met verkeerde ingrediënten — vervangen door de 13 echte level 11-recepten uit een screenshot-guide).

**Grote naam-/data-vergelijking**: gebruiker leverde 9 `.mht`-exports aan van een Google Sheets-tracker ("Heartopia Price List with Guides by AthenaMM") — 1 tabblad per categorie (recepten, gewassen, materialen, vissen, insecten, vogels, schelpen, zand-/sneeuwsculpturen, bloemen). MHT's geparsed met Python (email/BeautifulSoup) om de tabeldata te extraheren.

**Naamspellingen gecorrigeerd** (elk geverifieerd op exacte level/locatie/prijs-match vóór hernoemen): fish.ts (Puffer Fish→Pufferfish, Blue Ero Crayfish→Blue European Crayfish + Bosmeer-typo), insects.ts (Gold Grasshopper→Gold Grasshoppers, Mother-Of-Pearl→Mother of Pearl), birds.ts (European Robin→Eurasian Robin), crops.ts (Cacao→Cocoa, Potatoes→Potato). Losse "Boslmeer"-typo (moest "Bosmeer" zijn) bleek op nog 6 plekken in fish.ts te staan plus 1x in birds.ts/insects.ts — in één keer gefixt.

**Ontbrekende items toegevoegd** (alles wat in de guide stond maar nog niet in de app, op gebruikersverzoek):
- fish.ts: 13 vissen (level 11-14)
- insects.ts: 12 insecten (level 11-14)
- birds.ts: 31 vogels (level 1-14 — best wat lagere levels ontbraken ook nog helemaal)
- shells.ts: 4 schelpen (catalogus nu compleet, 30/30)
- crops.ts: Paddy Rice (Prickly Pear bewust overgeslagen — die staat in de guide als "EVENT LIMITED", geen normaal gewas)
- snow-sculptures.ts: **volledig vervangen** — de bestaande 4 entries ("Igloo Parts"/"Snowman"/"Snowflake"/"Vanya Bear") waren pure placeholder-data (kwamen nergens in de guide voor, alle prijzen `null`). Vervangen door de 15 echte sneeuwsculpturen met bevestigde prijzen. Eén bron-typo gecorrigeerd (Milu Tata/Beaver Bobo's 1★-prijs "552" klopte niet met de rest van de rij; met de bekende x1.5-formule teruggerekend geeft dat 165, wat exact matcht met een al-bevestigde prijs elders in de app).
- sand-sculptures.ts: bleek al compleet (14/14, guide gebruikt alleen langere namen met "Sand Sculpture"-suffix, app laat die suffix weg — geen daadwerkelijke gaten).
- ocean-cleanup.tsx + beeldhouwen.tsx: bijbehorende schermteksten geactualiseerd ("26 van de 30" → "Alle 30", verouderde sneeuw-disclaimer over "maar 4 ontwerpen bekend" verwijderd).

**Belangrijke datalimitatie ontdekt**: de guide's weer- en tijd-kolommen zijn afbeeldingen (Google Sheets-iconen), niet uit te lezen als tekst.
- `time` kon wél betrouwbaar herleid worden: het exacte-uren-veld van de guide bleek voor alle bestaande, al-overlappende items 1-op-1 te matchen met hoe de app dat naar een tijdsblok vertaalt — die mapping is toegepast op alle nieuwe items.
- `weather` kon niet herleid worden (geen enkele leesbare kolom correleerde betrouwbaar). Nieuwe items kregen het meest voorkomende weertype van vergelijkbare hoge-level items in dezelfde categorie als inschatting — **dit is de enige onzekere waarde** in alle toevoegingen van deze sessie.

**Nog niet bekeken**: het "Materials"-tabblad van de guide (Item, Price) is een losse prijs-cheatsheet (paddenstoelen, hout, mineralen, plot-upgrade-kosten) — geen catalogus-achtige lijst zoals de andere tabbladen, en niet meegenomen in deze ronde.

**Open vraag aan gebruiker**: de vis "Seabream" (level 10, Zephyrzee, `sellPriceByStar: null`) komt nergens in de guide voor — gebruiker gaat dit zelf navragen/checken.

Getest: `tsc --noEmit` schoon na elke stap, Playwright-steekproeven op alle betrokken schermen (Vissen/Insecten/Vogels/Ocean Cleanup/Tuinieren/Beeldhouwen), geen console-errors of dubbele name-keys.

**Alles is app-code** (geen `remote-content.json`), dus na deze sessie is één `eas update` nodig — geen nieuwe build.

## 2026-08-29 (deel 51) — Weekvoorspelling, appicoon-fix, nieuw event 'Echo of Ancients' (+ insecten-tab-bug gefixt)

**Weekvoorspelling**: gebruiker gaf 2 weken weer door (was op vakantie). Week 1 (24-30 aug) direct verwerkt in `remote-content.json` → `weekForecast`. Week 2 (31 aug - 6 sep) bewust niet meteen toegevoegd op gebruikersverzoek ("kan je opslaan en volgende week zondag in de app zetten") — vastgelegd in een `send_later`-herinnering voor 30 aug 08:00 UTC met de volledige data erin, zodat een toekomstige sessie het zonder verdere navraag kan verwerken.

**Appicoon-fix**: gebruiker vroeg of het personage op het appicoon (`assets/images/icon.png` + Android-varianten) omhoog kon zodat het boek met "Heartopedia" niet wegvalt onder het ronde/vierkante OS-masker. Contentbounding-box geanalyseerd met PIL/numpy (top-marge 184px, bottom-marge maar 105px van de 1024px), artwork 100px omhoog geschoven, geverifieerd met een gesimuleerde cirkelmaskering (worst-case) — tekst blijft volledig zichtbaar. **Native asset, dus na de merge een nieuwe `eas build` nodig (geen `eas update`)** — gebruiker startte deze, kwam eerst per ongeluk met `--platform all` terecht bij een iOS-bundle-identifier-vraag (er is nog geen Apple Developer-account, bewust uitgesteld) — gecorrigeerd naar `--platform android`. App zit nog in **Gesloten test - Alpha** (12 testers binnen, 14-dagen-periode loopt).

**Nieuw event 'Echo of Ancients'** (start 29 aug): gebruiker leverde 5 screenshots aan van een fan-guide (recepten/vissen/insecten) — eerst navraag gedaan omdat de afbeeldingen zelf "Ancient Summoning" en een "Coco Town"-logo toonden (leek een ander spel); gebruiker bevestigde dat het gewoon Heartopia/Echo of Ancients is. Verwerkt: 5 vissen (Alligator Gar-varianten, incl. nog-niet-ontgrendelde Gouden variant), 21 recepten, 5 insecten (Stag Beetles + Tortoise Beetle, incl. nog-niet-ontgrendelde Rainbow Patterned Shield Bug). Geen vogeldata bekend.

Hierbij kwam een **structurele fix** boven water: de insecten-tab bestond al in `events.tsx` maar toonde altijd hardcoded een lege lijst (`data={tab === 'insects' ? [] : activeTab.items}` in de FlatList, los van de TABS-array) — nooit eerder een probleem omdat er nog nooit insectendata was. `RemoteEventOverride` uitgebreid met een `insects`-veld, nieuwe gebundelde fallback-hook `src/data/event-insects.ts` (zelfde patroon als fish/birds), en de hardcoded FlatList-override verwijderd. Ook de "nog niet ontgrendeld deze season"-melding is nu conditioneel (alleen tonen als er écht geen insectendata is). Bijgevangen: de remote-event-mapping (`mapSighting`/`mapRecipe` in `events.tsx`) vertaalde naam/locatie nog per taal — inconsistent met de eerdere "item-/soortnamen altijd Engels"-regel (deel 45), die destijds alleen in de gebundelde hooks was doorgevoerd. Nu ook hier op Engels gezet.

**Getest**: `tsc --noEmit` schoon. Omdat `remote-content.json` op productie live wordt opgehaald van `raw.githubusercontent.com/main`, kon dit niet met een gewone lokale devserver getest worden — tijdelijk een lokale CORS-enabled Python-server opgezet en `REMOTE_CONTENT_URL` tijdelijk daarnaartoe gewezen (niet gecommit) om de nieuwe event-data via Playwright te kunnen zien. Zo de FlatList-bug ontdekt en gefixt vóór de merge.

**Mergeconflict**: `main` was ondertussen bijgewerkt met de bubbelweek 29aug-4sep (parallelle bubbels-routine-sessie, PR #49) — gemerged, enige conflict was de `updatedAt`-regel (handmatig samengevoegd), verder schone auto-merge.

### Nog open
- Play Console-review van de appicoon-fix-build afwachten; nieuwe release aanmaken in de Gesloten test - Alpha-track zodra de build klaar is.
- Week 2 van de weervoorspelling (31 aug - 6 sep) gaat automatisch live via de geplande herinnering op 30 aug.
- Vissen/vogels/recepten-vervolg voor Echo of Ancients (week 2-content: Golden Alligator Gar + Rainbow Patterned Shield Bug) zodra gebruiker die info heeft.
- Overige oude punten (RevenueCat afmaken) staan nog open, zie eerdere delen.

## 2026-08-22 (deel 50) — Call of Whales event verwijderd, Dolfijn niet meer voerbaar

**Aanleiding**: gebruiker meldde dat het Call of Whales-event vandaag (22 aug) is afgelopen en de Dolfijn niet meer gevoerd kan worden.

**Wijzigingen**:
- `src/data/event-meta.ts`: `BUNDLED_EVENT` (hardcoded Call of Whales-fallback) vervangen door een `NO_EVENT`-fallback ("Geen actief event" / "We laten het weten zodra het volgende event begint"), gebruikt zolang er geen `remote-content.json`-`event`-override actief is.
- `src/data/event-fish.ts`, `event-birds.ts`, `event-recipes.ts`: de gebundelde Call of Whales-content (`_RAW`-arrays) geleegd — conform de bestaande disclaimer op het events-scherm ("oude event-content is dan niet meer te behalen").
- `src/app/events.tsx`: lege-staat-tekst (NL+EN) + `ListEmptyComponent` toegevoegd aan de FlatList, zodat het scherm niet leeg/kapot oogt zolang er geen event loopt (insecten-tab had al een eigen disclaimer, dus geen aparte tekst nodig).
- `src/data/wild-animals.ts`: Dolfijn-note bijgewerkt naar hetzelfde patroon als Pinguïn/Maltezer ("tijdelijk dier van een afgelopen event, kan momenteel niet meer gevoerd worden, vriendschap blijft bijhoudbaar voor het geval het terugkeert").

Geverifieerd met `tsc --noEmit` (schoon) en Playwright-screenshots op web (homescreen-statuskaart, /events lege-staat, /wilde-dieren Dolfijn-note) — alles rendert zoals bedoeld, geen console-errors.

**Geen build/OTA-JS-only wijziging is dit niet** — dit raakt echte app-code (niet alleen `remote-content.json`), dus na de merge is een `eas update` nodig om live te gaan.

 — Pushmeldingen volledig opgezet + eerste build gedraaid, privacyverklaring bijgewerkt

**Pushmeldingen-setup samen doorlopen** (vervolg op deel 47, code stond al klaar): stap voor stap met gebruiker doorlopen —
1. Firebase-project `heartopedia-cadb3` aangemaakt, `google-services.json` ontvangen en verwerkt (`app.json` → `android.googleServicesFile`).
2. Service-account-key voor FCM V1 via `eas credentials` geüpload. **Veiligheidsincident onderweg**: gebruiker plakte per ongeluk de volledige inhoud van het geheime private-key-JSON-bestand in de chat (i.p.v. alleen het bestandspad te gebruiken). Behandeld als gecompromitteerd: geadviseerd de sleutel in te trekken via Google Cloud IAM en een nieuwe te genereren — gebruiker deed dit en uploadde de nieuwe sleutel daarna correct (alleen het pad, sleutel zelf nooit meer gedeeld).
3. Supabase-tabel `push_tokens` aangemaakt (SQL + RLS-policies uit `docs/push-notifications-setup.md`).
4. GitHub Actions-secrets `SUPABASE_URL`/`SUPABASE_SERVICE_ROLE_KEY` ingesteld.
5. **Bug gevonden vlak vóór de build**: `expo-notifications` stond niet in `app.json`'s `plugins`-array — nodig voor manifest/permissies, was per ongeluk vergeten in de oorspronkelijke deel-47-PR. Gefixt vóór de build.

**Eerste volledige productie-build gedraaid** (`eas build --profile production --platform android`) — onderweg twee kleine hobbels: (1) `eas build` faalde eerst met "expo config --json exited with non-zero code 1" omdat de nieuwe dependencies (`expo-notifications` e.d.) na een eerdere `git pull` nooit lokaal geïnstalleerd waren — opgelost met `npm install`; (2) gebruikers-pc crashte/herstartte tijdens het bouwen, lokale terminal-geschiedenis ging verloren — bevestigd via `eas build:list --platform android --limit 3` dat de cloud-build gewoon was doorgelopen en **finished** was (commit `91753c3`, exact de laatste stand inclusief de plugin-fix).

**Privacyverklaring bijgewerkt** (`docs/privacy-policy.html`, ook opnieuw gepubliceerd als Artifact op dezelfde bestaande link https://claude.ai/code/artifact/f70c2a59-1ef4-441c-aab0-670257df2744): nieuwe rij toegevoegd (NL+EN) over het anonieme pushtoken dat verzameld wordt zodra een gebruiker een meldingscategorie aanzet, plus Expo/Firebase als nieuwe derde partij in de "wie heeft toegang"-lijst. Gebruiker moet dit zelf nog checken/bijwerken in het **Data Safety-formulier** in Play Console — niet iets wat ik vanuit hier kan aanpassen.

### Nog open (oppakken volgende sessie)

- Bevestigen of de build door Play Console-review komt (app is nu in beoordeling).
- Na installatie: pushmeldingen end-to-end testen (categorie aanzetten, token verschijnt in Supabase-tabel, GitHub Action test-run bij een `remote-content.json`-wijziging).
- Gebruiker moet het Data Safety-formulier in Play Console zelf bijwerken voor de nieuwe pushmeldingen-dataverzameling.
- Overige oude punten (RevenueCat afmaken, productietoegang-status navragen) staan nog open, zie deel 47.

## 2026-08-22 (deel 48) — Bubbelweek 22-28 aug + zaterdag-bubbels-herinnering ingesteld

**Nieuwe sessie**, gestart met een nieuwe self-bind `send_later`-achtige wekelijkse Routine (`trig_01WXoz9oXiM2SEYXzfY8a1wA`, "Bubbels herinnering (zaterdag)"): elke zaterdag 07:00 UTC (09:00 NL-tijd) een berichtje in deze sessie om aan de bubbels te denken.

**Bubbelweek 22-28 aug verwerkt**: gebruiker leverde 15 hoofdeiland- + 4 Whalefall Canyon-coördinaten aan via de coordinate-picker-tool (herkend via de meegestuurde Artifact-URL, favicon/titel "Kaart-coördinaten-tool — Heartopedia"). **Kopieerfout ontdekt in de tool-export**: de 4 "Onder water"-punten hadden alsnog `underwater: false` staan (waarschijnlijk een niet-meegenomen toggle in de tool) — met de hand gecorrigeerd naar `true` vóór het verwerken, anders waren ze op de hoofdeilandkaart i.p.v. Whalefall Canyon beland. Richting-gebaseerde NL/EN-omschrijvingen gegenereerd (zelfde stijl als voorgaande weken, geen aannames over naamgegeven gebieden), met "bij locatie N" voor dicht-bij-elkaar-liggende clusters (via een quick Python-scriptje op afstand tussen punten, drempel ~12 op de 0-100-schaal).

`remote-content.json` → `bubbleWeek` bijgewerkt, `updatedAt` gezet. **Geen build/OTA nodig** — dit bestand wordt live opgehaald via de raw-GitHub-URL (zie deel 33). PR #42 aangemaakt en op gebruikersverzoek direct gemerged naar `main`.

**Nog open**: gebruiker spot-checkt de nieuwe bubbel-locaties nog zelf in-game (nog niet bevestigd).

## 2026-08-20 (deel 47) — Pushmeldingen gebouwd (code compleet, setup nog te doen)

**Aanleiding**: gebruiker vroeg de openstaande-puntenlijst op (pushmeldingen, RevenueCat, AdMob, productietoegang) — zie die lijst hieronder bij "Openstaande punten (stand 20 aug)". Koos ervoor om pushmeldingen nu op te pakken, met 4 gewenste soorten: Rainbow/meteorenregen-start, nieuwe-update-beschikbaar (mag gratis, voor iedereen), nieuw event, nieuwe code.

**Architectuurkeuzes (met gebruiker afgestemd via vragen)**:
- **Update-melding** → geen echte pushmelding, maar een **in-app update-banner** (`src/components/heartopia/update-banner.tsx`, via `expo-updates`' `checkForUpdateAsync`/`fetchUpdateAsync`/`reloadAsync`). Betrouwbaarder (geen backend nodig, werkt ook met pushmeldingen uit), en is precies de "pop-up met knop"-ervaring die gevraagd was. Zit in `_layout.tsx`, altijd actief, geen Premium nodig.
- **De andere 3 (Rainbow/meteor, event, codes)** → gebruiker wilde een melding **op het moment dat het live gaat**, niet met polling-vertraging. Daarom een **GitHub Action** (`.github/workflows/notify-content-changes.yml`) die bij elke push naar `main` die `remote-content.json` raakt een Node-script draait (`scripts/send-content-notifications.mjs`): vergelijkt vorige vs. huidige JSON (via `git show HEAD^:...`), detecteert "leeg → gevuld" (Rainbow/meteor net begonnen), nieuwe event-naam, of nieuwe code(s) in de array, en verstuurt dan meldingen via Expo's push-API naar alle geregistreerde tokens. Werkt dus **ongeacht of ik of gebruiker zelf** het JSON-bestand bijwerkt (ook bij een directe GitHub-webedit, sluit aan bij het "kan het zonder VS Code"-gesprek van eerder).

**Nieuw gebouwd**:
- `src/lib/push-notifications.ts`: permissie vragen, Expo push-token ophalen (`expo-notifications` + `expo-device`, beide toegevoegd), token opslaan/verwijderen in Supabase (`push_tokens`-tabel, nog aan te maken door gebruiker).
- `src/hooks/use-notifications.tsx`: per-categorie (`rainbow_meteor`/`event`/`codes`) aan/uit, lokaal + Supabase-gesynchroniseerd, herregistreert het token stil bij app-start als er al een categorie aanstond.
- `src/app/meldingen.tsx`: nieuw Meldingen-scherm (homescreen-tegel `href` van `null` naar `/meldingen` gezet) — update-banner-uitleg (altijd zichtbaar, gratis) bovenaan, de 3 categorie-toggles daaronder achter `PremiumLockedView` (bestaand slot-component hergebruikt, zelfde patroon als Dashboard/Cloud Save).
- `docs/push-notifications-setup.md`: nieuw, zelfde stijl als `admob-setup.md`/`revenuecat-setup.md` — wat ik al gedaan heb vs. wat de gebruiker zelf nog moet doen (Firebase-project + FCM V1 service-account-key + `eas credentials`, Supabase-tabel-SQL + RLS-policies, 2 GitHub Actions-secrets, nieuwe build).

**Getest**: `npx tsc --noEmit` schoon. `send-content-notifications.mjs` lokaal gedraaid tegen fixture-JSON's (leeg→gevuld/geen-wijziging/leegmaken-mag-niet-melden) — diff-logica klopt, geen crash bij een (bewust) foute Supabase-key (401 netjes afgevangen). YAML-syntax van de workflow gevalideerd. `expo start --web` + Playwright: Meldingen-scherm toont correct locked/unlocked, toggles werken, geen console-errors; homescherm/update-banner crasht niet (banner rendert simpelweg niks in dev/web, zoals verwacht).

**Nog niet end-to-end testbaar vanuit deze sandbox** — vereist een echt toestel, een Firebase-project, en een nieuwe build. Zie `docs/push-notifications-setup.md` voor de exacte vervolgstappen voor de gebruiker.

**Vereist een nieuwe build** (nieuwe native module `expo-notifications`), puur `eas update` is niet genoeg om dit zichtbaar/werkend te maken.

### Openstaande punten (stand 20 aug, gevraagd door gebruiker — zie ook boven)

- **RevenueCat/Premium**: code compleet, API-key nog leeg. Nog te doen: in-app product in Play Console, entitlement/offering in RevenueCat, key ophalen en aan mij geven, nieuwe build. Stappen in `docs/revenuecat-setup.md`.
- **AdMob**: Android grotendeels klaar (echte App-ID + banner-ad-unit-ID staan al in de code). iOS bewust uitgesteld (geen Apple Developer-account).
- **Productietoegang Play Store**: laatst bekende status (deel 32, 14 aug) — Gesloten test - Alpha, 12 testers 14 dagen nodig. Niet bevestigd of dit inmiddels rond is, navragen bij gebruiker.
- **Pushmeldingen**: zie dit deel — code klaar, setup (Firebase/Supabase/GitHub-secrets/build) nog te doen door gebruiker.
- Kleiner, bewust nog niet opgepakt: in-app "beoordeel deze app"-prompt, Tips & Tricks-tabblad in Premium (na lancering), iOS in het algemeen.
## 2026-08-20 (deel 46) — Correctie: Heart Set on the Sky is verborgen + nieuwe badge Cleanup Master

Gebruiker corrigeerde: "Heart Set on the Sky" (deel 43/44) hoort bij de **verborgen** prestaties, niet bij de normale — `hidden: true` gezet in `src/data/badges.ts`.

**Nieuwe verborgen badge "Cleanup Master"** (Ocean Cleanup-gerelateerd, jongen met waterpistool) aangeleverd als losse, al-uitgesneden badge-afbeelding — zelfde workflow als "Heart Set on the Sky": gevonden via `find /root/.claude/uploads`, met Pillow verkleind naar ~110×126px, opgeslagen als `assets/images/badges/cleanup-master.jpg`, geregistreerd in `src/constants/badge-icons.ts`, toegevoegd aan `src/data/badges.ts` als "Opruimmeester"/"Cleanup Master", `hidden: true`.

Getest via `expo start --web` + Playwright: beide badges tonen nu correct met eigen icoon bij Verborgen Prestaties. Geen console-errors, `npx tsc --noEmit` schoon. Puur JS/asset-wijziging, geen build nodig.
## 2026-08-20 (deel 45) — Bugfix: homescreen-teller miste Zwervende Eik/Fluoriet

Gebruiker meldde dat het missies-kaartje op het homescherm nog "0/11" toonde i.p.v. "0/13" na deel 41 (Zwervende Eik/Fluoriet-taken toegevoegd). Oorzaak: `src/data/missions-progress.ts` heeft een **eigen gedupliceerde kopie** van de `DAILY_KEYS`-lijst (los van de echte lijst in `src/app/missies.tsx`, puur voor de homescreen-teller) — die was niet meegewerkt bij deel 41. `d15`/`d16` toegevoegd aan die lijst. **Les: bij toekomstige missies-wijzigingen ook `missions-progress.ts` checken** — twee plekken met dezelfde sleutels, geen gedeelde bron. Getest via `expo start --web` + Playwright: teller toont nu correct 0/13. `npx tsc --noEmit` schoon. Puur JS-wijziging, geen build nodig.
## 2026-08-20 (deel 44) — Meteorenregen automatisch leeggemaakt (24u na start)

De ingeplande `send_later`-reminder uit deel 42 vuurde af om 18:00 NL-tijd: `meteorSpots` in `remote-content.json` teruggezet naar `[]` (24u na de start van het 19-augustus-meteorenregen-blok), `updatedAt` bijgewerkt. Zelfde automatische patroon als eerder bij `rainbowSpots`. Puur data-wijziging, geen build nodig.
## 2026-08-20 (deel 43) — Nieuwe badge: Heart Set on the Sky (met eigen icoon)

Gebruiker stuurde een screenshot van een nieuw behaalde badge (Hot Air Balloon-event). Toegevoegd aan `src/data/badges.ts`: "Hart Gezet op de Lucht"/"Heart Set on the Sky", `hidden: false` (staat gewoon bij de normale badges, niet bij Verborgen Prestaties). Eerst met `iconKey: null` + 🎈-emoji-fallback gedaan (geen los icoon-bestand, alleen een badge-screenshot in de chat i.p.v. een volledig Achievement-overzicht) — gebruiker stuurde daarna alsnog de losse, al uitgesneden badge-afbeelding (ovale vorm, precies zoals de bestaande icoontjes). Gevonden op schijf via `find /root/.claude/uploads` (chat-geüploade bestanden staan niet in de normale werkmap). Met Pillow (`pip install Pillow`, niet standaard aanwezig in deze sandbox) verkleind naar ~110×123px om bij de bestaande bestandsgroottes te passen (23KB → 4,6KB), opgeslagen als `assets/images/badges/heart-set-on-the-sky.jpg`, geregistreerd in `src/constants/badge-icons.ts`, en `iconKey` op de badge-entry gezet.

Getest via `expo start --web` + Playwright: badge verschijnt correct boven de "Verborgen Prestaties"-scheiding, nu met het echte hete-luchtballon-icoontje i.p.v. de emoji. Geen console-errors, `npx tsc --noEmit` schoon. Puur JS/asset-wijziging, geen build nodig.
## 2026-08-19 (deel 42) — Meteorenregen: ertsstukken blijven 24u hakbaar + auto-leegmaak ingepland

**Nieuwe disclaimer op de meteorenregen-tab** (`src/app/rainbow-meteor.tsx`, `meteorLingerNote`): ertsstukken blijven tot 24u na de meteorenregen hakbaar, dus de kaart blijft nog even bruikbaar na afloop van het event zelf. Getoond zodra er meteor-locaties zijn (`tab === 'meteor' && spots.length > 0`).

**Auto-leegmaak ingepland**: gisteravonds meteorenregen liep 18:00-00:00 (19 aug, zie deel 39/40) — de 24u-hakbaarheid loopt dus tot 20 aug 18:00 Nederlandse tijd (16:00 UTC). Een self-bind `send_later`-Routine (`trig_01NdUdpzRCVJ58yZjMxPhoKy`) ingepland op dat tijdstip om `meteorSpots` in `remote-content.json` weer leeg te maken — zelfde patroon als eerder bij `rainbowSpots` (deel 35). Bij het afvuren: JSON leegmaken, committen/pushen/PR/mergen, sessielog bijwerken, en de gebruiker de eas update-kopieercode geven (nieuwe staande afspraak, zie hieronder).

**Nieuwe staande afspraak**: gebruiker wil dat ik voortaan **altijd automatisch** de `git pull` + `eas update`-kopieercode geef zodra er een terminal-actie nodig is na een merge — niet meer pas na een expliciete vraag.

Getest via `expo start --web` + Playwright: disclaimer-tekst toont correct boven de kaart. `npx tsc --noEmit` schoon. Puur JS-wijziging, geen build nodig.
## 2026-08-19 (deel 41) — 2 nieuwe missies-taakjes

**Missies → Dagelijks**: "Zwervende Eik hakken" en "Fluoriet hakken" toegevoegd als losse taken (`d15`/`d16` in `src/app/missies.tsx`), naast de bestaande dagelijkse-plots-info op het homescreen.
**Missies → Wekelijks**: "Codes checken" toegevoegd (`w4`).

Puur een uitbreiding van de bestaande `DAILY`/`WEEKLY`-lijsten — reset-logica (`DAILY_KEYS`/`WEEKLY_KEYS`) leest deze automatisch mee, geen aparte wiring nodig. Getest via `expo start --web` + Playwright: beide taken tonen correct in de juiste tab, tellers kloppen (0/13 dagelijks). Geen console-errors, `npx tsc --noEmit` schoon. Puur JS-wijziging, geen build nodig.

## 2026-08-19 (deel 40) — Meteorenregen-kaartlocaties + Doris blijkt breder aanwezig dan gedacht

**Meteorenregen-kaartlocaties eindelijk aangeleverd** (stond al sinds deel 32/33 open): gebruiker gebruikte de coordinate-picker-tool (opnieuw als Artifact gepubliceerd, favicon 🗺️), 10 punten. Punt 5 bleek Doris te zijn — **correctie van gebruiker**: Doris is **niet** Rainbow-exclusief zoals eerder aangenomen (deel 34), ze is ook aanwezig tijdens regen en meteorenregen. **Tweede correctie, vlak daarna**: ik nam eerst verkeerd aan dat deze 10 punten dus op de Whalefall Canyon-kaart stonden (omdat Doris er eerder alleen dáár stond) — gebruiker corrigeerde dit meteen: **meteorenregen komt alleen aan land voor**, Whalefall Canyon hoort uitsluitend bij de Rainbow- en Bubbels-tab. Doris staat tijdens meteorenregen dus gewoon als losse pin op de hoofdeilandkaart, niet in Whalefall.

**Schema + code aangepast** (`meteorSpots` had tot nu toe geen `isDoris`-ondersteuning, alleen `rainbowSpots`):
- `src/lib/remote-content.ts`: `RemoteRainbowSpot` hernoemd naar `RemoteEventSpot` (generieker, nu door zowel `rainbowSpots` als `meteorSpots` gebruikt) — beide ondersteunen `underwater` + optioneel `isDoris`, maar bij `meteorSpots` moet `underwater` altijd `false` blijven (wordt genegeerd als het toch op `true` staat).
- `src/data/meteor-spots.ts`: herschreven naar hetzelfde patroon als `rainbow-spots.ts`.
- `src/app/rainbow-meteor.tsx`: Doris-icoon (👧 i.p.v. ☄️) werkt nu op alle tabs op basis van `spot.isDoris`, maar de Whalefall Canyon-subkaart + de bijbehorende disclaimer blijven bewust **hardcoded `tab === 'rainbow'`-only** — expliciet zo gehouden na de correctie, niet data-gedreven, want meteorenregen mag nooit een onderwater-kaart tonen. Doris-tekst verwijst niet meer naar een hard tijdvenster (klopte toch niet meer nu het om meerdere gebeurtenissen gaat) — verwijst i.p.v. daarvan naar de weekweer-tijdsblokken op het homescreen (zie deel 39).
- `docs/remote-content.md` bijgewerkt met het nieuwe schema en de underwater-regel voor `meteorSpots`.

**Data ingevuld**: `remote-content.json` → `meteorSpots` met 10 hoofdeiland-locaties (`underwater: false`), nummer 5 = Doris (`isDoris: true`). Beschrijvingen zijn nog generiek ("Locatie N"/"Location N") — gebruiker had zelf geen omschrijvingen ingevuld in de tool, kan later aangevuld worden.

Getest via `expo start --web` + Playwright met gemockte `remote-content.json`. **Les voor mezelf**: niet aannemen dat "Doris = altijd Whalefall Canyon" blijft gelden zodra een eerder vastgelegd feit (deel 34) door de gebruiker wordt uitgebreid — een uitbreiding van "wanneer" (nu ook regen/meteor) zegt niets over "waar", dat apart navragen/laten bevestigen i.p.v. de oude locatie-aanname door te trekken.

**Puur JSON+JS-wijziging, geen build nodig.**

## 2026-08-19 (deel 39) — Weekweer: tijdsblokken per bijzonderheid

**Nieuwe wens**: gebruiker wees erop dat het spel vier vaste 6-uursblokken kent (06-12, 12-18, 18-00, 00-06) en wilde dat de weekweer-kaart op het homescherm ook laat zien *wanneer* een bijzonderheid precies begint/eindigt (bv. 19 aug: regen 00:00-06:00, meteorenregen 18:00-00:00) — zodat spelers dat niet per se in het spel zelf hoeven te checken.

**Schema uitgebreid, met terugwaartse compatibiliteit**: `weekForecast[].kinds` accepteerde tot nu toe alleen kale strings (`"rain"`). Elk element mag nu ook een object zijn: `{ "kind": "rain", "block": "00-06" }` — `block` is optioneel, dus dagen waarvan het tijdstip nog niet bekend is blijven gewoon kale strings tonen (geen tijd erbij, huidig gedrag). Aangepast: `src/lib/remote-content.ts` (nieuw `WeekForecastBlock`-type + `RemoteWeekForecastSlot`), `src/data/week-forecast.ts` (nieuwe `slots`-structuur i.p.v. losse `kinds`/`emoji`-arrays, met `blockLabel` zoals "00:00–06:00"), `src/app/(tabs)/index.tsx` (toont het tijdsblok als klein tekstje onder elk icoon in de uitgeklapte weekweer-rij). `docs/remote-content.md` bijgewerkt met het nieuwe schema + voorbeeld.

**Data ingevuld**: `remote-content.json` → 19 augustus nu met `block: "00-06"` (regen) en `block: "18-00"` (meteorenregen), zoals gebruiker aangaf. De overige dagen (10-23 aug) hebben nog geen tijdsblok — dat kan later aangevuld worden zodra bekend, geen actie vereist om ze te laten werken.

Getest via `expo start --web` + Playwright met `page.route()`-mock van `remote-content.json` (vaste aanpak in deze sandbox, zie eerdere delen) — "Vandaag" toont nu correct 🌧️ 00:00–06:00 en ☄️ 18:00–00:00 onder elkaar, andere dagen tonen gewoon het icoon zonder tijd. Geen console-errors, `npx tsc --noEmit` schoon.

**Puur JSON+JS-wijziging, geen build nodig** — normale OTA-flow (`git pull` + `eas update`) volstaat.

**Update dezelfde dag**: gebruiker leverde ook de tijdsblokken voor donderdag (20 aug: hittegolf, 06:00-18:00 = twee blokken `06-12`+`12-18`) en vrijdag (21 aug: regen, `12-18`) aan. Bewust alleen bij de "speciale" soorten (hittegolf/regen/regenboog/meteor) tijd toevoegen — bij normaal/warme-zon-dagen hoeft dat niet, aldus gebruiker. Zelfde patroon herhalen bij toekomstige dagen: alleen tijd vragen/invullen voor die vier soorten.

## 2026-08-17 (deel 38) — Nieuwe catalogus: Puzzels & Boeken (Other Collections)

**Nieuwe wens**: gebruiker wilde een catalogus voor de "Puzzel en boeken"-verzameling. Online bronnen gaven wel een community-lijst van ~80 puzzelnamen (gamingonphone.com, zonder rarity/prijs) maar niets bruikbaars voor boeken — bewust niet gegokt, gebruiker heeft in plaats daarvan zelf screenshots gestuurd van de in-game "Other Collections"-tab (onderdeel van het Collection Book). Bleek uiteindelijk **110 puzzels + 40 boeken** te bevatten (dus meer dan de externe schatting) — alleen naam + afbeelding zichtbaar in die tab, geen prijs/rarity/verkrijgmethode, en dat is expliciet akkoord bevonden door gebruiker ("naam + afbeelding is voldoende").

**Nieuw gebouwd** (afwijkt bewust van het bestaande `HobbyListScreen`-patroon, want geen level/rarity/sterren-mechaniek van toepassing — puzzels/boeken zijn gewoon wel-of-niet-verzameld):
- `src/data/collections.ts`: `usePuzzles()`/`useBooks()`, platte naam-lijst (altijd Engels, spel is niet gelokaliseerd) + vast emoji per categorie (🧩/📖). Eén boektitel ("Fascinating Psychological") leek afgekapt in de screenshot door kaartbreedte — zo overgenomen met een code-comment erbij, niet zelf aangevuld.
- `src/components/heartopia/collection-list-screen.tsx`: nieuw gedeeld component, geïnspireerd op `badges.tsx` (simpele "verzameld"-toggle met vinkje-overlay, AsyncStorage) maar met `ScreenHeader`'s ingebouwde tabs (Puzzels/Boeken) + een zoekbalk, net als `HobbyListScreen`. Bewust **niet** toegevoegd aan `catalog-progress.ts`/het premium-dashboard — zelfde reden waarom Badges daar ook niet in zit (geen sterren-mechaniek om te tellen).
- `src/app/puzzels-boeken.tsx`: nieuw scherm, gekoppeld in `(tabs)/index.tsx` onder de "Spel"-sectie (naast Badges/Codes).

Getest via `expo start --web` + een los Playwright-scriptje (`/opt/node22/lib/node_modules/playwright`, chromium-executable zat op `/opt/pw-browsers/chromium-1194/chrome-linux/chrome` — pad iets anders dan verwacht, voortaan even `find /opt/pw-browsers` checken i.p.v. `/opt/pw-browsers/chromium/...` aannemen). Beide tabs, zoeken en de verzameld-toggle werkten correct, geen console-errors.

### Nog open (oppakken volgende sessie)

- Als de gebruiker ooit meer info per puzzel/boek wil (prijs, hoe verkrijg je het, rarity) — nu bewust weggelaten, alleen naam+afbeelding zoals besproken.
- De afgekapte boektitel "Fascinating Psychological" — volledige titel navragen als het opvalt in-game.

## 2026-08-17 (deel 37) — OTA-build afgerond, eas update gepusht (na 1 mislukte poging door verouderde checkout)

**OTA-build**: gebruiker heeft de laatste volledige build (met `expo-updates` erin) succesvol gedraaid. Advies gegeven: gewoon uploaden naar Play Console, ook al zit waarschijnlijk niet al het werk van ná de OTA-PR (#19) erin — dat hoeft niet via een nieuwe build, want deze build heeft de OTA-runtime al. In plaats daarvan: `eas update --channel production --message "..."` gebruiken om de rest (alle verkoopprijs-per-ster-werk, de Rainbow-leegmaak-fix) alsnog te pushen.

**Eerste `eas update`-poging bleek onvolledig**: gebruiker draaide het commando, maar het gepubliceerde "Commit"-veld op het EAS-dashboard toonde `406a8e5` — 4 commits achter `main` (miste `42d4385`/`48ab5b2`: Insecten/Vogels/Recepten/Tuinieren/Beeldhouwen/Bloemen/schelpenprijzen, en 2 sessielog-commits). Lokale checkout stond dus niet op de laatste `main` toen `eas update` draaide — zelfde valkuil als de build-commit-hash-les uit deel 32. Gecorrigeerd met `git pull origin main` (fast-forward `406a8e5..c5a54d8`) gevolgd door een herhaalde `eas update --channel production --message "Verkoopprijzen per ster (alle catalogi) + Rainbow-fix"`. Tweede poging bevestigd correct: Commit `c5a54d86...` (= huidige `main`-HEAD), gepubliceerd voor zowel iOS als Android, runtime versions ongewijzigd (compatibel met de geïnstalleerde build). **Les voor volgende OTA-pushes: na `eas update` altijd het "Commit"-veld in de output vergelijken met `git log -1` vóórdat je verdergaat — niet aannemen dat de checkout up-to-date was.**

**Vanaf hier**: bij een nieuwe/volgende sessie altijd eerst dit sessielog lezen (staat ook in `AGENTS.md`) voor volledige context — deze sessie was erg lang (bubbelweek t/m verkoopprijzen), zie deel 33 t/m 37 hierboven voor het volledige verloop.

## 2026-08-17 (deel 36) — Verkoopprijs-per-ster afgerond via community Google Sheets-tracker

**Vervolg op deel 35**: gebruiker wees op `heartodex.com` als extra bron — bleek domeinbreed 403-geblokkeerd voor WebFetch (elke pagina geprobeerd, ook losse soortpagina's). Vervolgens wees gebruiker een **gepubliceerde Google Sheet** aan ("Heartopia Price List with Guides" door AthenaMM e.a.) — de `htmlview`-link zelf is JS-only en levert alleen de titel, maar de **gviz CSV-export werkt wel**: `https://docs.google.com/spreadsheets/d/{ID}/gviz/tq?tqx=out:csv&gid={GID}` (waar `export?format=csv/html` juist 401 gaf — onthouden voor een volgende keer met dit soort bronnen). Het `gid`-nummer per tabblad is niet programmatisch te achterhalen (Google Sheets-tabnavigatie is JS-only) — gebruiker moest zelf per tabblad de URL uit de browser kopiëren.

Hiermee alsnog afgerond, met het `sellPriceByStar`-veld uit deel 35:
- **Insecten**: 64/64, **Vogels**: 46/46, **Recepten**: 43/45, **Tuinieren (Gewassen)**: 13/13, **Beeldhouwen (Zand)**: 14/14, **Bloemen**: 13/14.
- **Sneeuwsculpturen**: geen match — de tracker heeft compleet andere (personage-thema) ontwerpen dan onze bestaande 4, bewust op `null` gelaten i.p.v. gokken.
- **Bonus**: dezelfde tracker had ook een Ocean Cleanup-schelpen-tabblad — 12 eerder onbekende schelpen (`gold: null`) aangevuld met goud/tokens/tijdvenster. Bronvermelding in de UI aangepast van "eigen screenshots" naar "eigen screenshots + community-tracker".
- Opgeruimd: het oude platte `sellPrice: string`-veld bij Beeldhouwen (bv. "140 🪙") is verwijderd — overbodig en op punten net iets anders dan de nieuwe precieze data.

**Les over naam-matching bij dit soort bulk-imports**: bij twijfelgevallen (bv. "Cheese Shrimp Stuffed Crab" vs bron "Cheese Crayfish Stuffed Crab Claws", ander ingrediënt) bewust op `null` gelaten i.p.v. giswerk — zelfde voorzichtige aanpak als bij Vissen (Blue Ero Crayfish, Seabream). Voor het herkennen van AM/PM-tijdnotatie-eigenaardigheden in dit soort community-bronnen (bv. "6:00PM-12:00PM" dat eigenlijk middernacht betekent, geen 12:00 's middags): cross-refereren tegen al bekende, al-juist-vertaalde tijden in de bestaande data om de bron-conventie te ontcijferen, niet blind omrekenen.

### Nog open (oppakken volgende sessie)

- **Sneeuwsculpturen-verkoopprijzen**: nog steeds onbekend, geen bron gevonden. Alleen oppakken als gebruiker zelf data aanlevert.
- Verder zelfde open punten als deel 35 (OTA-build, meteorenregen-kaartlocaties, oude losse punten uit deel 32/33).

## 2026-08-17 (deel 35) — OTA-opzet, Rainbow niet-permanent-correctie, verkoopprijs-per-ster (alleen Vissen)

**OTA (EAS Update) opgezet**: `expo-updates` toegevoegd, `runtimeVersion.policy: "fingerprint"` (herberekent automatisch bij native wijzigingen — lost het eerder besproken "vergeet niet de runtimeVersion op te hogen"-risico grotendeels op), `updates.url` naar het bestaande EAS-project, `channel` per build-profiel in `eas.json`. Geen JS-wijzigingen nodig (checkt standaard bij opstarten). **Nog 1x een volledige build nodig** om deze runtime in de geïnstalleerde app te krijgen — kon ik niet zelf draaien (geen EAS-login in de sandbox), gebruiker moet dit zelf doen. Daarna: `eas update --channel production --message "..."` voor toekomstige JS-only wijzigingen, ook door gebruiker zelf te draaien (ik geef steeds het precieze commando).

**Rainbow-event correctie**: gebruiker corrigeerde eerdere aanname dat de Whalefall Canyon-boeketten/Doris "permanent" zijn — kloppen niet, horen bij hetzelfde 12:00-18:00 (die dag) Rainbow-venster als de rest. Disclaimer-/Doris-tekst en documentatie gecorrigeerd. Ook een goede les gebleken over remote-content-tijdgebonden-data: `rainbowSpots` moet na afloop van een Rainbow-moment weer geleegd worden (via een self-bind `send_later`-Routine ingepland en correct afgevuurd om 18:00 — tijd tussentijds nog gecorrigeerd van 06:00 naar 18:00 toen gebruiker het eigenlijke tijdvenster preciseerde).

**Verkoopprijs per ster (1★-5★) — nieuwe wens, deels ingevuld**: gebruiker wil dit voor alle catalogi (Vissen, Insecten, Vogels, Recepten, Beeldhouwen, Tuinieren — 293 items totaal). Nieuw `sellPriceByStar`-veld ((number|null)[] | null) op `HobbyItem`, getoond als detailregel zoals de bestaande schelpen-prijzen in Ocean Cleanup. **Vissen volledig gedaan**: 83/85 soorten gematcht tegen `heartopia.life/database/fish-prices` (goede, betrouwbare bron met exacte namen), 2 bewust op `null` (Blue Ero Crayfish, Seabream — geen zekere match). **Insecten: geen betrouwbare bron gevonden** — `heartopia.life/database/insects/` heeft geen prijzen, `heartopia.gg/bugs` en `heartopia.live/en/bugs/` zijn JS-only/403-geblokkeerd, en één bron (`heartopiaguide.com`) gaf prijzen met namen die niet overeenkwamen met de insecten in de app (vermoedelijk verkeerde/verzonnen data) — genegeerd. Gebruiker koos expliciet: **niet verder zoeken, onzekere categorieën overslaan** i.p.v. te blijven proberen of zelf data aan te leveren. Insecten/Vogels/Recepten/Beeldhouwen/Tuinieren daarom bewust **niet** aangepast (geen leeg/overal-"nog niet bevestigd"-veld toegevoegd — dat oogt als een kapotte functie).

### Nog open (oppakken volgende sessie)

- **Verkoopprijs per ster voor Insecten/Vogels/Recepten/Beeldhouwen/Tuinieren** — nog te doen zodra er een betrouwbare bron gevonden wordt, of de gebruiker de data zelf aanlevert (screenshots, zoals eerder bij kaarten/codes). Niet zomaar hervatten met nieuwe scrape-pogingen zonder dat te vragen — gebruiker koos expliciet voor "niet verder zoeken" deze keer.
- **OTA**: gebruiker moet nog de laatste volledige build draaien + uploaden. Daarna eerste `eas update` samen testen.
- Meteorenregen-kaartlocaties nog steeds niet aangeleverd.
- Overige oude punten (pushmeldingen-backend, RevenueCat afmaken, productietoegang, Discord-links) staan nog open.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide` (branch `claude/bubbles-kaart-tool-6t1xij`, telkens vers vanaf `main` herbouwd en direct gemerged na elke PR — doorlopende merge-toestemming van gebruiker).

## 2026-08-17 (deel 34) — Missies/Bubbels-autoreset-bug, Rainbow Whalefall+Doris, EAS-abonnement heroverwegen

**Missies/Bubbels: echte reset-bug gevonden en gefixt**. Tester meldde dat dailies niet reset om 06:00. Root cause: de "Reset: elke dag om 06:00"-tekst was puur decoratief — er was **geen enkele reset-logica**, en Missies had zelfs geen handmatige resetknop (Bubbels wel). Gefixt: bij het openen van Missies wordt nu gecheckt of de speeldag- (06:00) of speelweek-grens (zaterdag 06:00) verstreken is sinds de laatste keer, en dan worden alleen de bijbehorende vinkjes geleegd (dagelijks + eigen taken, of wekelijks + winkels). Handmatige "Alles resetten"-knop toegevoegd per tab. Gebruiker vroeg vervolgens terecht te bevestigen of Bubbels' wekelijkse reset ook automatisch ging — bleek dezelfde bug: alleen een handmatige knop. Ook daar automatische reset toegevoegd. De reset-berekening stond dubbel gedefinieerd — verplaatst naar gedeeld `src/lib/reset-schedule.ts` (`currentDailyResetKey`/`currentWeeklyResetKey`), door beide schermen gebruikt. **Les: als een UI-tekst een automatisch gedrag claimt ("reset om X"), controleer of dat gedrag ook echt gecodeerd is — niet aannemen.**

**Codes-scherm opgeschoond**: 2 verlopen codes (`2026summerlights`, `p3m7r5q9k2`, verlopen 31 juli) verwijderd uit `remote-content.json` én de bundel-fallback. "Laatst gecontroleerd"-tekst was hardcoded ("12 augustus 2026") — nu dynamisch, leest `remote-content.json`'s `updatedAt` via `Intl.DateTimeFormat`. "Codes wijzigen regelmatig"-disclaimerbox verwijderd op verzoek. Twee nieuwe codes onderweg verwerkt (`aughatogift`, `a7m4q9r3k6n2`) — beide **al live** gezet omdat codes sinds gisteren uit remote content komen, geen build nodig.

**Rainbow-kaart uitgebreid** (coordinate-picker-tool opnieuw gebruikt, artifact-URL blijft hetzelfde bij een redeploy binnen dezelfde sessie):
- 2 hoofdeiland-locaties verwerkt.
- **Whalefall Canyon toegevoegd** aan de Rainbow-tab (net als bij Bubbels: tweede kaart, `underwater`-veld — nieuw `RemoteRainbowSpot`-type i.p.v. de generieke `RemoteMapSpot`, want Doris hoort niet bij `meteorSpots`/`bubbleWeek`). 4 boeketplekken: van de 4 kan een speler er maar 1 daadwerkelijk pakken (verschilt per speler), disclaimer toegevoegd. Dit is **permanent**, niet gebonden aan of het Rainbow-event actief is.
- **Doris (NPC)** toegevoegd: nieuw `isDoris`-veld, eigen icoon (👧 — geen exacte "roze haar"-emoji beschikbaar in de standaardset, haarkleur-modifiers zijn beperkt tot rood/krullend/wit/kaal). Ze staat alleen bij Whalefall Canyon (gebruiker checkte dit na en bevestigde: niet op het hoofdeiland, dus geen verdere actie nodig daar).
- **Reminder-tekstje toegevoegd**: het boeket bij de eigen brievenbus staat er ook altijd, maar niet als pin (huisplek verschilt per speler) — puur als tekst.
- 🌈 als pin-icoon i.p.v. kale nummers op de Rainbow-tab (Meteorenregen-tab ongewijzigd, geen icoon).
- Getest via `expo start --web` + Playwright met `page.route()`-mock van `remote-content.json` (nodig omdat de sandbox de echte raw-GitHub-URL niet kan bereiken) — nu de vaste aanpak voor het testen van remote-content-afhankelijke schermen.

**coordinate-picker-tool.html-bugfix**: de JSON-kopieerknop deed niets — `navigator.clipboard.writeText()` gooide een onafgehandelde rejection in de gesandboxde Artifact-iframe (geen `clipboard-write`-permissie). Gebruiker had het handmatig gekopieerd als workaround. Fix: `try`/`catch` met fallback naar tekst selecteren + `execCommand('copy')`, en bij falen daarvan een duidelijke "druk zelf Ctrl+C"-melding. Bevestigd getest met Clipboard-API geforceerd geblokkeerd.

**Urgente build**: gebruiker startte een productie-build met nog maar 20 min tot het Rainbow-event begon, omdat de Whalefall/Doris-coördinaten al in `remote-content.json` stonden maar de **oude, nog-niet-herbouwde app** ze verkeerd zou tonen (op de hoofdeiland-kaart, op de verkeerde plek — want de code om onderwater-plekken te filteren/apart te tonen zat pas in de wijzigingen van vandaag). Belangrijke nuance om te onthouden: bij `remote-content.json`-wijzigingen die een **nieuw veld** gebruiken (zoals `underwater`/`isDoris` hier), is het niet genoeg dat de data "live" is — de al-geïnstalleerde app moet ook de code hebben om dat nieuwe veld te snappen, anders toont hij het fout i.p.v. helemaal niet.

**EAS-abonnement — heroverwegen na OTA**: gebruiker vroeg of ze na de OTA-opzet (minder builds nodig) kan terugschakelen naar het gratis EAS-plan. Advies gegeven: **nog niet meteen** — builds worden niet 0 (native dependency-upgrades, `app.json`-wijzigingen, en Play Store's periodieke Android-target-API-eisen blijven builds vereisen), en juist vandaag liet zien wat de Starter-prioriteit waard is bij tijdsdruk (geen 90+ min gratis-wachtrij). Voorstel: een maand aankijken hoe vaak er na OTA nog een échte build nodig is, dan pas beslissen. Downgraden kan altijd, geen vaste looptijd.

### Nog open (oppakken volgende sessie)

- **OTA-opzet** — nog steeds de hoofdtaak, was voor "vandaag" gepland maar de tijd ging op aan de reset-bug + Rainbow-uitbreiding + de urgente build. `expo-updates` toevoegen, `runtimeVersion`-policy + `updates.url` in `app.json`, kanaal in `eas.json`, één laatste volledige build.
- EAS-abonnement: na ~1 maand OTA-gebruik heroverwegen of Starter nog nodig is (zie hierboven) — niet nu al downgraden.
- Meteorenregen-kaartlocaties: nog steeds niet aangeleverd (rainbow wel, meteor nog niet).
- Overige oude punten (pushmeldingen-backend, RevenueCat afmaken, productietoegang, Discord-links invullen) staan nog open, zie deel 32/33.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide` (branch `claude/bubbles-kaart-tool-6t1xij`, telkens vers vanaf `main` herbouwd en direct gemerged na elke PR — gebruiker gaf expliciet doorlopende merge-toestemming, dus niet meer per PR gevraagd).

## 2026-08-16 (deel 33) — Bubbelweek 15-21 aug, catalogus-filters, codes naar remote content, OTA-plan voor morgen

**Bubbels-kaart (deel 27-tool gebruikt)**: gebruiker mat de nieuwe week (15-21 aug 2026) zelf tegen de échte app-kaarten met `docs/coordinate-picker-tool.html` (opnieuw als Artifact gepubliceerd, oude sessie-link niet meer bruikbaar vanuit een nieuwe sessie). 15 hoofdeiland- + 4 Whalefall Canyon-coördinaten verwerkt in `remote-content.json` → `bubbleWeek`, met richting-gebaseerde omschrijvingen (geen aannames over naamgegeven gebieden zoals "Onsen Berg" — die kennis had ik niet voor deze specifieke plekken). Bubbels-disclaimer-tekst op verzoek aangepast: "wisselen elke zaterdag om 6:00" → alleen "elke zaterdag" (update-moment hangt af van wanneer gebruiker het aanlevert, niet strikt aan de in-game reset-tijd gekoppeld).

**Belangrijke correctie over builds**: eerst per ongeluk gezegd dat een pure tekst-wijziging "geen build nodig" had — dat klopte niet. Gecheckt: dit project heeft **geen** `expo-updates`/OTA (geen dependency, geen `updates`-blok in `app.json`). Dus élke wijziging buiten `remote-content.json` (alle `.tsx`/`.ts`-code) zit vast in de JS-bundle en vereist een nieuwe EAS-build + herinstallatie om zichtbaar te worden. Alleen `remote-content.json` wordt live opgehaald (`src/lib/remote-content.ts`, raw GitHub-URL naar `main`) en heeft dus nooit een build nodig.

**Nieuwe catalogus-filters** (`src/components/heartopia/hobby-list-screen.tsx`, gedeeld door Vissen/Vogels/Insecten/Koken/Beeldhouwen/Tuinieren, + los in de schelpencatalogus van `src/app/ocean-cleanup.tsx`): filter-chips voor "nog te ontdekken" (0 sterren), "nog geen 5★" (1-4 sterren), losse **1★/2★/3★/4★/5★**-knoppen (exact op dat aantal sterren, na feedback — eerst één "Mijn sterren (1-5)"-knop met oplopend sorteren, bleek niet wat gebruiker bedoelde), en "nog geen mastery". Bewust **niet** toegepast op Huisdieren (honden/katten) — die gebruiken vriendschapsniveaus, geen ster-systeem. Onderweg een echte layout-bug gevonden en gefixt: op een echt toestel werd "🏆 Nog geen mastery" afgekapt tot "🏆 Nog geen" (chip kon krimpen i.p.v. als geheel wrappen in de flex-rij) — opgelost met `flexShrink: 0` op de chip-stijl. Getest via `expo start --web` + een los Playwright-scriptje tegen de globaal geïnstalleerde `playwright`-package (`/opt/node22/lib/node_modules/playwright`, `chromium-cli` bleek niet beschikbaar in deze sandbox) — voortaan de aanpak als er geen project-eigen run-skill is voor dit soort visuele verificatie.

**Gift codes verhuisd naar remote content**: nieuwe code `aughatogift` (uit officiële Heartopia-tweet, Discord #redeem-codes) was aanleiding voor een bredere fix — gebruiker vroeg terecht of dit soort kleine content-toevoegingen niet zonder build kon. `src/data/codes.ts` haalt nu `payload.codes` op uit `remote-content.json` (nieuw `RemoteCode`-type in `src/lib/remote-content.ts`), met de bestaande lijst als bundel-fallback — zelfde patroon as bubbels/rainbow/meteor. Na de eerstvolgende build: nieuwe/verlopen codes verwerken kan voortaan puur via `remote-content.json`, geen build meer nodig. `docs/remote-content.md` bijgewerkt met het nieuwe schema-veld.

**Weekweer 17-23 aug 2026** ingevuld in `weekForecast`: ma regenboog, di regen, wo regen+meteor, do hittegolf, vr regen, za+zo normaal.

**EAS-build-perikelen**: gratis EAS-plan bleek voor deze maand op (reset 1 sep) — gebruiker is geüpgraded naar **Starter ($19/mnd, ±$45 build-credit → ±45 builds/maand op medium worker, hoge prioriteit i.p.v. lange gratis-wachtrij)**. Bij de eerstvolgende build verscheen de standaard "Expo Go"-waarschuwing (geen `expo-dev-client` in het project) — bevestigd dat dit puur informatief is en de production-build niet blokkeert.

**OTA (EAS Update) — besproken, nog niet gebouwd**: gebruiker wil hier **morgen** mee starten (`expo-updates` toevoegen, `runtimeVersion`-policy + `updates.url` in `app.json`, kanaal in `eas.json`, één laatste volledige build, daarna `eas update` voor JS-only wijzigingen). Expliciete afspraak: **ik geef voortaan bij elke wijziging aan of het via OTA (`eas update`) of een volledige build moet** — vuistregel: nieuwe/gewijzigde native dependency of `app.json`-wijziging → build; alles in `src/**`/`remote-content.json` → OTA. **Extra aandachtspunt voor mezelf, elke sessie herhalen zolang OTA relevant is**: runtimeVersion moet omhoog bij een build met nieuwe/gewijzigde native code (RevenueCat, AdMob, straks `expo-updates` zelf) — vergeet ik dat te noemen, kan een OTA-update naar een incompatibele installatie gepusht worden en crashen. Bij twijfel over build-vs-OTA of runtimeVersion-impact: expliciet benoemen, niet aannemen.

**Marketing-routine**: dagelijkse Reddit-post-Routine ingesteld (18:00, self-bind op deze sessie) die rouleert door bubbel-updates/tips/community-vragen/codes en checkt op nieuwe content in `remote-content.json`/`codes.ts`. Discord-introductietekst (NL+EN) geschreven voor de tester-werving, met placeholder-velden voor de Google Group- en opt-in-link (zelf niet ingevuld — geen URL's verzinnen). Bevestigd: bij een Gesloten-testtrack via Google Group moet een nieuwe tester éérst lid worden van de Group, dán pas de opt-in-link gebruiken, pas dan werkt de Play Store-downloadlink.

**Zwervende Eik/Fluoriet-plot: resettijd bevestigd**. Gebruiker bevestigde dat deze plot, net als de missies, om **06:00 servertijd** verspringt (moment waarop de nieuwe in-game-dag begint) — stond nog nergens vastgelegd. `dailyPlotsCalendar` in `remote-content.json` was al voor de hele maand augustus (t/m 31 aug) vooraf ingevuld uit een in-game-kalenderafbeelding in een eerdere sessie; 17 augustus (Plot 3 / Plot 7) klopte al en hoefde niet aangepast. Bewust geen tekstregel in de UI toegevoegd — het homescreen-kaartje is eerder expliciet naar "icoon + waarde, geen apart label" herstijld (zie deel-geschiedenis), dus dit blijft puur een vastgelegd feit voor toekomstige sessies, geen zichtbare wijziging.

### Nog open (oppakken volgende sessie)

- **OTA-opzet afmaken** (zie hierboven) — dit is de hoofdtaak voor morgen.
- Gebruiker moet zelf de nieuwe build (met bubbelweek/catalogus-filters/codes-migratie erin) afronden en uploaden naar Play Console.
- Rainbow/meteor-kaartlocaties: wachten op screenshots van gebruiker (event moet actief zijn).
- Discord-post: gebruiker moet zelf de Google Group-link en opt-in-link invullen vóór het posten.
- Overige oude punten (pushmeldingen-backend, RevenueCat afmaken, productietoegang) staan nog steeds open, zie deel 32 — niet dit deel geraakt.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide` (branch `claude/bubbles-kaart-tool-6t1xij`, telkens vers vanaf `main` herbouwd en direct gemerged na elke PR).

## 2026-08-14 (deel 32) — Kaart-zoom, item-namen altijd Engels, RevenueCat-opzet, wilde-dierenkaart

**Kaart-zoom**: `PinMap` (bubbels/rainbow/meteor) opent nu volledig-scherm met pinch-zoom bij tikken op de kaart, met sluitknop. Pins blijven aanklikbaar.

**Zeven kleine fixes in één ronde**: Pinguïn kreeg een "tijdelijk event-dier, niet meer voerbaar"-note (net als Dolfijn/Maltezer). Reset-tijd in Missies van 7:00 naar 06:00 (servertijd) gecorrigeerd. Explore-tabblad (onaangeraakte Expo-boilerplate) volledig verwijderd. Advertentiebanner-overlap opgelost door elk niet-tab-scherm bottom-padding te geven in `_layout.tsx` (root-oorzaak: geen enkel scherm reserveerde ruimte voor de los-zwevende banner). Rainbow/meteorenregen verloor de overbodige duur-disclaimer. Missies → Dagelijks is nu een inklapbare kaart, met daaronder een nieuwe "Eigen dagelijkse taken"-sectie (zelf taken toevoegen/afvinken/verwijderen). Dog & Cat Moments sorteert dieren met vriendschapsvoortgang automatisch naar boven.

**Item-/soortnamen altijd Engels, ook in NL-modus**: op verzoek van een tester — de game zelf is niet naar het Nederlands gelokaliseerd, dus eigen NL-vertalingen van vis/insecten/vogel/etc.-namen waren lastig terug te vinden in het spel. Naam, rarity, tool, ingrediënten, favoriete eten en (korte) plek-namen tonen nu altijd de Engelse waarde, ongeacht app-taal — beschrijvende tekst (weer, tijd, groeitijd, notities, verzorgmethodes) blijft gewoon vertaald. Geraakt: alle 20 databestanden met NL/EN-velden.

**Feedback automatisch naar Engels vertaald**: nieuwe feedback wordt bij versturen vertaald (gratis Google-endpoint, geen API-key) en als `idea_en` opgeslagen in Supabase; scherm toont `idea_en` met terugval op origineel. Vereiste een eenmalige kolomtoevoeging in Supabase (`alter table feedback add column idea_en text`), door gebruiker uitgevoerd.

**Premium écht afgesloten voor testers**: de test-schakelaar (voorheen overal zichtbaar als "Word Premium-lid (test)") werkt nu alleen nog in `__DEV__` — in gebouwde builds is premium altijd uit en de testknoppen zijn verborgen, zodat testers geen valse verwachting krijgen over wat straks gratis blijft.

**RevenueCat/Premium (€4,99 eenmalig) — grotendeels opgezet, niet af**:
- Google Cloud-project + serviceaccount aangemaakt, Play Console-rechten toegekend (financiële data, orders beheren, app-info lezen) — RevenueCat's credential-check gaf groen licht op alle 3.
- Google Payments-verkopersaccount aangemaakt (vereist om iets te kunnen verkopen).
- `react-native-purchases` toegevoegd aan de code (voegt BILLING-recht toe aan de APK — dit was nodig omdat Play Console geen in-app product laat aanmaken zonder een build met dat recht).
- Nieuwe gedeelde `<PremiumLockedView>` met echte koop-/herstelknop, gebruikt op Dashboard en Cloud Save.
- **Nog open, zie "Nog open" hieronder** — vereist een build vóórdat het product in Play Console aangemaakt kan worden, dan entitlement/offering in RevenueCat, dan de API-key invullen. Stappen staan in `docs/revenuecat-setup.md`.

**Wilde dieren — volgorde, event-kopje, kaartweergave**: eigen volgorde (Capybara, Fret, Konijntje, Vos, Alpaca, Zeeotter, Panda, Sikahert) met een apart "Event dieren"-kopje eronder (Dolfijn eerst, dan Pinguïn, Maltezer). Nieuwe Kaart/Lijst-toggle: `PinMap` ondersteunt nu een optioneel emoji-icoon per pin i.p.v. een nummer; coördinaten voor 8 dieren gemeten tegen de echte `island-map.jpg` met de coördinaten-tool. Tikken op een pin opent dat dier in de lijst. Bewust geen vinkje-overlay op de kaart (puur locatie-info, geen voortgang). Dolfijn (Whalefall Canyon) en dieren met onbekende locatie (Pinguïn, Maltezer) staan niet op deze kaart.

**Marketing**: r/Heartopedia-subreddit aangemaakt, welkomstpost + community-omschrijving geschreven (Engels, met Google Group-testlink). Gedeeld in 4 Facebook-groepen en 2 Discord-servers. "Appear in Reddit feeds"/"Appear in recommendations" staan aan; Community Topics kon niet gevonden worden (waarschijnlijk alleen bij aanmaken instelbaar, niet achteraf) — geaccepteerd, niet verder achterna gejaagd.

**Build-perikelen**: gebruiker bouwde een keer met een verouderde lokale checkout (15 commits achter, geblokkeerd door lokale `npm install`-restjes in `package.json`/`package-lock.json`) — build bevatte daardoor niets van de sessie. Gevonden via de "Git commit"-metadata op de EAS-build-pagina. Opgelost met `git checkout -- package.json package-lock.json` + `git pull`. Les: bij "de update doet niks" altijd eerst de build-commit-hash checken op expo.dev vóórdat je in de app zelf gaat zoeken naar een bug.

**Advertentiebanner "verdwenen"**: gebruiker meldde dat de banner (die eerder overlapte) na de laatste build volledig weg was. Code opnieuw nagekeken, geen regressie gevonden — vermoedelijk een AdMob-side "no-fill"-periode omdat de advertentie-eenheid nog maar net is aangemaakt (kan 24-48u duren om op gang te komen). Gebruiker gaat dit zelf in de gaten houden via het AdMob-dashboard (aanvragen vs. weergaven).

### Nog open (oppakken volgende sessie)

- **RevenueCat afmaken**: gebruiker moet eerst een nieuwe build draaien + uploaden (bevat nu de BILLING-permissie), dán pas kan het in-app product `heartopedia_premium` (€4,99) aangemaakt worden in Play Console. Daarna entitlement `premium` + offering koppelen in RevenueCat, de public API-key ophalen en aan Claude geven om in `src/constants/purchases.ts` te zetten, en nóg een build. Volledige stappen in `docs/revenuecat-setup.md`.
- **Pushmeldingen-backend voor de app zelf** — staat al sinds deel 30 genoteerd als "niet vergeten vóór productie", nog steeds niet gebouwd. Nog niet besproken wélke meldingen precies (nieuwe bubbel-week? nieuwe codes?) — eerst afstemmen met gebruiker.
- **Richting productietoegang**: gebruiker zit nog in Gesloten test - Alpha, heeft minimaal 12 aangemelde testers 14 dagen nodig voordat "productietoegang" aangevraagd kan worden in Play Console. Nu actief aan het werven via Google Group/Reddit/Discord/Facebook.
- Advertentiebanner-status checken (zie hierboven — waarschijnlijk vanzelf opgelost na 24-48u, niet bevestigd).
- Bewust nog niet besloten/uitgesteld: Tips & tricks-tabblad in Premium (post-lancering), in-app "beoordeel deze app"-prompt (`expo-store-review`), iOS-kant (geen Apple Developer-account).
- Rainbow/meteorenregen-locaties: wachten op screenshots van gebruiker zodra dat event weer actief is.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-11 (deel 31) — Nieuwe ideeën voor na de lancering, AdMob-ID's ingevuld

**AdMob**: gebruiker maakte de banner-advertentie-eenheid aan. Echte App-ID (`ca-app-pub-4511788652457861~6547696624`) en banner-ad-unit-ID (`ca-app-pub-4511788652457861/5234614952`) ingevuld in `app.json` en `src/constants/ads.ts` (Android; iOS blijft test-ID). **Vereist een nieuwe EAS-build** om zichtbaar te worden — nog niet gedraaid, gebruiker wacht bewust op de uitslag van de lopende Play Console-review voordat de volgende build gestart wordt (kan dan meteen ook het nieuwe app-icoon meenemen).

**Nieuw idee — Tips & tricks-tabblad in Premium** (expliciet **niet voor nu**, pas oppakken zodra de app volledig live/gepubliceerd is): gebruiker wil een los tabblad met tips & tricks toevoegen aan de Premium-sectie. Nog geen verdere invulling/inhoud besproken.

**In-app review-prompt**: gebruiker vroeg of Google/Apple automatisch een "beoordeel deze app"-popup tonen. Antwoord: nee, dat moet zelf gebouwd worden via `expo-store-review` (roept Google's In-App Review API / Apple's StoreKit-equivalent aan), bewust op een logisch moment in de app (bv. na een paar sessies of een positieve actie zoals een badge behalen). Nog niet aanwezig in de codebase (gecheckt, geen `expo-store-review`/`requestReview`-referenties). Nog niet besloten of/wanneer dit gebouwd wordt.

### Nog open

- Uitslag Play Console-review afwachten (gebruiker meldt dit zelf, ik kan dit niet zelf volgen/gemeld krijgen).
- Nieuwe production-build: neemt AdMob-ID's + nieuw app-icoon mee, bewust uitgesteld tot na de review-uitslag.
- **Pushmeldingen-backend** — zie waarschuwing in deel 30, niet vergeten vóór productie.
- **Premium/IAP**: RevenueCat-account staat, prijs €4,99 eenmalig vastgesteld, code/build nog te doen (samen met AdMob/pushmeldingen-batch).
- **Nieuw, post-lancering**: Tips & tricks-tabblad in Premium (idee, nog niet uitgewerkt).
- **Nieuw, nog te beslissen**: in-app review-prompt (`expo-store-review`) toevoegen of niet.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-11 (deel 30) — Play Console-formulieren volledig doorlopen, nieuw app-icoon, screenshots, app ingediend voor review

**Uitgangspunt:** vervolg op deel 29, zelfde sessie. Production-build kwam door de wachtrij (gratis EAS-plan, normaal gedrag — geen storing, bevestigd via status.expo.dev).

**Play Console-formulieren, allemaal met gebruiker doorlopen:**
- **Data Safety**: volledig ingevuld — e-mailadres/wachtwoord (verzameld, niet gedeeld), feedback-tekst (verzameld, niet gedeeld), app-voortgang (verzameld, niet gedeeld), advertentie-ID (verzameld ÉN gedeeld met Google AdMob, doel: advertenties).
- **Doelgroep**: per ongeluk "kinderen" aangevinkt gehad (triggerde Gezinsbeleid-vereiste) — door gebruiker gecorrigeerd naar 13+.
- **App access-verklaring**: "Ja" (Cloud Save vereist login) — test-account aangemaakt via Supabase Auth REST API (`playreviewer@heartopedia.app` / `HeartoReview2026!`), bevestigd werkend (signup + losse login-check beide 200).
- **Financiële functies**: "Mijn app bevat geen financiële functies" (Premium/IAP bestaat nog niet echt, zie onder).
- **Gezondheidsapps**: "Mijn app heeft geen gezondheidsfuncties".
- **Contentclassificatie**: "Ja" op gebruikersinhoud delen (Feedback-scherm) + "Ja" op online-inhoud (Feedback + remote-content), "Nee" op alle moderatie/blokkeren/rapporteren-vragen (klopt met de code — geen van die features bestaat).
- **Advertentie-ID-verklaring** (apart van Data Safety, sinds Android 13 verplicht): "Ja", doel "Advertenties of marketing".
- **AI-items-verklaring**: "Items labelen als AI" gekozen — app-icoon en functieafbeelding zijn AI-gegenereerde illustratie, screenshots niet (zijn echte schermopnames).
- **Categorie + tags**: "Amusement" (Entertainment), tags Encyclopedie + Boeken en referentie.
- **Store-listing tekst (en-US)**: Engelse korte/volledige beschrijving uit `docs/play-store-listing.md` gekopieerd.

**Nieuw app-icoon**: gebruiker liet een AI-gegenereerd personage (meisje met cowboyhoed en boek "Heartopedia") maken, bewust afwijkend van de officiële Heartopia-spelstijl op mijn advies (IP-overweging). **Belangrijke technische val**: het eerste "transparante" PNG dat gebruiker stuurde had geen echte alfa-transparantie — het schaakbordpatroon (transparantie-indicator) bleek als gewone grijze/witte pixels gebakken, niet als PNG-alfakanaal geëxporteerd (alfa was overal 255). Opgelost door het schaakbordpatroon programmatisch te herkennen (grijswaarde-detectie + connected-component vanaf de randen, met `scipy.ndimage.label`) en om te zetten naar echte transparantie — werkte goed, schone uitsnede met correcte silhouet-vorm geverifieerd. Verwerkt tot:
- `assets/images/icon.png`, `android-icon-foreground.png`, `android-icon-monochrome.png` (gecommit) — **vereist een nieuwe EAS-build om zichtbaar te worden op een toestel**, zelfde caveat als AdMob-config-wijzigingen.
- Functieafbeelding (1024×500, koraal-geel verloop met personage) — alleen store-listing-asset, geen repo-bestand nodig.
- Play Store-icoon 512×512 — los bestand naar gebruiker gestuurd, geen repo-wijziging.

**Screenshots**: `expo start --web` + Playwright (eigen script, `chromium@1194` uit `/opt/pw-browsers`, viewport 540×960 @2x → 1080×1920 output, voldoet aan zowel telefoon- als tablet-formaateisen). 5 schermen: Home (web-only "Expo Starter"-navbar programmatisch weggecrop't), Vissen, Badges, Missies, Bubbels. Home toont "Onbekend — vraag het na" (dagelijkse plots) en Bubbels toont "verouderde voorbeelddata" — beide de eerlijke fallback-tekst omdat deze sandbox geen live remote-content kan ophalen (bekende, terugkerende beperking, zie eerdere delen). Functioneel correct maar niet het mooiste plaatje; gebruiker nog niet teruggekomen of dit vervangen wordt door eigen live-toestel-screenshots.

**App ingediend voor review** (gesloten testrelease, Alpha-track). Gebruiker vroeg naar doorlooptijd: geschat een paar uur tot ~7 dagen (nieuw ontwikkelaarsaccount, extra controle door Google is normaal). Melding komt per e-mail van Google Play.

**AdMob**: gebruiker gevraagd of dit al kan vóór de review klaar is — bevestigd: **ja, kan nu al**, AdMob-app handmatig aanmaken (zonder Play Store-koppeling) is volledig onafhankelijk van de Play Console-reviewstatus.

**Premium/IAP-status gecheckt** (`src/hooks/use-premium.tsx`): nog steeds **puur een lokale AsyncStorage-test-toggle** (`heartopia:premium:test`), geen echte betaalflow, geen RevenueCat/App Store/Play Billing-koppeling. Niet iets dat "al kan" met de testapp — vereist nog een hele IAP-integratie (zie deel 6/11 e.v. voor de aanbevolen RevenueCat-aanpak).

### ⚠️ BELANGRIJK — niet vergeten vóór productie-publicatie

Gebruiker vroeg expliciet om hier extra aan herinnerd te worden, anders wordt dit mogelijk vergeten: **pushmeldingen-backend** staat nog volledig open (zie eerdere delen voor de stappen: `expo-notifications` + Firebase-project/FCM + nieuwe EAS-build + trigger-routine). Bewust achteraan gepland (vereist toch weer een build, kan gecombineerd worden met de AdMob-ID-build), maar dit is de laatste keer dat we het er niet over hebben gehad voordat de app naar productie gaat — **volgende sessie die aan publicatie werkt: dit als checklist-item benoemen, niet stilzwijgend overslaan.**

### Premium/IAP: prijs bepaald, bouwen uitgesteld tot de build-batch

Gebruiker vroeg of nu al met echte Premium/IAP begonnen kan worden, of beter wachten. Advies: **account-voorbereiding nu, code/build later** — RevenueCat vereist net als AdMob/pushmeldingen een nieuwe native module en dus een nieuwe EAS-build; logischer om dat te combineren met de toch al geplande AdMob-ID-build en pushmeldingen-build dan een vierde aparte build-ronde te starten. Play Console in-app-producten aanmaken kan ook, maar heeft meer zin ná de huidige review.

**Prijsafspraak**: eenmalige aankoop (**geen abonnement**) — gebruiker opperde €5, geadviseerd **€4,99** (gangbare prijstemplate-conventie in Play Console, i.p.v. een rond bedrag). Netto na Google's 15%-fee (kleine-ontwikkelaar-tarief): ongeveer **€4,24 per verkoop** (vuistregelberekening, exacte bedrag kan iets afwijken afhankelijk van btw-afhandeling per land — Google treedt in de EU vaak op als merchant of record).

Gebruiker gaat nu zelf een **RevenueCat-account aanmaken** (geen code/build-actie hiervoor nodig).

### Nog open

- Uitslag van de ingediende gesloten-testrelease-review afwachten.
- AdMob: gebruiker kan nu al de app/ad-unit aanmaken in de AdMob-console (`docs/admob-setup.md`), ID's invullen.
- **Pushmeldingen-backend — zie waarschuwing hierboven, niet vergeten vóór productie.**
- **Premium/IAP**: RevenueCat-account wordt door gebruiker aangemaakt; prijs vastgesteld op €4,99 eenmalig. Code-integratie + Play Console in-app-product bewust **samen met AdMob-ID's en pushmeldingen in één toekomstige build-batch** oppakken, niet apart.
- Home/Bubbels-screenshots: eventueel vervangen door eigen live-toestel-versies (huidige tonen fallback-tekst, functioneel maar niet ideaal).

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-10 (deel 29) — AdMob-voorbereiding, Whalefall-coördinaten afgesloten, Data Safety-navigatie geholpen

**Uitgangspunt:** vervolg op deel 28, nieuwe sessie (deze zat oorspronkelijk in het `website-1`-project, `heartopia-guide` toegevoegd en overgeschakeld). Terwijl gebruiker wacht op de production-build (in de wachtrij bij EAS — dat is normaal gedrag op het gratis plan, geen herhaling van het vastloop-probleem uit deel 28).

**Whalefall Canyon-bubbelcoördinaten (16-19)**: gebruiker bevestigde expliciet dat deze **niet** aangepast hoeven te worden — het open punt uit deel 28 is hiermee afgesloten, geen actie nodig.

**Google Play Console-navigatie**: gebruiker zocht het Data Safety-formulier. "Beveiligd met Play" bleek een ander onderdeel te zijn (Play Integrity/apparaatcontroles, niet vereist voor een klein fan-project — advies: op de standaardoptie "Geen integriteitscheck" laten staan). Doorverwezen naar Publicatieoverzicht → "Naar het dashboard"-link voor de volledige publicatie-checklist (Store-vermelding, Contentclassificatie, Doelgroep, Gegevensveiligheid). Nog niet bevestigd dat gebruiker het formulier daadwerkelijk gevonden heeft.

**AdMob-voorbereiding** (code-kant, geen echte ID's — die moet gebruiker zelf in de AdMob-console aanmaken):
- `src/constants/ads.ts`: `PRODUCTION_BANNER_AD_UNIT_ID.ios` mag nu `null` blijven (i.p.v. verplicht ingevuld) — `getBannerAdUnitId()` valt per-platform terug op de test-ID als er geen productie-ID is. Zo hoeft alleen Android ingevuld te worden zolang er geen Apple Developer-account is (bewust uitgesteld, zie deel 13), zonder dat de code daarop hoeft te wachten.
- `docs/admob-setup.md` (nieuw): stap-voor-stap voor gebruiker — app + banner-advertentie-eenheid aanmaken in AdMob, precies welke twee plekken (`app.json` `androidAppId` + `ads.ts` `android`) de resulterende ID's moeten krijgen, waarom daarna een nieuwe build nodig is, en een waarschuwing over "invalid traffic" (testapparaat toevoegen i.p.v. zelf op de echte advertentie klikken/kijken tijdens testen).

### Nog open

- Bevestigen of de production-build (nog in de wachtrij bij begin van deze sessie) doorloopt.
- Zodra build slaagt: `.aab` uploaden naar Play Console Internal Testing.
- Data Safety-formulier: gebruiker moet nog bevestigen dat het gevonden is en invullen (tabel met te declareren data-types stond al klaar vanuit deel 28/eerdere sessie, gebaseerd op `docs/privacy-policy.html`).
- AdMob: gebruiker moet zelf `docs/admob-setup.md` doorlopen (account/app/ad-unit aanmaken in de AdMob-console) — code is klaar om de ID's te ontvangen.
- Home/Bubbels store-listing-screenshots: gebruiker moet die zelf op een echt toestel schieten.
- Overige punten uit deel 28 blijven staan: pushmeldingen-backend.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-09/10 (deel 28) — Bubbel-kaart-mismatch gevonden en gefixt, Play Store-listing voorbereid, Google Play Console-verificatie binnen, production-build-gedoe

### Bubbels: community-kaart-crop kwam niet overeen met de app-kaart

Na deel 27 (coordinate-picker-tool) bleek bij het overleggen van de twee kaarten dat de geplaatste bubbel-pinnetjes in de app niet klopten. **Oorzaak gevonden**: de community-referentiekaart (甜甜包/心动小镇-screenshots) en de kaart die de app zelf gebruikt (`assets/images/maps/island-map.jpg`) hebben een **andere crop/framing** — de app-kaart zoomt strakker in op het eiland (minder water eromheen) dan de community-kaart. Dezelfde x/y-percentages kwamen daardoor niet overeen tussen de twee afbeeldingen.

**Fix**: `island-map.jpg` en `whalefall-map.jpg` (de daadwerkelijke app-assets) rechtstreeks naar gebruiker gestuurd, zodat die de coordinate-picker-tool (deel 27) opnieuw kon gebruiken tegen de échte app-kaart i.p.v. de community-screenshot, met de genummerde community-kaart als visuele referentie ernaast. Resultaat: hoofdeiland (1-15) coördinaten in `remote-content.json` twee keer gecorrigeerd (eerst tegen community-kaart — bleek fout — daarna tegen de echte app-kaart — door gebruiker bevestigd). Whalefall Canyon (16-19) hield gebruiker de oorspronkelijke (deel 26) schatting aan, expliciet als "in orde" bevestigd ondanks dezelfde onderliggende crop-risico's — dus die zijn **niet** herverifieerd tegen de echte app-kaart.

**Les voor toekomstige kaart-locatie-updates (rainbow/meteor/bubbels)**: gebruik altijd de daadwerkelijke app-kaartafbeelding (`assets/images/maps/*.jpg`) als achtergrond in de coordinate-picker-tool, nooit een community-screenshot direct — ook al lijkt de framing op het oog vergelijkbaar.

### Play Store store-listing voorbereid

- `docs/play-store-listing.md` (nieuw): app-naam, korte + volledige beschrijving in NL en EN, klaar om te kopiëren naar Play Console → Store presence → Main store listing. Karakterlimieten geverifieerd (naam ≤30, korte beschrijving ≤80).
- Screenshots gegenereerd via `expo start --web` + Playwright (412×915 viewport, phone-formaat): Vissen (uitgeklapte kaart), Badges (echte spelicoontjes), Missies — alle drie direct bruikbaar. Home en Bubbels hadden een kanttekening: deze sandbox kon geen live remote-content ophalen (zelfde terugkerende proxy/timeout-beperking als eerdere delen), dus die screenshots tonen fallback-tekst ("Onbekend — vraag het na" / "verouderde voorbeelddata") i.p.v. echte data. Gebruiker geadviseerd die twee zelf op eigen toestel te schieten.
- Web-only "Expo Starter"-navbar (bekend scaffold-artefact, zie deel 6) weggecrop't uit de Home-screenshot.

### Google Play Console-verificatie binnen

Gebruiker ontving bevestiging: identiteitsverificatie geslaagd. App aangemaakt in Play Console onder de naam "Heartopedia" met pakketnaam `com.thesilly1995.heartopiagids`. Gebruiker is nu bezig met de Internal Testing-track (app-bundle uploaden).

### Production-build: eerste poging liep vast, tweede poging gestart

Eerste `eas build --profile production --platform android` bleef **1u23m hangen op "Bouw in uitvoering"** (normaal 10-15 min totaal) — geen foutmelding, gewoon niet verder komend. Tegelijk gaf `expo doctor` patch-versie-mismatches (`expo` 57.0.11→verwacht 57.0.12, plus `expo-router`, `expo-constants`, `expo-splash-screen`, `@expo/ui`). Niet zeker of dit de oorzaak van het vasthangen was, maar bijgewerkt naar de laatste patch-versies (met `~`-ranges, zelfde conventie als eerder) omdat het sowieso schoner is en geen kwaad kan. Gebruiker heeft de vastgelopen build geannuleerd en een nieuwe gestart na `git pull && npm install` — **uitkomst nog niet bekend bij einde van deze sessie.**

### Nog open

- **Bevestigen of de nieuwe production-build wel binnen normale tijd doorloopt** — als 'ie weer vastloopt, is de patch-versie-fix niet de (enige) oorzaak en moet er dieper gezocht worden (mogelijk EAS-infrastructuurprobleem, navraag bij Expo-support overwegen).
- Zodra de build slaagt: `.aab` uploaden naar Play Console Internal Testing (gebruiker was daar al mee bezig).
- Whalefall Canyon (16-19) bubbel-coördinaten zijn **niet** geverifieerd tegen de echte app-kaart — mogelijk alsnog de moeite waard om te doen zodra er weer bubbel-onderhoud is (volgende zaterdag).
- Home/Bubbels store-listing-screenshots: gebruiker moet deze twee nog zelf vanaf een echt toestel schieten.
- AdMob: nog steeds test-ID's — nu de app in Play Console staat, kan gebruiker de app aan AdMob toevoegen en echte ID's genereren (vereist daarna weer een nieuwe build).
- Data Safety-formulier in Play Console nog invullen (info staat al klaar in `docs/privacy-policy.html`).
- Overige punten uit eerdere delen (pushmeldingen-backend) blijven staan.

### Repo-status

Alles gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`. Geen openstaande lokale wijzigingen.

## 2026-08-09 (deel 27) — Kaart-coördinaten-tool gebouwd (precisie-probleem uit deel 26)

Gebruiker meldde dat er "veel bubbels verkeerd" stonden na de met-het-oog-geschatte coördinaten uit deel 26, en vroeg om een preciezer hulpmiddel. **Ontdekking**: de twee bubbel-screenshots van deel 26 bleken niet als bestand toegankelijk (`/root/.claude/uploads/<session-scratchpad-id>/` bevatte wel andere eerder-in-de-sessie geplakte afbeeldingen, maar niet die twee) — dus geen pixel-exacte hercontrole van deel 26 zelf mogelijk vanuit deze sessie.

**Oplossing**: `docs/coordinate-picker-tool.html` — losstaande, puur client-side tool (geen dependencies, geen netwerkverkeer): afbeelding uploaden/slepen/plakken (Ctrl+V), op elke pin klikken (percentage wordt berekend relatief aan het canvas-element, dus schermgrootte-onafhankelijk correct), optioneel per punt een omschrijving typen, en de resulterende array direct kopiëren in het `remote-content.json`-`spots`-formaat (`num`/`x`/`y`/`underwater`/`descriptionNl`/`descriptionEn`). Gebruiker kan dit voortaan zelf gebruiken (ook zonder de screenshot naar Claude te hoeven sturen) voor bubbels, regenboog- en meteorenregen-locaties. Getest met Playwright (afbeelding laden, meerdere punten klikken/verwijderen/omschrijving bewerken — JSON klopt in alle gevallen). Gepubliceerd als Artifact: https://claude.ai/code/artifact/bd5dc40e-cdf1-4f02-a0eb-f2b98cf7c228

### Nog open

- De bubbel-coördinaten uit deel 26 staan er nog steeds met de (mogelijk onnauwkeurige) met-het-oog-schatting in — gebruiker kan de nieuwe tool gebruiken om ze te herzien, of gewoon wachten tot de volgende zaterdag-refresh.
- Overige punten uit eerdere delen blijven staan (Play Store-publicatie hangt op Google Play Console-verificatie).

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-09 (deel 26) — Bubbels-locaties naar remote-content verplaatst + zaterdag-routine

Gebruiker stuurde twee screenshots (Chinese community-kaart-app "心动小镇"/甜甜包) met de roze-bubbels-locaties voor 8-14 augustus: hoofdeiland-kaart (1-15) en Whalefall Canyon-kaart (16-19). Bubbels-locaties stonden tot nu toe volledig hardcoded in de app (één vaste, inmiddels verouderde snapshot) — de disclaimer zei letterlijk "vraag het in de chat", wat voor echte eindgebruikers zonder chat-toegang niet werkt. Zelfde soort upgrade als eerder bij rainbow/meteor-spots en de plot-kalender: nu ook via `remote-content.json` bijwerkbaar.

- `src/lib/remote-content.ts`: nieuw `RemoteBubbleSpot` (= `RemoteMapSpot` + `underwater`) en `RemoteBubbleWeek` (weekLabel NL/EN + spots-array), nieuw `bubbleWeek`-veld op de payload.
- `src/data/bubble-locations.ts`: `useBubbleLocations()` gebruikt `bubbleWeek.spots` als beschikbaar, anders terugval op de oude gebundelde standaardlijst (nooit een leeg scherm). Nieuwe `useBubbleWeekLabel()`-hook voor de "Deze week (...)"-tekst, die eerder hardcoded was.
- `src/app/bubbels.tsx`: disclaimer herschreven (geen "vraag het in de chat" meer — de kaart is nu gewoon actueel), weeklabel dynamisch.
- `remote-content.json`: `bubbleWeek` gevuld met de locaties van deze week. **Coördinaten met de hand overgenomen uit de screenshots (geen pixel-meettool beschikbaar)** — minder zeker dan de plot-kalender uit deel 22 omdat de bubbel-pins dit keer dicht op elkaar geclusterd stonden (vooral Whalefall Canyon 16-19); gebruiker gevraagd om te spot-checken.
- `docs/remote-content.md` bijgewerkt.

**Nieuwe routine**: `trig_011NBBTxtdw4JHnzTgWMdo5g` ("Heartopia bubbels — zaterdag screenshot"), elke zaterdag 8:00 UTC (bubbels verversen om 6:00 in-game) — vraagt gebruiker om de twee kaartscreenshots, zelfde bind-aan-deze-sessie-patroon als de HeartoCast-weer-routine (deel 12) en de codes-routine (deel 22).

### Nog open

- Gebruiker moet de bubbel-coördinaten van deze week nog spot-checken in de app.
- Rainbow/meteor-locaties: gebruiker stuurt een afbeelding zodra dat event actief is (nog niet ontvangen).
- Overige punten uit eerdere delen blijven staan (Play Store-publicatie hangt op Google Play Console-verificatie).

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-09 (deel 25) — Play Store-publicatie in kaart gebracht, privacyverklaring geschreven en gepubliceerd

Gebruiker vroeg wat er nog moet gebeuren voor Play Store-publicatie. Overzicht gegeven: (1) Google Play Console-verificatie — nog in behandeling, geen nieuws; (2) echte AdMob-ID's — kan pas zodra Play Console klaar is en de app daar is aangemeld; (3) production-build (`eas build --profile production --platform android`) — uitgelegd, bewust nog niet gedaan omdat de AdMob-ID's toch weer een nieuwe build vereisen; (4) privacyverklaring — gebouwd (zie hieronder); (5) Data Safety-formulier en (6) store-listing — beide zitten in Play Console zelf, dus ook pas mogelijk zodra de verificatie rond is.

**Publisher-naam bevestigd**: gebruiker maakte een nieuw ontwikkelaarsaccount aan onder de naam **GamerDex** (`gamerdex0826@gmail.com`) — matcht de eerder geziene EAS-accountnaam "gamerdex" uit de build-logs. Dit e-mailadres is nu het officiële contactpunt in de privacyverklaring.

**Privacyverklaring**: `docs/privacy-policy.html` (NL+EN, gebaseerd op de app's eigen kleurenpalet uit `heartopia-colors.ts` voor herkenbaarheid) — beschrijft de daadwerkelijke gegevenspraktijken: Cloud Save (e-mail/wachtwoord via Supabase + spelvoortgang-back-up), Feedback (naam optioneel + tekst, zichtbaar voor alle gebruikers), AdMob-advertenties (advertentie-ID, alleen niet-Premium). Vermeldt expliciet dat het een onofficiële fan-app is. Gepubliceerd als Artifact voor een directe openbare link: https://claude.ai/code/artifact/f70c2a59-1ef4-441c-aab0-670257df2744 — bronbestand blijft ook in de repo staan. Visueel gecontroleerd in licht/donker thema via Playwright-screenshot.

### Nog open

- Alles hangt nu aan Google Play Console-verificatie — zodra die binnen is: AdMob koppelen, Data Safety-formulier, store-listing, en dan pas de "echte" production-build met echte AdMob-ID's.
- Rainbow/meteor-locaties: gebruiker stuurt een afbeelding zodra dat event actief is (nog niet ontvangen).
- Meteor-icoon-fix v2 (deel 23-24) nog te bevestigen of definitief goed staat (gebruiker zei dat het weekweer-kaartje klopt, dus vermoedelijk wel — niet expliciet nogmaals genoemd).

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-09 (deel 24) — Weekweer + feedback bevestigd werkend, feedback-meldingsroutine toegevoegd

Gebruiker bevestigde: het weekweer-kaartje (incl. de meteor-icoon-fix v2) klopt nu helemaal, en het gedeelde Feedback-scherm werkt end-to-end (getest, test-rijtje weer verwijderd uit Supabase door gebruiker zelf).

**Nieuwe routine**: `trig_01UhVBLdV83EHVyMsfpAFCFK` ("Heartopia feedback-check"), elke 6 uur (`50 */6 * * *`, server-geankerd op aanmaakminuut), spawnt een verse sessie die de `feedback`-tabel bevraagt op rijen van de laatste ~7 uur via de Supabase REST API (curl, geen repo-checkout nodig). Leeg → stil afsluiten. Nieuwe feedback → eindbericht met aantal + naam/tekst per item, wat een pushmelding naar gebruiker triggert (notifications: push=true, email=false). Zelfde patroon als de Supabase-keep-alive-routine uit deel 13.

### Nog open

- Rainbow/meteor-locaties: gebruiker stuurt een afbeelding zodra dat event actief is (nog niet ontvangen).
- Overige punten uit eerdere delen blijven staan: echte AdMob-ID's invullen, Google Play Console-verificatie, store-listing, pushmeldingen-backend (voor de app zelf, niet te verwarren met deze ontwikkelaars-gerichte feedback-meldingsroutine).

### Repo-status

Geen codewijzigingen deze sectie — alleen een nieuwe Routine aangemaakt (geen repo-commit nodig).

## 2026-08-09 (deel 23) — Meteor-icoon-fix v2 (aparte Text-elementen), Feedback gekoppeld aan Supabase

**Meteor-icoon nog steeds onzichtbaar na de spatie-fix uit deel 22.** Gebruiker stuurde een screenshot: op woensdag werd wél ruimte gereserveerd voor een tweede icoon (de dagnaam-tekst stond verder naar rechts dan bij andere dagen), maar het icoon zelf verscheen niet — terwijl diezelfde ☄️-emoji op donderdag (alleen meteor, geen combinatie) prima rendert. Dat wijst op een glyph-shaping-eigenaardigheid specifiek bij meerdere emoji in dezelfde tekst-run op dit toestel, niet op een ontbrekend lettertype-glyph. Robuustere fix: `WeekForecastEntry.emoji` is nu `string[]` (één per conditie) i.p.v. samengevoegde string; elk icoon krijgt in `(tabs)/index.tsx` zijn eigen `<Text>`-element i.p.v. samen in één tekstnode — sluit cross-emoji-font-shaping-interferentie binnen één Text-run volledig uit als foutbron. **Nog niet opnieuw bevestigd door gebruiker** (vereist weer een nieuwe build of live-reload via de net opgezette development-build).

### Feedback-scherm gekoppeld aan Supabase

Gebruiker bevestigde: ja, feedback moet bij de ontwikkelaar terechtkomen — tot nu toe puur lokaal per toestel (AsyncStorage), nooit gezien door de ontwikkelaar.

- `docs/supabase-setup.md`: nieuwe SQL-sectie voor een `feedback`-tabel. Bewust **geen** per-gebruiker-RLS zoals `cloud_saves` — open insert+select via de anon key, geen login nodig (matcht het "gedeeld ideeënbord"-idee uit het originele prototype vóór de RN-conversie, lage drempel om feedback te geven). Kanttekening expliciet gedocumenteerd: de anon key is publiek, dus dit is geen spamfilter/moderatie, acceptabel risico voor een klein fan-project.
- `src/app/feedback.tsx`: AsyncStorage-opslag vervangen door Supabase select (laatste 50, nieuwste eerst)/insert. "Niet geconfigureerd"-fallback en foutmeldingen bij laad-/verzendfouten, zelfde patroon als `cloud-save.tsx`. Disclaimer-tekst aangepast van "alleen jij ziet dit" naar expliciet "gedeeld".
- Getest: query-vorm bevestigd correct tegen de live Supabase-instantie (tabel bestaat nog niet → nette `PGRST205`-fout via het los testscript, geen crash-pad in de code).
- **Gebruiker moet nog** de SQL uit `docs/supabase-setup.md` draaien in de Supabase SQL Editor voordat dit scherm echt werkt.

### Overige kleine dingen uit deel 22 afgehandeld

- Nieuwe routine: codes-check woensdag & zondag (`trig_01Bxi1rBTD1wiB5Tb4r3SkiQ`).
- Plot-kalender (deel 22) door gebruiker gecontroleerd en akkoord bevonden — geen correcties nodig.

### Nog open

- Bevestigen dat de meteor-icoon-fix v2 nu wél werkt (nieuwe build/reload nodig).
- Gebruiker moet de `feedback`-tabel-SQL nog draaien in Supabase.
- Rainbow/meteor-locaties: gebruiker stuurt een afbeelding zodra dat event actief is (nog niet ontvangen).
- Overige punten uit eerdere delen blijven staan: echte AdMob-ID's invullen, Google Play Console-verificatie, store-listing, pushmeldingen-backend.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-09 (deel 22) — Missies-resettijd gefixt, emoji-clipping-fix bevestigd, codes-check-routine, plot-kalender vooruit ingepland

**Missies-resettijden**: gebruiker gaf door dat het echte in-game schema "elke dag 7:00" (was 6:00 in de app) en wekelijkse reset "elke zaterdag 7:00" (was "elke maandag 6:00") is. Beide teksten in `src/app/missies.tsx` gecorrigeerd (NL+EN).

**Emoji-clipping-fix bevestigd**: de spatie-tussen-iconen-fix uit het vorige deel (hittegolf+meteorenregen op één dag) is door gebruiker bevestigd werkend op zijn development-build.

**Nieuwe routine: codes-check woensdag & zondag** (`trig_01Bxi1rBTD1wiB5Tb4r3SkiQ`, cron `0 8 * * 0,3`, bindt aan deze sessie zoals de weekweer-routine). Doorzoekt het web naar nieuwe Heartopia-redemption-codes, vergelijkt met `src/data/codes.ts`, werkt bij + commit/push als er iets nieuws is, blijft stil als niet.

**Feedback-scherm — belangrijke beperking bevestigd aan gebruiker**: het Feedback-scherm (`src/app/feedback.tsx`) slaat nog steeds puur lokaal op (AsyncStorage, per toestel) — er is geen backend aan gekoppeld, dus feedback die toekomstige gebruikers via de gepubliceerde app insturen, komt **niet** bij de gebruiker (developer) terecht. Dit was al zo sinds de prototype-conversie (deel 1), nu expliciet benoemd omdat de gebruiker ernaar vroeg. **Nog niet opgelost** — zou met de nu al bestaande Supabase-infrastructuur (cloud save) relatief eenvoudig alsnog gekoppeld kunnen worden aan een gedeelde tabel, maar is nog niet gebouwd; gebruiker moet aangeven of ze dit wil.

### Plot-kalender: eik/fluoriet-plots weken vooruit ingepland

Gebruiker stuurde een in-game-kalenderafbeelding (Japanse UI, "無垢な蛍石ツルツルオーク場所" = zuivere-fluoriet/gladde-oak-locaties) met per dag de eik- en fluoriet-plotnummers voor de rest van juli t/m 31 augustus 2026. Op dagen zonder plot toont de afbeelding een locatienaam i.p.v. een nummer: "松林" (dennenbos) onder de eik-kolom, "遺跡" (ruïne) onder de fluoriet-kolom.

- `src/lib/remote-content.ts`: nieuw veld `dailyPlotsCalendar` (array met datum + eik/fluoriet per dag) naast het oudere enkelvoudige `dailyPlots` (blijft als terugval bestaan).
- `src/data/daily-plots.ts`: `useDailyPlots()` zoekt eerst een kalender-entry voor vandaag, valt anders terug op `dailyPlots`, anders op `null` (ongewijzigd "onbekend, vraag het na"-gedrag).
- `remote-content.json`: kalender ingevuld van vandaag (9 augustus) t/m 31 augustus — 23 dagen. Geen-plot-dagen krijgen `"🌲 Bos"`/`"🌲 Forest"` (eik) of `"🏛️ Ruïne"`/`"🏛️ Ruins"` (fluoriet) i.p.v. een plotnummer, op verzoek van gebruiker (emoji + woord voor de zekerheid, na de emoji-clipping-ervaring van hierboven).
- `docs/remote-content.md` bijgewerkt met het nieuwe schema.
- **Kanttekening**: de kalenderwaarden zijn handmatig uit de afbeelding overgenomen (geen OCR-tool gebruikt) — bij twijfel over een specifieke dag waard om even te laten spot-checken door gebruiker, vooral bij drukke/kleine cijfers.

### Nog open

- Feedback-backend (zie boven) — wachten op beslissing gebruiker.
- Overige punten uit eerdere delen blijven staan: echte AdMob-ID's invullen, Google Play Console-verificatie, store-listing, pushmeldingen-backend.
- Rainbow/meteor-locaties: gebruiker gaf aan dat hij, zodra dat event actief is, een afbeelding met de boeket-/ertsplek-locaties stuurt (nog niet ontvangen).

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-09 (deel 21) — Development/preview-build eindelijk gelukt + weekweer bijgewerkt

**Bevestigd door gebruiker: de `preview`-build is geslaagd en de `.apk` staat op zijn telefoon.** Dit sluit de build-saga uit deel 17-20 af (Expo Go werkte niet meer door de echte AdMob-native-module → Gradle/Kotlin-versiebotsing met Google's Play Services Ads → uiteindelijk opgelost door `react-native-google-mobile-ads` te pinnen op exact `16.0.0`/`play-services-ads 24.6.0`, zie deel 20 voor de onderbouwing). **Nog niet apart bevestigd: de EXPO_TOKEN-login-stap moest een tweede keer herhaald worden** (nieuw terminalvenster = env var weg) — gebruiker gewezen op `setx EXPO_TOKEN "..."` als permanente oplossing voor volgende keren, i.p.v. steeds opnieuw `$env:EXPO_TOKEN` per sessie.

### Weekweer (9-16 augustus) + nieuwe conditie "hittegolf"

Wekelijkse HeartoCast-reminder (routine uit deel 12) vuurde. Kon de site niet automatisch screenshotten (`hearto.ixtj.dev` blokkeert headless/geautomatiseerd browserverkeer — curl komt er wel doorheen met een browser-UA, maar Chromium via Playwright kreeg steeds `ERR_CONNECTION_RESET`, ook met proxy/CA correct ingesteld; waarschijnlijk TLS-fingerprint-gebaseerde bot-detectie op de site zelf). Gebruiker gaf de week in plaats daarvan door als tekst, en vroeg om een nieuwe conditie "hittegolf" (🌞🕶️-idee, Unicode heeft geen zon+zonnebril-combi dus 😎 gebruikt) — met woensdag zowel hittegolf als meteorenregen tegelijk, wat het bestaande schema (één `kind` per dag) niet kon uitdrukken.

- `src/lib/remote-content.ts`: `RemoteWeekForecastDay.kind` (enkelvoud) → `kinds` (array). Nieuwe `WeekForecastKind`-waarde `'heatwave'`.
- `src/data/week-forecast.ts`: emoji/label worden nu samengesteld uit alle `kinds` van een dag (join), i.p.v. één-op-één opzoeken.
- `docs/remote-content.md`: schema-doc bijgewerkt naar het `kinds`-array-formaat, met voorbeeld van een dag met twee condities.
- `remote-content.json`: nieuwe week 9-16 augustus; oude 7/8 augustus-entries (voorbij) verwijderd.
- **Testkanttekening**: kon de live-fetch niet zichtbaar in de browser-preview bevestigen — de proxy-laag in deze sandbox is te traag voor de interne fetch-timeout van de app (`ERR_ABORTED`), dus de app viel terug op "geen data" i.p.v. te crashen (correct, veilig gedrag, geen bug). In plaats daarvan de exacte hook-logica (filter/sort/map) in een los Node-scriptje tegen de echte gepushte `remote-content.json` gedraaid — output klopte precies (incl. "😎☄️ Hittegolf + Meteorenregen" op woensdag).

### Nog open

- Gebruiker gaat nu de geïnstalleerde testversie op zijn telefoon proberen (eerste keer sinds de AdMob-integratie dat dit weer kan) — nog geen feedback daarover.
- Overige punten uit eerdere delen blijven staan: echte AdMob-ID's invullen i.p.v. Google's testwaarden (vereist weer een nieuwe build zodra dat gebeurt), Google Play Console-verificatie, store-listing, pushmeldingen-backend.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-08 (deel 20) — Kotlin-versie-fix bleek zelf kapot, AdMob-bibliotheek gedowngraded als echte oplossing

**Vervolg op deel 19.** Twee git-sync-issues onderweg, zelfde categorie als eerder: (1) gebruiker had de Kotlin-fix nog niet gepulld voor de eerste hertest (opgelost met opnieuw `git pull`, ditmaal zonder file-conflict), (2) een `app.json`-conflict tussen de lokale EAS-`projectId` (die `eas build` er zelf in had gezet) en mijn gepushte wijziging — opgelost met `git stash` → `git pull` → `git stash pop` (auto-merge, geen conflict) i.p.v. de eerdere blunte "gooi lokale wijzigingen weg"-aanpak, omdat de projectId ditmaal wél bewaard moest blijven. Project-ID gecommit/gepusht door gebruiker.

**De Kotlin-versie-fix uit deel 19 bleek niet goed genoeg**: de build kwam verder (root-project-log toonde `kotlin: 2.3.0`), maar `react-native-safe-area-context` — die daarvoor prima compileerde — brak nu óók, met kotlin-stdlib-fouten ("Unresolved reference 'mapOf'" etc.) en dezelfde soort Kotlin-metadata-mismatch als bij AdMob. Conclusie: `expo-build-properties`' `android.kotlinVersion`-override propageert in deze Expo/RN-new-architecture Gradle-opzet niet schoon naar alle sub-modules — sommige compileren nog met de oude 2.1.0-compiler terwijl kotlin-stdlib al naar 2.3.0 was opgetrokken, een kapotte tussenstaat die npm-modules brak die eerst niet stuk waren.

**Echte fix**: Kotlin-versie-override volledig teruggedraaid (`expo-build-properties` weer verwijderd — geen nettoresultaat, dus geen reden om 'm te houden). In plaats daarvan `react-native-google-mobile-ads` teruggezet naar exact `16.0.0` (was `^16.4.0`, geïnstalleerd met `npx expo install` zodat het gepind staat zonder `^`, om te voorkomen dat een toekomstige `npm install` weer stilzwijgend naar een kapotte versie springt). Onderbouwd i.p.v. gegokt: publicatiedata opgehaald van `dl.google.com` (Google's eigen Maven-repo) en `repo1.maven.org` (Kotlin/JetBrains) — Kotlin 2.3.0 verscheen pas op 16 december 2025; `play-services-ads 24.6.0` (wat `react-native-google-mobile-ads@16.0.0` binnenhaalt) is van 8 september 2025, dus onmogelijk met Kotlin 2.3 gecompileerd. Ter vergelijking: `play-services-ads 25.0.0` (gebruikt door de tussenliggende 16.1.0–16.3.4-releases) is van februari 2026, ná Kotlin 2.3.0 — dus geen betrouwbaar veiliger alternatief, vandaar de sprong helemaal terug naar `16.0.0`/`24.6.0`.

**Niet bevestigd**: of dit de build daadwerkelijk laat slagen — nog steeds geen Android SDK in deze sandbox om zelf te verifiëren. Gebruiker moet de build opnieuw draaien.

### Nog open

- Bevestigen of `eas build --profile preview --platform android` nu slaagt.
- Zodra een build een keer lukt: de `.apk` op het toestel installeren en testen (dit was het oorspronkelijke doel van deel 17-20).
- Overige punten uit eerdere delen blijven staan (echte AdMob-ID's invullen i.p.v. Google's testwaarden — let op: dat vereist dan weer een nieuwe build —, Play Console-verificatie, store-listing, pushmeldingen-backend).

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-08 (deel 19) — Echte oorzaak Gradle-fout gevonden: Kotlin-versie t.o.v. Play Services Ads

**Vervolg op deel 18.** De async-storage-terugzet loste de build niet op. Gebruiker liep tegen een `git pull`-conflict aan (lokale, niet-gecommitte wijzigingen aan `package.json`/`package-lock.json` blokkeerden de pull — opgelost met `git checkout -- package.json package-lock.json` gevolgd door `git pull`). Daarna leverde een `preview`-build (i.p.v. `development`) eindelijk de volledige Gradle-log op, met de echte fout:

```
:react-native-google-mobile-ads:compileReleaseKotlin FAILED
Module was compiled with an incompatible version of Kotlin. The binary version of its metadata is 2.3.0, expected version is 2.1.0.
```

**Oorzaak**: `react-native-google-mobile-ads@16.4.0` trekt `com.google.android.gms:play-services-ads:25.4.0` binnen (hardcoded in het pakket zelf, via `sdkVersions.android.googleMobileAds` in `node_modules/react-native-google-mobile-ads/package.json` — niet overrideable zonder het pakket te downgraden). Die Google-library is gecompileerd met Kotlin 2.3.0, terwijl Expo SDK 57 standaard Kotlin 2.1.20 gebruikt — een oudere Kotlin-compiler kan geen metadata lezen die door een nieuwere is gegenereerd.

**Fix**: `expo-build-properties` toegevoegd (nieuwe dependency + plugin-entry in `app.json`) met `android.kotlinVersion: "2.3.0"`. Dit is de door Expo ondersteunde manier om zulke Gradle-instellingen te overriden zonder de (niet-gecommitte, telkens opnieuw gegenereerde) `android/`-map zelf te bewerken. Bevestigd via lokale `expo prebuild` dat de instelling doorkomt in `android/gradle.properties`. Overwogen alternatief (react-native-google-mobile-ads downgraden naar een oudere `play-services-ads`-versie) bewust niet gekozen: geen manier om zonder een echte Android SDK/Gradle-run te verifiëren of oudere versies wél compatibel zijn, terwijl Kotlin-versie omhoog zetten een goed-ondersteunde, voorwaarts-compatibele richting is (een nieuwere Kotlin-compiler kan oudere metadata gewoon lezen).

**Niet bevestigd**: of dit de build daadwerkelijk laat slagen — kon niet lokaal gereproduceerd worden (geen Android SDK in deze sandbox, zie ook deel 18). Gebruiker moet de build opnieuw draaien.

### Nog open

- Bevestigen of `eas build --profile preview --platform android` nu slaagt.
- Overige punten uit deel 17/18 blijven staan (AdMob-ID's, Play Console-verificatie, store-listing, pushmeldingen-backend, `app.json`'s `extra.eas.projectId` committen zodra een build een keer gelukt is).

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-08 (deel 18) — Eerste EAS development-build gaf "Gradle build failed", async-storage teruggezet als vermoedelijke oorzaak

Gebruiker volgde deel 17's stappen (EXPO_TOKEN i.p.v. wachtwoord-login, want account is GitHub-SSO — CLI-wachtwoordlogin werkt dan niet). `eas build --profile development --platform android` startte, maar eindigde met "Gradle build failed with unknown error". De buildpagina op expo.dev kon ik niet inzien (vereist login op gebruikers-account + `expo.dev` is sowieso geblokkeerd voor het netwerkbeleid van deze sandbox) — `expo prebuild --platform android` lokaal gedraaid ter controle (geen Android SDK hier, dus geen echte Gradle-run mogelijk, wel de gegenereerde config gecontroleerd: package-naam/AdMob-manifest zagen er correct uit). Gegenereerde `android/`-map + package.json-scriptwijziging van prebuild weer verwijderd/gereverteerd na de check, niet gecommit.

Gebruiker draaide zelf `npx expo doctor`: enige gefaalde check was `@react-native-async-storage/async-storage@3.1.1` vs verwachte `2.2.0` — exact de bewuste afwijking uit deel 13/16. Een major-versie-sprong in een native module kan de onderliggende Android/iOS-code veranderen, dus dit is een plausibele oorzaak voor de Gradle-crash. Teruggezet naar `2.2.0` (`npx expo install`), `src/data/cloud-sync.ts` weer omgezet naar de oude API (`multiGet`/`multiSet` i.p.v. `getMany`/`setMany`). `expo doctor`'s pakket-versie-check is nu schoon (de 2 overige gefaalde checks zijn netwerk-gerelateerd, niet project-gerelateerd). `tsc` schoon, `expo start --web` + `/cloud-save`- en `/todo`-routes laden zonder fouten.

**Niet bevestigd**: of dit daadwerkelijk de Gradle-fout oplost — kon niet lokaal gereproduceerd worden (geen Android SDK in deze sandbox). Gebruiker moet de development build opnieuw draaien (`eas build --profile development --platform android`) om te zien of hij nu wél slaagt.

### Nog open

- Bevestigen of de development build nu slaagt; zo niet, de werkelijke Gradle-foutmelding uit de "Run gradlew"-fase op de buildpagina nodig om verder te zoeken.
- Overige punten uit deel 17 blijven staan (AdMob-ID's, Play Console-verificatie, store-listing, pushmeldingen-backend, `app.json`'s `extra.eas.projectId` committen zodra de build een keer gelukt is).

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-08 (deel 17) — Expo Go werkt niet meer, eas.json opgezet voor een development build

**Aanleiding:** gebruiker probeerde de app op zijn Android-telefoon te openen via Expo Go en kreeg meerdere crashes/errors (screenshots). Kernoorzaak achterhaald: `TurboModuleRegistry.getEnforcing(...): 'RNGoogleMobileAdsModule' could not be found`. Sinds `react-native-google-mobile-ads` (echte AdMob-module, deel 12) is toegevoegd, kan dit project niet meer in de kale Expo Go-app draaien — Expo Go bevat alleen de standaard-modules, geen custom native modules zoals AdMob. De overige gemelde fouten (AsyncStorage "Native module is null", expo-router "Cannot read property 'ErrorBoundary' of undefined", "_layout.tsx missing default export") zijn gevolgschade van diezelfde mismatch, geen aparte bugs.

**Fix (workflow, geen codewijziging aan de app zelf):** `eas.json` toegevoegd met drie standaard-profielen (`development`, `preview`, `production`). `development`/`preview` bouwen een direct installeerbare `.apk` (`distribution: internal`, `buildType: apk`) — dit is de "eigen Expo Go" die gebruiker één keer op zijn telefoon moet installeren om weer te kunnen testen. `production` blijft de standaard `.aab` voor de Play Store-upload later.

**Gebruiker moet zelf** (vanaf zijn Windows-machine, met een gratis Expo/EAS-account):
1. `git pull` zodat `eas.json` lokaal staat.
2. `npm install -g eas-cli` (of `npx eas-cli` zonder installeren) + `eas login`.
3. `eas build --profile development --platform android` — bouwt in de cloud (geen Android Studio nodig), vraagt bij de eerste keer om een EAS-project aan te maken/koppelen (schrijft een `projectId` in `app.json` — die wijziging moet gebruiker zelf committen/pushen na afloop).
4. De resulterende `.apk` downloaden en op de telefoon installeren (normale sideload, dus "installeren van onbekende bron" toestaan).
5. Daarna weer gewoon `npx expo start` gebruiken, maar verbinden vanuit de nieuw geïnstalleerde eigen app in plaats van Expo Go.

**Let op voor later**: zodra de echte AdMob App-ID/ad-unit-ID's worden ingevuld (nog steeds Google's publieke test-ID's, zie deel 12), verandert de native config opnieuw — dan is een nieuwe development build nodig, het is dan niet meer genoeg om alleen JS/TS-code te wijzigen.

### Nog open

- Gebruiker moet de development build zelf uitvoeren (kan niet vanuit deze cloud-sessie, vereist eigen EAS-login).
- `app.json` krijgt na de eerste `eas build` een `extra.eas.projectId` — moet nog gecommit/gepusht worden zodra dat gebeurd is.
- Overige punten uit deel 16 blijven staan (AdMob-ID's, Play Console-verificatie, store-listing, pushmeldingen-backend).

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-08 (deel 16) — Ad-banner overlapte tab-balk gefixt, Expo-pakketten geüpdatet

**Ad-banner/tab-balk-overlap**: gebruiker meldde dat de onderste menubalk (Home/Explore, `NativeTabs`) niet meer zichtbaar was, overlapt door de advertentiebanner. Oorzaak: `AdBanner` (`src/components/heartopia/ad-banner.tsx`) was los-zwevend (`position: absolute`) t.o.v. de hele app (root `_layout.tsx`), dus tekende hij over de native tab-balk heen op Home/Explore. Fix: op die twee routes (`/` en `/explore`, gedetecteerd via `usePathname()`) telt de banner nu `BottomTabInset` (bestaande constante uit `constants/theme.ts`, al gebruikt in het ongewijzigde Explore-scaffold voor exact hetzelfde doel) op bij de veilige-gebied-marge. Alleen `ad-banner.tsx` (native) aangepast — `ad-banner.web.tsx` niet, want web heeft geen onderste tab-balk (de "Expo Starter"-navbar zit daar bovenaan, zie deel 6). **Kon niet op een echt toestel getest worden vanuit deze sandbox** (alleen web-preview beschikbaar, en web volgt een ander codepad) — gebruiker moet zelf bevestigen dat de balk nu zichtbaar blijft.

**Expo-update**: gebruiker zag een updatemelding. `npx expo install expo@latest` → 57.0.10 → 57.0.11 (nog steeds SDK 57, geen major-sprong — SDK 58 bestaat alleen als canary/pre-release, dus bewust niet genomen). `package.json`'s expo-versiebereik van `^` teruggezet naar `~` (Expo's eigen conventie voor SDK-pakketten). `npx expo install --check` gaf ook `expo-router` en `expo-symbols` als licht-achterlopend aan — mee-geüpdatet. `@react-native-async-storage/async-storage` blijft bewust op `^3.1.1` ondanks dat de checker `2.2.0` "verwacht": de Cloud Save-code (`data/cloud-sync.ts`) gebruikt de nieuwe v3-API (`getMany`/`setMany`, zie deel 13) die in 2.2.0 niet bestaat — downgraden zou Cloud Save breken. Getest: `tsc --noEmit` schoon, `expo start --web` + `/cloud-save`-route laden zonder fouten.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-08 (deel 15) — App hernoemd naar Heartopedia, Android-pakketnaam vastgelegd

**Uitgangspunt:** vervolg op deel 14 (herstel-pad-fix). Gebruiker was bezig in de AdMob-console met "Winkels aan app toevoegen" en moest daar een Android-pakketnaam invullen — dat veld bestond nog nergens (`app.json` had geen `android.package`). Voorgesteld: `com.thesilly1995.heartopiagids` (omgekeerde-domeinnotatie o.b.v. GitHub-username, aangezien er geen eigen domein is). Gebruiker akkoord, en gaf er meteen bij aan dat de definitieve appnaam **"Heartopedia"** wordt (niet langer "Heartopia-Guide"/"Heartopia Gids").

**Gewijzigd in `app.json`:**
- `name`/`slug`: `"Heartopia-Guide"` → `"Heartopedia"` / `"heartopedia"` (geen EAS-project gekoppeld, dus veilig om slug nu nog te wijzigen).
- `scheme`: `"heartopiaguide"` → `"heartopedia"`.
- `android.package`: nieuw, `"com.thesilly1995.heartopiagids"` — **belangrijk: moet exact (incl. hoofdletters) matchen met wat in AdMob en straks Play Console wordt ingevuld.** Pakketnaam zelf bevat bewust nog "heartopiagids" (afwijkend van de nieuwe appnaam "Heartopedia") — is al aan gebruiker bevestigd zo, pakketnaam is achteraf toch niet meer te wijzigen na publicatie dus geen reden om 'm nu nog aan te passen.

Gevalideerd met `npx expo config --type public`. Geen `ios.bundleIdentifier` gezet — Apple Developer is nog steeds bewust uitgesteld (zie deel 13).

### Nog open

- Gebruiker moet dezelfde pakketnaam (`com.thesilly1995.heartopiagids`) straks ook exact zo invullen bij het aanmaken van de Play Console-listing.
- Overige punten uit deel 14 blijven staan: AdMob-App-ID/ad-unit-ID's nog invullen (nu nog Google's publieke test-ID's in de `react-native-google-mobile-ads`-plugin-config), Google Play Console-verificatie, EAS-build/`eas.json`, pushmeldingen-backend, store-listing.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-08 (deel 14) — AdMob-plugin-fout opgelost, Cloud Save end-to-end bevestigd werkend

**Uitgangspunt:** vervolg op deel 13, andere chat-sessie (deze zat oorspronkelijk in het `website-1`-project, omgeschakeld naar `heartopia-guide`). Gebruiker liep lokaal tegen twee dingen aan die hier zijn opgelost.

### `PluginError: Failed to resolve plugin for module "react-native-google-mobile-ads"`

Gebruiker kreeg dit bij `npx expo start` op zijn Windows-checkout. Oorzaak: een parallelle sessie had `react-native-google-mobile-ads` als config-plugin aan `app.json` en als dependency aan `package.json` toegevoegd en gepusht (samen met een grote batch ander werk: Cloud Save/Supabase, `dashboard.tsx`, AdMob-bannercomponenten, `week-forecast.ts` als vervanger van `special-weather.ts`) — de lokale checkout had die commits nog niet gepulled/geïnstalleerd. Bevestigd door het hier zelf te pullen + `npm install` + `npx expo config --type prebuild` + `tsc --noEmit`: alles resolvet en compileert schoon zodra `node_modules` up-to-date is. **Fix:** `git pull` + `npm install` vóór `npx expo start`. Geen codewijziging nodig — puur een lokale-installatie-achterstand, zelfde categorie fout als eerdere ontbrekende dependencies.

### Cloud Save — "email rate limit exceeded" bij account aanmaken

Gebruiker kreeg deze foutmelding op het "Account aanmaken"-formulier. Dit is een Supabase-limiet op de ingebouwde e-mailservice (bevestigingsmail bij sign-up), niet een app-bug — de gratis/standaard SMTP staat maar een paar e-mails per uur toe, en die limiet werd geraakt tijdens het testen. Gebruiker vond via Authentication in het Supabase-dashboard de instelling om **"Confirm email"** uit te zetten (zat al even zoeken: niet bij "OAuth Apps", wel bij **Sign In / Providers** → Email-provider).

### Cloud Save — volledig end-to-end bevestigd werkend (via de app-UI, niet alleen testscript)

Na het uitzetten van "Confirm email" heeft gebruiker zelf via de echte app-schermen (niet een los testscript zoals in deel 13) een account aangemaakt, ingelogd, en op "Nu back-uppen naar cloud" getikt — resultaat: "✓ 3 items opgeslagen in de cloud" zichtbaar in de UI, inclusief het account-paneel met back-uppen/herstellen/uitloggen. Hiermee is de laatste openstaande "nog niet getest"-regel uit deel 13 (volledige back-up/herstel-cyclus via de app-UI zelf) afgevinkt voor het back-up-pad. Herstellen-knop is nog niet expliciet getest door gebruiker.

**Nog open:** herstel-pad (Herstellen vanaf cloud) nog niet expliciet bevestigd door gebruiker; gedrag op native/EAS-build nog niet getest (alleen web/Expo Go tot nu toe).

### Herstel-pad alsnog bevestigd + web-only bug gevonden en gefixt (zelfde dag, vervolgsessie)

De "niet expliciet getest"-regel hierboven bleek een echte bug te verbergen: gebruiker klikte op "Herstellen vanaf cloud" en zag niks gebeuren. Oorzaak: `Alert.alert` (gebruikt voor de bevestigingsvraag) is in `react-native-web` een lege no-op-stub (`node_modules/react-native-web/.../exports/Alert/index.js`: `static alert() {}`) — op web verscheen de confirm-dialoog dus nooit, en dus gebeurde er ook niks bij "bevestigen" (want er was niks om te bevestigen). Op native/Expo Go zou dit wél gewerkt hebben.

**Fix in `src/app/cloud-save.tsx`**: `Alert.alert` vervangen door een eigen inline bevestigingsblokje (state `confirmingRestore`, met Annuleren/Herstellen-knoppen in de bestaande kaartstijl) — werkt identiek op web én native, geen platform-specifieke code nodig. Getest via een tijdelijke debug-route + Playwright (klik toont het bevestigingsblokje, geen console-errors), route erna weer verwijderd.

**Definitief bevestigd door gebruiker via screenshots**: volledige cyclus werkt nu end-to-end — inloggen, "Nu back-uppen naar cloud" (✓ 3 items opgeslagen), "Herstellen vanaf cloud" → bevestigingsblokje → "✓ 3 items hersteld vanaf de cloud". Cloud Save is hiermee volledig af voor wat betreft de kernflow.

**Nog steeds open:** gedrag op native/EAS-build nog niet getest (alleen web tot nu toe, al zou de Alert-bug daar sowieso niet gespeeld hebben).

## 2026-08-08 (deel 13) — Nieuwe badge, Google Play Console gestart, Cloud Save met Supabase voorbereid

**Uitgangspunt:** vervolg op deel 12. Gebruiker meldde een nieuwe in-game badge, gaf een statusupdate over Google Play Console (identiteits-/telefoonverificatie loopt, mail volgt), besloot Apple Developer voorlopig over te slaan (99$/jaar, nu te duur) en gaf groen licht voor Supabase (cloud save).

### Nieuwe badge: "Current of Life" / "Stroming van het Leven"

- Toegevoegd aan `src/data/badges.ts`, direct vóór de verborgen badges (nieuwste normale badge).
- Gebruiker uploadde de originele unlock-screenshot (`image-1786199901536.png`) naar de repo-root. Bijgesneden met Pillow tot alleen het schild-icoon (meldingsbubbel/naam/datum weggehaald, klein resterend bubbel-fragment overgeschilderd met de achtergrondkleur) en opgeslagen als `assets/images/badges/current-of-life.jpg`; `iconKey` bijgewerkt, ruwe upload verwijderd.

### Google Play Console

Gebruiker toonde een screenshot van de lopende accountverificatie (identiteit + telefoonnummer) — nog niet afgerond, mail volgt. Zolang dit loopt: nog geen IAP-producten aanmaken in Play Console, nog niet publiceren. Apple Developer-account bewust overgeslagen voor nu (kosten) — kan later alsnog, RevenueCat/IAP op iOS wacht dus tot dat besluit verandert.

### Cloud Save (voorbereiding, nog niet functioneel)

- `@supabase/supabase-js` + `react-native-url-polyfill` toegevoegd.
- `src/constants/supabase.ts`: Supabase-client met placeholder URL/anon-key (leeg tot het project bestaat). **Belangrijke ontdekking**: `expo-router`'s `web.output: "static"` rendert schermen ook server-side (Node) tijdens `expo start --web`/build — Supabase's auth-client crashte daar met "window is not defined" omdat AsyncStorage's web-implementatie op `window`/localStorage leunt. Opgelost met een in-memory-storage-fallback wanneer `typeof window === 'undefined'` (sessie-persistentie is server-side toch zinloos).
- `src/hooks/use-auth.tsx`: `AuthProvider`/`useAuth()` — e-mail/wachtwoord sign up/in/out, sessie-state, met foutafhandeling als `getSession()` faalt (geen netwerk).
- `src/data/cloud-sync.ts`: verzamelt alle lokale `heartopia:`-voortgang (AsyncStorage) tot één JSON-blob en zet die in een `cloud_saves`-tabel (push), en het omgekeerde (pull, overschrijft lokale voortgang na bevestiging). Gebruikte de nieuwe `getMany`/`setMany`-API van `@react-native-async-storage/async-storage` (deze repo zit op v3.1.1, een ingrijpend herschreven API zonder `multiGet`/`multiSet` — zie ook de AGENTS.md-waarschuwing dat Expo/dit ecosysteem sterk is veranderd).
- `src/app/cloud-save.tsx`: nieuw scherm, zelfde premium-gate-patroon als `dashboard.tsx`. Daarna: "nog niet geconfigureerd" (huidige staat, want Supabase-project bestaat nog niet) → anders auth-formulier (toggle inloggen/account aanmaken) → anders account-paneel met "Nu back-uppen"/"Herstellen vanaf cloud" (met bevestigingsdialoog) en uitloggen.
- Homescreen-tegel "Cloud Save" wijst nu naar `/cloud-save` i.p.v. de "Komt binnenkort"-placeholder (Meldingen staat nog wel op `href: null`).
- `docs/supabase-setup.md` (nieuw): stap-voor-stap voor gebruiker — project aanmaken, e-mail-auth, het exacte SQL-schema + RLS-policies voor de `cloud_saves`-tabel, en waar de URL/anon-key in de code moeten.
- Getest via `expo start --web` + Playwright: locked-state, "nog niet geconfigureerd"-state, en (met tijdelijk nep-config, nadien teruggezet naar lege placeholders) het auth-formulier — geen console-errors. **Nog niet getest met een echt Supabase-project** (bestaat nog niet) en niet op native/EAS-build.

### Cloud Save — Supabase-project gekoppeld en getest (zelfde dag, vervolg)

Gebruiker maakte het Supabase-project aan en stuurde de Project URL + anon key (JWT-vorm, `ref: dhttdbbnxynaqycjlltd` → `https://dhttdbbnxynaqycjlltd.supabase.co`) door. Ingevuld in `src/constants/supabase.ts` en gepusht.

**Netwerk-obstakel in deze cloud-sessie:** deze cloud-omgeving ("Default") stond aanvankelijk op "Trusted network access" (beperkte allowlist: GitHub/npm/etc.) — verzoeken naar `*.supabase.co` kregen een 403 van de agent-proxy ("Host not in allowlist"). Gebruiker heeft de omgevingsinstelling zelf aangepast (niet via deze chat te doen — zit in de claude.ai/code-omgevingsinstellingen, niet in het algemene Settings-scherm) naar volledige netwerktoegang. Daarna werkte het meteen.

**Extra val bij het testen:** Node's ingebouwde `fetch` (gebruikt door `@supabase/supabase-js`) leest `HTTPS_PROXY` niet vanzelf op Node 22 — testscripts moesten met `NODE_USE_ENV_PROXY=1 node ...` gedraaid worden. Dit is alleen relevant voor test/debug-scripts in deze sandbox, niet voor de app zelf (Expo/Metro's fetch-implementatie had hier geen last van, `expo start --web` werkte al zonder die vlag).

**Live getest (los testscript, niet de app-UI) en bevestigd werkend:**
- `cloud_saves`-tabel + RLS bestaan en zijn correct (SQL uit `docs/supabase-setup.md` door gebruiker gedraaid in de SQL Editor).
- Sign-up werkt (nieuwe gebruiker aangemaakt in `auth.users`).
- **"Confirm email" staat aan** (Supabase-default) — sign-in geeft `Email not confirmed` tot de gebruiker de bevestigingsmail aanklikt. Dit is verwacht gedrag, zie stap 2 in `docs/supabase-setup.md` als je dit tijdens testen wil uitzetten.
- RLS blokkeert ongeauthenticeerde reads (anon-key-only request op de tabel geeft 0 rijen).
- Er staat nog één test-gebruiker (`heartopiatest<timestamp>@gmail.com`, onbevestigd, nep e-mailadres) in `auth.users` van dit testscript — kan opgeruimd worden via Authentication → Users in het Supabase-dashboard, verder onschadelijk.
- App zelf (via `expo start --web`) toont nu het echte login-formulier op `/cloud-save` i.p.v. de "nog niet geconfigureerd"-melding, geen console-errors.

**Nog niet getest:** een volledige back-up/herstel-cyclus via de app-UI zelf met een bevestigd account (het losse testscript deed dit via de API, niet via de schermen), en gedrag op native/EAS-build.

### Keep-alive Routine voor Supabase Free-tier

Supabase's gratis tier pauzeert projecten na ~7 dagen zonder API-activiteit. Op verzoek van gebruiker een Routine aangemaakt (`trig_01AAH6a8Va74qJU45B1r7mAu`, "Heartopia Supabase keep-alive ping") die elke 3 dagen (`0 9 */3 * *`, UTC) een verse sessie spawnt die één `curl`-verzoek naar de `cloud_saves`-tabel doet (met de anon key, hardcoded in de trigger-prompt — dit is de publieke/niet-geheime key). Bij HTTP 200: stille afsluiting, geen bericht. Bij iets anders: rapporteert dat als eindbericht, wat een pushmelding naar gebruiker triggert (notifications: push=true, email=false). Zo hoeft gebruiker nooit zelf te controleren of het project nog leeft.

### Nog open

- **Cloud Save**: e-mailbevestiging afronden voor een testaccount en de volledige back-up/herstel-flow via de echte app-UI doorlopen (niet alleen via testscript). Testgebruiker uit deel 13 evt. opruimen in Supabase-dashboard.
- **Google Play Console**: wachten op bevestigingsmail.
- **AdMob**: ongewijzigd t.o.v. deel 12 — wacht op echte App-ID/ad-unit-ID's van gebruiker.
- **Apple Developer / RevenueCat (iOS)**: bewust uitgesteld.
- Overige punten uit deel 11/12 blijven staan: pushmeldingen-backend, Play Store-publicatie (package-config, EAS build, store-listing, privacyverklaring).

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide` (inclusief de echte Supabase-config in `src/constants/supabase.ts` — dit is de publieke anon key, geen geheim, beveiliging zit in RLS).

## 2026-08-07 (deel 12) — Weekweer bevestigd, HeartoCast-upload opgeruimd, AdMob-integratie voorbereid, wekelijkse reminder ingesteld

**Uitgangspunt:** vervolg op deel 11. Gebruiker vroeg eerst naar de weekweer-update (open punt uit deel 9-11), daarna is een AdMob-account aangemaakt en gevraagd om de ad-integratie alvast te bouwen terwijl de AdMob-console verder wordt ingericht.

### Weekweer

- Gebruiker uploadde een opgeslagen HTML-pagina van `hearto.ixtj.dev` naar de repo-root — bleek de lege, niet-gehydrateerde paginaschil van een client-side gerenderde Next.js-app te zijn (geen forecast-data erin). Verwijderd; gebruiker stuurde in plaats daarvan screenshots.
- Screenshots van de HeartoCast-tijdlijn bevestigden dat de datums onder de tijden echte kalenderdatums zijn (bv. "08/03 Mon" klopt met de kalender). 08/08 (warm_sun) en 08/09 (normal) kwamen exact overeen met de bestaande waarden in `remote-content.json` — alleen `updatedAt` bijgewerkt. 07/08 op verzoek van gebruiker overgeslagen.
- **Wekelijkse reminder ingesteld** (Routine/trigger `trig_01NpC2y9MUgKJM1rDCvQRtbY`, cron `0 8 * * 0` = zondag 10:00 Europe/Amsterdam) die deze sessie elke zondag vraagt om een nieuwe HeartoCast-screenshot.

### AdMob-integratie (voorbereiding, nog niet live)

- `react-native-google-mobile-ads` (16.4.0) toegevoegd. Config-plugin in `app.json` met Google's officiële **test**-App-ID's als placeholder (`ca-app-pub-3940256099942544~...`) tot de echte AdMob-App-ID's er zijn.
- **Belangrijke ontdekking**: een lazy `require()` van de native module binnen een `Platform.OS`-check is niet genoeg om Metro's web-bundeling te laten slagen — Metro volgt `require()`-calls statisch, ongeacht of de tak ooit wordt uitgevoerd, en crasht op `codegenNativeComponent`-imports die niet op web bestaan. **Oplossing**: platform-specifieke bestanden (Metro/Expo's ingebouwde resolutiemechanisme), niet lazy requires.
  - `src/constants/ads.ts` (native, echte `mobileAds()/TestIds`) + `src/constants/ads.web.ts` (no-op stub).
  - `src/components/heartopia/ad-banner.tsx` (native, echte `<BannerAd>`) + `src/components/heartopia/ad-banner.web.tsx` (de oude mock-placeholder, want AdMob heeft geen web-implementatie).
- `mobileAds().initialize()` wordt bij app-start aangeroepen via `_layout.tsx` (native only, via het bestaande `ads.ts`/`ads.web.ts`-platformonderscheid).
- Getest: `expo start --web` bundelt weer succesvol (voorheen crash), Playwright bevestigde geen console-errors en de mock-banner zichtbaar op het homescreen. **Niet** getest op een echt device/simulator — dat vereist een dev-client/EAS-build, want dit is een native module (werkt niet in Expo Go).

### Nog open

- **AdMob**: zodra gebruiker in de AdMob-console een app + banner-ad-unit heeft aangemaakt, de echte App-ID's in `app.json` en de banner-ad-unit-ID's in `PRODUCTION_BANNER_AD_UNIT_ID` (`src/constants/ads.ts`) invullen. Pas dan (en na een dev-client/EAS-build) is er echt getest of de banner op een device verschijnt.
- **RevenueCat/Supabase/Expo push**: nog steeds open — gebruiker moet hiervoor accounts aanmaken (RevenueCat, Supabase, en voor IAP ook Apple Developer + Google Play Console; voor Android-push mogelijk een Firebase-project vanwege FCM v1).
- Overige punten uit deel 11 (reclame was hiervan het enige dat nu is opgepakt) blijven staan: IAP/betaalflow, cloud save (account-systeem), pushmeldingen-backend, Play Store-publicatie.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 (nog later, deel 11) — Sessie afgesloten, vervolg in nieuwe chat

Gebruiker rondt deze chat af en gaat verder in een nieuwe sessie. Alles uit deel 1 t/m 10 staat al gecommit en gepusht op `main` — niets onafgemaakt in de working tree.

### Nog open bij de start van de volgende sessie

- **Weekweer van `hearto.ixtj.dev`**: gebruiker wil een externe weer-website gebruiken om de `weekForecast`-data (en mogelijk tijden) in `remote-content.json` bij te werken. De site zelf én een reader-proxy (`r.jina.ai`) zijn allebei geblokkeerd door het netwerkbeleid van de Claude-sessie (403 op de egress-proxy — een bewuste organisatiebeslissing, dus niet omzeilen via een andere proxy/dienst). Gebruiker zou een **screenshot** sturen van het weerschema zodat de dagen/tijden alsnog handmatig overgenomen kunnen worden — dat is nog niet gebeurd.
- **Reclame**: mock-banner staat er (deel 10), maar er is nog geen echt advertentienetwerk (bv. AdMob) aangesloten — bewust uitgesteld tot er een keuze is gemaakt.
- **IAP/echte betaalflow, cloud save (account-systeem), pushmeldingen-backend**: nog steeds allemaal open, zie eerdere secties (deel 6 e.v.) voor de volledige toelichting waarom en de aanbevolen aanpak (RevenueCat resp. Supabase/Firebase resp. Expo push notifications).
- **Play Store-publicatie**: ongewijzigd al meerdere sessies open (android package config, EAS build, privacyverklaring, store-listing).

### Repo-status

Werkboom schoon, alles gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 (nog later, deel 10) — Mock advertentiebanner, verdwijnt met (test-)premium

**Uitgangspunt:** vervolg op deel 9 — gebruiker kondigde daar aan later reclame in de app te willen zetten, met premium-leden reclamevrij. Gevraagd of dit nu al als UI-voorbereiding gebouwd mocht worden (zelfde aanpak als dashboard/meldingen/cloud save eerder), gebruiker zei ja.

### Wat is gebouwd

- **`src/components/heartopia/ad-banner.tsx`** (nieuw): `<AdBanner />` — een vaste balk onderin het scherm ("📢 Advertentie" + toelichting dat het een placeholder is), met `position: absolute` zodat hij zich gedraagt zoals een echte banner-ad-SDK dat ook zou doen (los van de scroll-content, boven op de bestaande schermen). Gebruikt `usePremium()`: rendert `null` zodra (test-)premium aan staat.
- **`src/app/_layout.tsx`**: `<AdBanner />` toegevoegd op root-niveau, buiten de `<Stack>` maar binnen `ThemeProvider` — daardoor verschijnt hij automatisch op **elk** scherm zonder dat de losse schermbestanden aangepast hoefden te worden.

### Bekende bewuste keuzes

- Puur mock/placeholder — geen echt advertentienetwerk (AdMob o.i.d.) aangesloten. Dat vereist eigen accounts/SDK-integratie en hoort bij dezelfde categorie als de eerdere "later aansluiten"-features.
- Absolute positionering i.p.v. ruimte reserveren in elk scherm's layout — dekt soms even de onderkant van scrollbare content af (zoals een echte banner-ad dat ook doet), geen aanpassingen aan bestaande schermen nodig.

### Getest

Via `expo start --web` + Playwright: banner zichtbaar onderin op zowel het homescreen als een willekeurig ander scherm (Vissen); na het aanzetten van de premium-test-toggle verdwijnt de banner meteen op alle schermen. Geen console errors.

### Open ideeën / mogelijk vervolg

- Weekweer van `hearto.ixtj.dev`: nog open, gebruiker stuurt een screenshot (zie deel 9).
- Echte ad-SDK integratie zodra er een keuze is gemaakt (AdMob is de meest gangbare optie voor Expo/React Native).

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 (nog later, deel 9) — Sterren-totaal toegevoegd aan het voortgangsdashboard; reclame en weer-website nog open

**Uitgangspunt:** gebruiker wilde op het voortgangsdashboard ook het totaal aantal sterren per catalogus zien (naast de bestaande mastery-%). Twee andere punten kwamen ter sprake maar zijn nog niet afgerond: (1) reclame in de app toevoegen met premium-leden reclamevrij (aangekondigd, nog niet expliciet gevraagd te bouwen — nog geen actie op ondernomen, staat open), (2) een externe website (`hearto.ixtj.dev`) met weersverwachtingen/tijden die de gebruiker wilde gebruiken voor de weekweer-data — deze site is geblokkeerd door het netwerkbeleid van deze sessie (403 op de egress-proxy, bevestigd via zowel WebFetch als curl), dus gebruiker stuurt in plaats daarvan een screenshot na.

### Wat is gebouwd

- **`src/data/catalog-progress.ts`**: `CatalogProgressEntry` kreeg `stars`/`maxStars`. Elke catalogus-def kreeg een `starsKeys`-lijst naast de bestaande `masteryKeys` (zelfde AsyncStorage-sleutels als de hobby-schermen al gebruiken voor sterren, bv. `heartopia:vissen:stars`; voor Ocean Cleanup is dat de losse `heartopia:schelpen:sterren` zonder `:mastery`-suffix, want dat IS al de sterren-sleutel). Nieuwe `sumStars()`-helper telt de sterwaarden (1-5 per item) bij elkaar op, i.p.v. alleen booleans te tellen zoals `sumBooleans()` (hernoemd van `countMastered`) voor mastery doet. `maxStars = total * 5`.
- **`src/app/dashboard.tsx`**: elk catalogus-kaartje en de totaalkaart tonen nu een extra regel `⭐ {sterren} / {maxSterren} sterren` onder de mastery-telling.

### Getest

Via `expo start --web` + Playwright: een item op het Vissen-scherm op 3 sterren gezet, daarna (na premium via het test-pilletje aan te zetten) het dashboard geopend — Vissen toonde correct "⭐ 3 / 425 sterren" en de totaalkaart "⭐ 3 / 1555 sterren" (311 items × 5 = 1555, klopt). Geen console errors.

### Open ideeën / mogelijk vervolg

- **Reclame + premium-advertentievrij**: gebruiker kondigde dit aan maar er is nog niets voor gebouwd — moet nog uitgevraagd/gepland worden (zelfde "eerst UI, later echte integratie"-aanpak als bij de andere premium-features ligt voor de hand, met een mock-advertentiebanner die verdwijnt zodra de premium-test-toggle aan staat).
- **Weekweer van `hearto.ixtj.dev`**: site is geblokkeerd voor deze sessie's netwerktoegang; gebruiker stuurt een screenshot om de dagen/tijden alsnog over te nemen in `remote-content.json`.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 (nog later, deel 8) — Missies & Bubbels als statuskaartje bovenaan het homescreen

**Uitgangspunt:** gebruiker wilde Missies en Wekelijkse Bubbels ook bovenaan het homescreen, in dezelfde stijl als het bestaande Rainbow/Meteorenregen-kaartje (icoon + korte statustekst, i.p.v. de gewone kaart-met-titel-en-beschrijving in de secties eronder). In tegenstelling tot Rainbow/Meteor hebben Missies en Bubbels geen "actief/niet actief"-concept (ze zijn altijd beschikbaar) — in plaats daarvan toont het kaartje de voortgang: hoeveel dagelijkse missies/bubbel-vinkjes je al hebt afgevinkt.

### Wat is gebouwd

- **`src/data/missions-progress.ts`** (nieuw): `useMissionsProgress()` — telt hoeveel van de dagelijkse missie-sleutels (dezelfde `d0`/`d1`/`d3`/... als in `src/app/missies.tsx`) zijn aangevinkt in `heartopia:missies:vinkjes`, tegenover het totaal.
- **`src/data/bubbles-progress.ts`** (nieuw): `useBubblesProgress()` — zelfde idee voor `heartopia:bubbels:vinkjes` t.o.v. het aantal bubbel-locaties (19, via `useBubbleLocations()`).
- Beide hooks verversen via `useFocusEffect` (uit `expo-router`) elke keer dat het homescreen focus krijgt, zelfde patroon als `useCatalogProgress()` voor het premium-dashboard.
- **`src/app/(tabs)/index.tsx`**: nieuw kaartje in `plotsCard`-stijl direct onder het Zwervende Eik/Fluoriet-kaartje, met twee los tikbare rijen (elk een eigen `Link`, want ze gaan naar verschillende schermen — anders dan Rainbow/Meteor waar de hele kaart naar één scherm linkt): 📋 `{gedaan}/{totaal}` → `/missies`, 🫧 `{gedaan}/{totaal}` → `/bubbels`. Missies en Wekelijkse Bubbels zijn uit de "Spel"-sectie gehaald (die had alleen nog Badges en Codes over) — zelfde redenering als eerder bij Event/Rainbow-Meteor: niet dubbel tonen.

### Getest

Via `expo start --web` + Playwright: kaartje toont "0/11" en "0/19" bij een lege staat; na het aanvinken van "Dagelijkse check-in" op het Missies-scherm en terugkeren naar home sprong de teller naar "1/11" (bevestigt de focus-refresh). Tikken op de Bubbels-rij navigeert naar `/bubbels`. Geen console errors.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 (nog later, deel 7) — Echte premium-gate (test-toggle) voor het voortgangsdashboard

**Uitgangspunt:** na het bouwen van de Premium-sectie (deel 6) vroeg de gebruiker of niet-premium gebruikers het dashboard/meldingen/cloud save niet zouden moeten kunnen zien/gebruiken. Antwoord was: klopte nog niet — er was helemaal geen premium/gratis-onderscheid, dashboard was voor iedereen gratis bruikbaar, en "Komt binnenkort" gold voor iedereen omdat de features nog niet bestaan. Gebruiker wilde dat alsnog gesimuleerd hebben: een lokale test-toggle die echt bepaalt of je bij het dashboard kan, zodat je kan voorproeven hoe het straks aanvoelt.

### Wat is gebouwd

- **`src/hooks/use-premium.tsx`** (nieuw): `PremiumProvider` + `usePremium()` — zelfde patroon als `use-language.tsx` (React Context, AsyncStorage-persistentie onder `heartopia:premium:test`, default `false`). Nadrukkelijk een test-schakelaar, geen echte toegangscontrole (geen server, geen account).
- **`src/app/_layout.tsx`**: `PremiumProvider` toegevoegd (binnen `LanguageProvider`, buiten `ThemeProvider`), en `dashboard` als `Stack.Screen` geregistreerd (stond er nog niet bij, werkte al wel via file-based routing maar nu consistent met de rest).
- **`src/app/dashboard.tsx`**: nu echt gated. Zonder premium: een centraal slotscherm ("Alleen voor Premium-leden") met uitleg + een knop "Word Premium-lid (test) 👑" die de test-toggle aanzet en meteen het echte dashboard toont. Mét premium: het bestaande dashboard, plus een badge "Premium actief (test)" met een link om de test-premium weer uit te zetten.
- **`src/app/(tabs)/index.tsx`**: de "Premium"-sectiekop kreeg een pilletje ("Test: Premium AAN/UIT", zelfde stijl als de NL/EN-taalwissel) om de test-toggle ook vanaf het homescreen te bedienen. De Meldingen/Cloud Save-kaartjes (`href: null`) reageren nu op de premium-status: zonder premium toont een tik "Vereist Premium 👑", mét premium (het normale geval zodra er wel premium is, maar de feature nog niet bestaat) toont een tik gewoon "Komt binnenkort ✨" zoals voorheen.

### Bekende bewuste keuzes

- Nog steeds geen echte IAP — de knop "Word Premium-lid (test)" zet enkel de lokale AsyncStorage-vlag, geen betaling. Duidelijk gelabeld met "(test)" in zowel de knoptekst als een toelichtende regel eronder, zodat het niet per ongeluk voor een echte aankoop wordt aangezien.
- Premium-status is device-lokaal (AsyncStorage), niet gekoppeld aan een account — dat is precies waarom Cloud Save als aparte, nog-niet-bestaande feature is blijven staan (zou premium-status ook syncen tussen toestellen, maar dat vereist eerst een account-systeem).

### Getest

Via `expo start --web` + Playwright: zonder premium toont het dashboard het slotscherm en tonen Meldingen/Cloud Save "Vereist Premium 👑" bij een tik; na tikken op "Word Premium-lid (test)" toont het dashboard meteen de echte voortgang, het homescreen-pilletje springt naar "AAN", en Meldingen/Cloud Save tonen daarna "Komt binnenkort ✨" i.p.v. het premium-verzoek — status blijft correct tussen schermen. EN gecontroleerd inclusief het pilletje zelf als aan/uit-schakelaar vanaf het homescreen. Geen console errors.

### Open ideeën / mogelijk vervolg

- Zodra er een echte IAP-integratie komt: de test-toggle vervangen door een echte aankoopflow (bv. RevenueCat), en de AsyncStorage-vlag vervangen door een serverside/entitlement-check.
- Cloud save vereist alsnog een account-systeem — zie eerdere sessie-secties.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 (nog later, deel 6) — Premium-sectie: werkend voortgangsdashboard + "komt binnenkort" voor meldingen/cloud save

**Uitgangspunt:** gebruiker wil straks betaalde extra's in de app: een voortgangsdashboard (overzicht van alle catalogussen), push-meldingen voor events/weer, en cloud-save tussen toestellen. Afgesproken aanpak (na overleg): nu de UI bouwen, betaling/notificatie-backend/cloud-opslag pas aansluiten zodra de bijbehorende accounts/infrastructuur er is. Gebruiker gaf daarna nog een concrete vereenvoudiging mee: geen nep-instellingenschermen voor meldingen/cloud save bouwen — gewoon een "Komt binnenkort"-melding tonen bij een tik, tot de echte backend er is.

### Wat is gebouwd

- **`src/data/catalog-progress.ts`** (nieuw): `useCatalogProgress()`-hook die voor de 7 catalogus-hobby's (Vissen, Koken, Tuinieren, Insecten, Vogels, Beeldhouwen, Ocean Cleanup) het aantal mastery-vinkjes optelt tegenover het totaal aantal items. Leest de bestáánde AsyncStorage-sleutels die de hobby-schermen zelf al gebruiken (`heartopia:<storageKey>:mastery`, en voor Ocean Cleanup de losse `heartopia:schelpen:sterren:mastery`) — geen nieuwe opslag nodig, dus meteen consistent met wat de gebruiker al heeft aangevinkt. Tuinieren en Beeldhouwen tellen hun twee subtabs (gewassen+bloemen resp. zand+sneeuw) bij elkaar op. Ververst via `useFocusEffect` (uit `expo-router`) elke keer dat het dashboardscherm focus krijgt.
- **`src/app/dashboard.tsx`** (nieuw): het voortgangsdashboard zelf — een totaalbalk bovenaan (percentage + aantal mastery van het totaal over alle catalogussen samen) en daaronder één kaart per catalogus met eigen voortgangsbalk, tikbaar om naar dat hobbyscherm te gaan. Een disclaimer-regel bovenaan meldt dat dit een premium-functie is die voorlopig gratis werkt zolang er nog geen betaalopties zijn.
- **`src/app/(tabs)/index.tsx`**: nieuwe sectie "Premium" tussen "Spel" en "Overig" met 3 kaarten: Voortgangsdashboard (linkt echt naar `/dashboard`), Meldingen en Cloud Save (geen route — `href: null`). `SECTIONS`-items met `href: null` renderen nu als `TouchableOpacity` i.p.v. `Link`; een tik zet 2,2 seconden lang de beschrijvingsregel op "Komt binnenkort ✨" (coral, vet) in plaats van te navigeren, daarna springt de tekst terug naar de normale beschrijving.

### Bekende bewuste keuzes

- Geen echte IAP/betaalflow, geen accountsysteem, geen pushmeldingen-backend — puur UI-voorbereiding zoals afgesproken. Het dashboard zelf is niet achter een betaalmuur gezet (kan nog niet, er is geen IAP) en is dus voor iedereen gewoon te gebruiken; dat staat expliciet in de disclaimer-tekst op het scherm.
- "Komt binnenkort" is een lokale timeout-gebaseerde tekstwissel in de kaart zelf (geen native `Alert.alert`, geen aparte toast-component) — simpel, werkt identiek op web/native, en blijft consistent met de rest van de homescreen-kaartenstijl.

### Getest

Via `expo start --web` + Playwright met gemockte `remote-content.json`: Premium-sectie op homescreen (NL+EN), tik op Meldingen/Cloud Save toont "Komt binnenkort ✨"/"Coming soon ✨", tik op Voortgangsdashboard navigeert naar een werkend dashboard. Op het dashboard: alle 7 catalogi tonen het juiste totale aantal items (311 in totaal); na het aanvinken van één mastery-item op het Vissen-scherm en terugkeren naar het dashboard klopte de teller meteen (1/85, totaal 1/311) — bevestigt dat de `useFocusEffect`-refresh werkt. Geen console errors.

### Open ideeën / mogelijk vervolg

- IAP/betaling opzetten (RevenueCat oid.) zodra Play Store-publicatie een stap dichterbij is.
- Pushmeldingen: Expo push notifications + een trigger-mechanisme voor "nieuw event"/"bijzonder weer" (vermoedelijk gekoppeld aan het bestaande remote-content-systeem).
- Cloud save: een account-systeem (bv. Supabase/Firebase) nodig om AsyncStorage-voortgang (mastery/sterren per catalogus, missies-vinkjes, to-do, feedback) te syncen tussen toestellen.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 (nog later, deel 5) — Homescreen-secties herschikt + missies bijgewerkt

**Uitgangspunt:** vervolg op deel 3/4 (hieronder). Gebruiker wilde: (1) het kopje "Dieren" hernoemen naar "Extra", Dog & Cat Moments daaruit weghalen en onder Ocean Cleanup zetten (in de Hobby's-sectie dus), Wilde Dieren + Wilde Ingrediënten blijven achter onder "Extra"; (2) in de "Spel"-sectie Huidig Event en Rainbow & Meteorenregen weghalen, want die staan al als kaartjes bovenaan de homepage (dubbel); (3) bij de dagelijkse missies "Hobby's beoefenen" weghalen en daarvoor "Dagelijkse check-in" toevoegen.

### Wat is gebouwd

- **`src/app/(tabs)/index.tsx`**: `SECTIONS`-array aangepast — Dog & Cat Moments verplaatst naar het eind van de Hobby's-lijst (na Ocean Cleanup), sectielabel "Dieren"/"Animals" hernoemd naar "Extra" (nu alleen Wilde Dieren + Wilde Ingrediënten), Huidig Event en Rainbow & Meteorenregen uit de "Spel"-sectie verwijderd. De routes/schermen zelf (`/events`, `/rainbow-meteor`) bestaan nog gewoon en blijven bereikbaar via de kaartjes bovenaan het homescreen.
- **`src/app/missies.tsx`**: `DAILY`-lijst — item `d5` ("Hobby's beoefenen") verwijderd, nieuw item `d0` ("Dagelijkse check-in"/"Daily check-in") toegevoegd als eerste rij.

### Getest

Via `expo start --web` + Playwright met gemockte `remote-content.json`: homescreen toont Hobby's (incl. Dog & Cat Moments als laatste), Extra (Wilde Dieren + Wilde Ingrediënten), Spel (Missies/Bubbels/Badges/Codes, geen Event/Rainbow meer) — en de Missies-pagina toont "Dagelijkse check-in" als eerste dagelijkse taak zonder "Hobby's beoefenen". Geen console errors.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 (nog later, deel 4) — Weer-preview toont weekdagnaam i.p.v. "Vandaag"

**Uitgangspunt:** vervolg op deel 3 (net hieronder). Gebruiker wilde dat de ingeklapte preview van het weer-kaartje de echte weekdagnaam toont (bv. "Dinsdag") in plaats van "Vandaag" — elke dag dus de actuele dag van de week.

### Wat is gebouwd

- **`src/data/week-forecast.ts`**: `WeekForecastEntry` kreeg een extra veld `weekdayLabel` — altijd de weekdagnaam, ook voor vandaag (i.t.t. het bestaande `dayLabel`, dat voor vandaag "Vandaag"/"Today" blijft geven).
- **`src/app/(tabs)/index.tsx`**: de ingeklapte preview van het weer-kaartje gebruikt nu `weekForecast[0].weekdayLabel` i.p.v. `dayLabel`. De uitgeklapte lijst blijft ongewijzigd "Vandaag" tonen voor de eerste rij — alleen de preview is aangepast.

### Getest

Via `expo start --web` + Playwright met een gemockte payload met een entry voor de systeemdatum van vandaag (2026-08-06, donderdag): preview toont "Donderdag", uitgeklapte lijst toont nog gewoon "Vandaag" op de eerste rij gevolgd door de overige dagen. Geen console errors.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 (nog later, deel 3) — Homescreen-volgorde en kaartjes-opmaak op verzoek aangepast

**Uitgangspunt:** gebruiker gaf drie concrete feedbackpunten op het homescreen: (1) het "Weer deze week"-kaartje moet inklapbaar worden zodat het niet te lang wordt zodra vanaf volgende week alle 7 dagen erop staan, (2) het Event-kaartje moet bovenaan staan omdat dat nu een belangrijk onderwerp is, (3) de Rainbow/Meteorenregen- en Zwervende Eik/Fluoriet-kaartjes moeten dezelfde opmaak krijgen als het weer-kaartje: een icoon gevolgd door alleen actief/niet-actief of de plotnaam, zonder aparte labelregel erboven.

### Wat is gebouwd (`src/app/(tabs)/index.tsx`)

- **Volgorde aangepast**: Event-kaartje staat nu direct onder de header, vóór het weer-kaartje (was andersom).
- **"Weer deze week" inklapbaar**: lokale `useState(false)`-toggle, header is nu een `Pressable` met titel + (indien ingeklapt) een preview van vandaag (icoon + dag) + een chevron die 90° roteert bij uitklappen. De volledige dagenlijst wordt alleen gerenderd als `forecastExpanded` true is.
- **Rainbow/Meteor- en Eik/Fluoriet-kaartjes herstijld**: van een stacked layout (icoon boven label boven waarde, `plotsItem`/`plotsLabel`/`plotsValue`) naar een horizontale rij (icoon + waarde-tekst naast elkaar, `plotsRow`/`plotsRowIcon`/`plotsRowText`) — zelfde patroon als de weer-rijen. De losse bijschriften ("🌈 Rainbow", "Zwervende Eik vandaag", etc.) zijn vervallen; het icoon zelf identificeert nu wat er getoond wordt, zoals gevraagd. Bijbehorende ongebruikte STRINGS-velden (`rainbowLabel`, `meteorLabel`, `todayOak`, `todayFluorite`, `rainbowMeteor`) opgeruimd.

### Getest

Via `expo start --web` + Playwright, met `page.route()`-interceptie van `remote-content.json` (proxy in deze omgeving gaf 405 op een directe fetch naar raw.githubusercontent.com vanuit Chromium — geen probleem van de app zelf, alleen van deze testomgeving). Gecontroleerd: NL ingeklapt/uitgeklapt, EN, dark mode — Event bovenaan, weer-kaartje toont "Vrijdag" als preview en klapt naar Vrijdag/Zaterdag/Zondag uit met roterende chevron, rainbow/meteor en plots-kaartjes tonen icoon+tekst zonder labels. Geen console errors.

### Repo-status

Gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 (nog later, deel 2) — Weekweer herontworpen naar dagniveau + inhaalslag andere sessie

**Uitgangspunt:** gebruiker had in een andere Claude-sessie (buiten deze chat) al drie dingen gedaan die hier niet gelogd waren — zie hieronder ter aanvulling. Daarna vroeg de gebruiker hier om het "Bijzonder weer deze week"-kaartje anders op te zetten: een echte weekweergave (vandaag t/m zondag) met per dag een status, óók de dagen zonder bijzonderheden (bv. "vrijdag regen, zaterdag warme zon, zondag normale zon/niks bijzonders") i.p.v. alleen bijzondere dagen te noemen.

### Inhaalslag (niet door mij gebouwd, wel nu meegenomen)

Een andere sessie had, zonder dit hier te loggen: `REMOTE_CONTENT_URL` live gezet (wijst naar `remote-content.json` in dit repo zelf via de publieke raw-GitHub-link — het repo is dus publiek gemaakt), een eerste versie van een "Bijzonder weer deze week"-kaartje gebouwd (blok-gebaseerd, `specialWeather`-veld, verborg normale dagen), en 6 schelpnamen bijgewerkt naar de spelupdate van 5 augustus. Ingehaald via `git pull` — alles compileert en werkt.

### Wat is in déze sessie gebouwd

- **`specialWeather` (blok-gebaseerd, `startsAt`) vervangen door `weekForecast`** (dag-gebaseerd, `date` als `"YYYY-MM-DD"`): één entry per kalenderdag, `kind` is nu ook `"normal"` naast `rain`/`rainbow`/`warm_sun`/`meteor`. Geen `labelNl`/`labelEn` meer nodig in de JSON — de app kent een vaste tekst/icoon per `kind` (`src/data/week-forecast.ts`, vervangt `special-weather.ts`).
- Homescreen-kaartje toont nu alle resterende dagen van de week (vandaag t/m zondag), inclusief expliciete "Niks bijzonders"-dagen in een gedempte kleur i.p.v. weggelaten te worden.
- `remote-content.json` bijgewerkt met de echte actuele weekvoorspelling (vrijdag 7 aug: regen, zaterdag 8 aug: warme zon, zondag 9 aug: niks bijzonders) — nog niet gepusht op het moment van committen van code, dus meteen meegenomen in dezelfde commit.
- Na feedback verder versimpeld: de tekstlabel per dag (bv. "Regen") is uit de weekweergave gehaald — alleen het icoontje + dagnaam blijft staan (icoon is zelfverklarend). Het losse "huidig weer nu"-kaartje (blok-gebaseerd, boven de weekweergave) is op verzoek helemaal verwijderd van het homescreen — `src/data/current-weather.ts` bestaat nog (ongebruikt, maar functioneel) mocht dit ooit elders nodig zijn, bv. om automatisch te tonen welke vissen/insecten passen bij het huidige weer.

### Bekende bewuste keuzes

- `date` i.p.v. een terugkerende weekdag-naam, zodat er geen aannames nodig zijn over welke week het is — dagen vóór vandaag verdwijnen vanzelf uit de weergave, hoeven niet handmatig verwijderd te worden.
- Getest met een gemockte payload (route-interceptie op de echte live raw-GitHub-URL, met de lokale `remote-content.json` als body) in beide talen — geen console errors, weekweergave en "niks bijzonders"-styling kloppen.

### Open ideeën / mogelijk vervolg

- Hostingplek/Play Store-punten: ongewijzigd t.o.v. eerdere sessies.

### Repo-status

Alles gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 (nog later) — Event/rainbow/meteor bovenaan homescreen + live spelweer

**Uitgangspunt:** vervolg op de remote-content-infrastructuur van eerder vandaag. Gebruiker wilde (1) het huidige event en de rainbow/meteorenregen-status ook als kaartje bovenaan het homescreen, net als het bestaande Zwervende Eik/Fluoriet-kaartje, en (2) het spelweer (Zonnig/Regen/Regenboog, wisselt elke 6 uur in vaste blokken van 07:00/13:00/19:00/01:00 servertijd) in de app. Gevraagd of het weer per blok voorspelbaar/vast is (dan met een pure klok-widget te doen) of willekeurig (dan moet het via dezelfde remote-content-route als de rest) — antwoord: willekeurig, dus optie B.

### Wat is gebouwd

- **Event- en Rainbow/Meteor-kaartjes bovenaan**: tikbaar, navigeren naar `/events` resp. `/rainbow-meteor`. Rainbow/Meteor toont "Actief nu"/"Niet actief" op basis van of er remote spots binnenkomen.
- **`src/data/event-meta.ts`**: naam/data van het huidige event (remote override of gebundelde Call of Whales-standaard) — nu gedeeld tussen `events.tsx` en het homescreen i.p.v. gedupliceerd.
- **Spelweer** (`src/data/current-weather.ts`): nieuw `weather`-veld in het remote-content-schema — `kind` (`sunny`/`rain`/`rainbow`), `labelNl`/`labelEn`, en `validUntil` (ISO-timestamp UTC van het einde van het huidige 6-uursblok). De app rekent zelf niets uit over de blok-tijden zelf (geen aannames over de tijdzone van de speler of de server nodig) — degene die de content bijwerkt zet gewoon het eindtijdstip van het blok als UTC-timestamp. Als dat tijdstip verstreken is, toont de app "Kan verouderd zijn" i.p.v. te blijven doen alsof het klopt. Weer-kaartje staat helemaal bovenaan.
- **Fetch-interval versoepeld**: `useRemoteContent()` haalt niet meer maar één keer per app-sessie op, maar ververst opnieuw zodra een scherm mount én de laatste geslaagde fetch >5 minuten geleden is — nodig omdat weer elke 6 uur wisselt en de oude "eenmalig ooit"-aanpak dat niet zou oppikken tijdens een langere sessie.

### Bekende bewuste keuzes

- Weer blijft, net als event/rainbow/meteor, afhankelijk van iemand die het handmatig bijwerkt (geen officiële API) — de infrastructuur maakt alleen de *verspreiding* naar gebruikers automatisch.
- Getest met een gemockte remote-payload (via Playwright route-interceptie, `REMOTE_CONTENT_URL` tijdelijk op een test-URL gezet en daarna teruggezet naar `null`): alle vier kaartjes (weer, event, rainbow/meteor, dagelijkse plots) tonen correct actieve data, en het "verouderd weer"-pad (`validUntil` in het verleden) toont ook correct de stale-tekst. `REMOTE_CONTENT_URL` staat na deze sessie weer op `null` — app gedraagt zich identiek aan hiervoor totdat er een hostingplek gekozen wordt.

### Open ideeën / mogelijk vervolg

- Hostingplek kiezen voor het JSON-bestand (ongewijzigd t.o.v. vorige sessie, zie `docs/remote-content.md`).
- Play Store-publicatie (ongewijzigd t.o.v. vorige sessie).
- Zodra er een hostingplek is: iemand moet elke 6 uur het actuele weer + `validUntil` bijwerken in het JSON-bestand, wil dit kaartje kloppen — dat kan bijvoorbeeld door dit elke sessie even te vragen na te kijken, of op termijn een routine/trigger hiervoor in te stellen.

### Repo-status

Alles gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 (later) — Remote-content infrastructuur voorbereid (rainbow/meteor/dagelijkse plots/event zonder appstore-update bijwerkbaar)

**Uitgangspunt:** gebruiker wil de app straks in de Play Store zetten, en wil dat tijdgebonden content (rainbow-locaties, meteorenregen-ertsplekken, event, en de dagelijkse Zwervende Eik/Fluoriet-plot) bijgewerkt kan worden zonder telkens een nieuwe appversie door de store-review te moeten halen. Ik heb gevraagd waar die content gehost moet worden (nieuwe publieke GitHub-repo / Gist / pas later kiezen); die vraag is niet beantwoord (sessie werd onderbroken), dus heb ik de veilige default gekozen: de app-code voorbereiden met een instelbare URL, hostingkeuze blijft open.

### Wat is gebouwd

- **`src/constants/remote.ts`**: `REMOTE_CONTENT_URL` — nu `null`. Zodra er een hostingplek gekozen is (bv. een raw GitHub-link naar een JSON-bestand, of een Gist), hier invullen. Zolang dit `null` blijft, gedraagt de app zich exact als voorheen (geen netwerkverkeer, alle bundel-standaarden).
- **`src/lib/remote-content.ts`**: gedeelde `useRemoteContent()`-hook — haalt één JSON-payload op, cachet in AsyncStorage, toont meteen gecachte/bundel-data terwijl op de achtergrond ververst wordt, faalt stil (blijft op cache/bundel staan) bij geen internet of als de URL niet is ingesteld. Eén fetch wordt gedeeld tussen alle schermen (geen dubbel ophalen).
- **`docs/remote-content.md`**: het volledige JSON-schema + hosting-instructies, zodat een volgende sessie (of de gebruiker) precies weet hoe het bestand eruit moet zien en waar `REMOTE_CONTENT_URL` op te zetten.
- **Rainbow/Meteor** (`src/data/rainbow-spots.ts`, `meteor-spots.ts`): van statische lege arrays omgezet naar `useRainbowSpots()`/`useMeteorSpots()`-hooks die remote data prefereren, met de bestaande lege bundel-fallback (ongewijzigd gedrag zolang er geen remote data is).
- **Dagelijkse plots** (nieuw, bestond niet eerder in de app — wel als `TODAY_OAK_PLOT`/`TODAY_FLUORITE_PLOT` in het prototype maar nooit overgezet): `src/data/daily-plots.ts` + een kaartje op het homescreen ("Zwervende Eik vandaag" / "Fluoriet-plek vandaag"), toont "Onbekend — vraag het na" zolang er geen remote data is.
- **Huidig Event** (`src/app/events.tsx`): als `payload.event` aanwezig is, overschrijft dat de titel/data/vissen/vogels/recepten; anders blijft de bestaande gebundelde Call of Whales-content (zoals nu al in de app) gewoon getoond.

### Bekende bewuste keuzes

- Geen hostingplek is nog gekozen — `REMOTE_CONTENT_URL` staat op `null`. De app werkt hierdoor identiek aan voor deze wijziging; dit is puur voorbereidend werk.
- Getest via `expo start --web` + Playwright met `REMOTE_CONTENT_URL = null`: homescreen (incl. nieuw plots-kaartje), Rainbow & Meteorenregen, Huidig Event — geen console errors, gedrag ongewijzigd t.o.v. voor deze sessie.

### Open ideeën / mogelijk vervolg

- **Hostingplek kiezen** voor het JSON-bestand (zie `docs/remote-content.md` voor opties) en `REMOTE_CONTENT_URL` invullen.
- **Play Store-publicatie**: `android.package` toevoegen aan `app.json`, `eas.json` opzetten, EAS-build maken, Play Console-account, privacyverklaring, content rating, store-listing (screenshots/beschrijving), en duidelijk maken dat het een onofficiële fan-gids is (geen officiële Heartopia-branding gebruiken).
- Bubbels-locaties (`src/data/bubble-locations.ts`) zijn nu nog steeds volledig statisch — niet meegenomen in deze remote-content-ronde omdat de gebruiker specifiek rainbow/meteor/event/plots noemde. Kan op dezelfde manier aangepakt worden als er behoefte aan is.

### Repo-status

Alles gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-06 — Engelse vertaling (NL/EN taalwissel) toegevoegd

**Uitgangspunt:** vorige sessie liet de EN-vertaling bewust achterwege voor snelheid; het session-bound prototype-bestand (met de echte `nameNl`/`nameEn`-paren) was niet meer bereikbaar. Gebruiker heeft `heartopiagidsprototype.jsx` opnieuw geüpload zodat de originele EN-content gebruikt kon worden i.p.v. machinevertaling te verzinnen.

### Wat is gebouwd

- **Taal-infrastructuur**: `src/hooks/use-language.tsx` — React Context + AsyncStorage-persistentie (`heartopia:language`), default `'nl'`. Provider zit in `src/app/_layout.tsx`, buiten de `ThemeProvider`.
- **Taalwissel-UI**: een NL/EN-pil rechtsboven in de header van het homescreen (`src/app/(tabs)/index.tsx`), tikt tussen talen en onthoudt de keuze.
- **Databestanden** (`src/data/*.ts`, 23 bestanden): elk bestand kreeg een `*_RAW`-array met `nameNl`/`nameEn`-paren (uit het prototype geëxtraheerd en per item gematcht op de Nederlandse naam — alle 23 arrays kwamen 1-op-1 overeen qua aantal items, geen ontbrekende matches) plus een `useXxx()`-hook die op basis van `useLanguage()` de juiste taal teruggeeft in dezelfde vorm als de oude `interface XxxItem`. Componenten die de data gebruikten zijn omgezet van `import { FISH } from '@/data/fish'` naar `const FISH = useFish()` binnen de component — de velden zelf (`item.name`, `item.spot`, etc.) bleven ongewijzigd, dus vrijwel geen JSX-herschrijven nodig in de renderlogica.
- **Losse EN-gaten in het prototype zelf aangevuld**: een klein aantal velden was in het prototype per ongeluk niet vertaald (`sizeEn` voor honden bleef "Klein"/"Middel"/"Groot", een paar `spotEn`-locatiebeschrijvingen bij Wilde Dieren en Event-vogels waren identiek aan het Nederlands). Deze zijn handmatig vertaald na een geautomatiseerde nl==en-vergelijking over alle bestanden.
- **Vaste interface-tekst**: elk scherm kreeg een lokaal `STRINGS = { nl: {...}, en: {...} }`-object (headers, filterlabels, disclaimers, placeholders, knoppen). `hobby-list-screen.tsx` (het gedeelde component voor Vissen/Insecten/Vogels/Koken/Tuinieren/Beeldhouwen) en `screen-header.tsx` (gedeelde terugknop, gebruikt door alle overige schermen) zijn ook vertaald — die dekken de meeste schermen in één keer.
- **Weer-filter fix**: de weer-filterchips (Zonnig/Regen/Regenboog) vergeleken voorheen tegen hardcoded Nederlandse strings terwijl de onderliggende data nu taalafhankelijk is. Filter-opties zijn nu `WEATHER_WORDS[language]`, en de filterkeuze reset automatisch bij het wisselen van taal (anders bleef een oude taal-string "hangen" zonder match).

### Bekende bewuste keuzes

- De "Explore"-tab (onaangeroerde Expo-scaffold, geen Heartopia-content) is niet vertaald — puur leftover boilerplate, niet gelinkt vanaf het homescreen.
- Op web (`expo start --web`) overlapt de losse "Expo Starter"-tabbalk (uit `app-tabs.web.tsx`, ongewijzigde scaffold) de bovenkant van het homescreen-scrollcontent. Dit bestond al voor deze sessie, maar blokkeerde nu ook de nieuwe taalwissel-knop — opgelost met een web-only `paddingTop` op de home-header (`Platform.OS === 'web' ? 56 : 20`), geen effect op native.
- Getest via `expo start --web` + Playwright-screenshots (NL→EN→NL round-trip, Vissen/Fishing incl. opengeklapte kaart, Badges, Dog & Cat Moments incl. Honden-tab, Tuinieren/Gardening subtabs) — geen console errors, alle gecontroleerde teksten correct vertaald.

### Open ideeën / mogelijk vervolg

- Rainbow/Meteor- en Bubbels-locaties zijn nog steeds tijdgebonden en leeg/actueel-per-week — ongewijzigd t.o.v. vorige sessie.
- Geen automated tests (unchanged).
- De prototype-bronbestand-upload is weer sessie-gebonden; als er ooit een derde vertaalronde nodig is (bijv. een nieuwe taal), moet het bestand opnieuw geüpload worden tenzij het los bewaard wordt.

### Repo-status

Alles gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide`.

## 2026-08-05/06 — Prototype omgezet naar werkende Expo-app

**Uitgangspunt:** een los React-prototype (`heartopiagidsprototype.jsx`, als bestand geüpload in de chat, ~800KB, bevat alle data + web-UI voor de hele gids) moest overgezet worden naar deze Expo/React Native-app (`heartopia-guide`).

### Wat is gebouwd

Alle 16 secties uit het prototype staan nu als losse routes in `src/app/`, gegroepeerd op het homescreen (`src/app/(tabs)/index.tsx`):

- **Hobby's**: Vissen, Koken, Tuinieren (gewassen+bloemen subtabs), Insecten, Vogels, Beeldhouwen (zand+sneeuw subtabs), Ocean Cleanup (schelpencatalogus)
- **Dieren**: Dog & Cat Moments, Wilde Dieren, Wilde Ingrediënten
- **Spel**: Huidig Event, Missies, Wekelijkse Bubbels (met kaart), Rainbow & Meteorenregen (met kaart), Badges (met echte spel-iconen), Codes
- **Overig**: To-do, Feedback (beide lokaal opgeslagen, geen backend)

Data komt uit het prototype-bestand, geëxtraheerd met kleine Node-scripts (JS-object-literals ge-`eval`'d en omgezet naar TypeScript in `src/data/*.ts`). Vissen/insecten/vogels/koken/tuinieren/beeldhouwen delen één generiek component: `src/components/heartopia/hobby-list-screen.tsx` (zoeken, level-filter, weer-filter, subtabs, uitklapbare kaarten, sterren-rating, mastery-vinkje — alles via AsyncStorage lokaal opgeslagen per sectie).

### Belangrijke technische keuzes

- **Routing-fix**: de originele `_layout.tsx` gebruikte `NativeTabs` (uit `expo-router/unstable-native-tabs`) als enige navigator. Routes die geen tab waren (Vissen, Koken, etc.) werden door de tab-router genegeerd — `Link href="/vissen"` deed dan niets. Fix: Home/Explore zitten nu in een `(tabs)` group met eigen `_layout.tsx`, en de root `_layout.tsx` is een `Stack` met alle secties als losse schermen (elk met eigen terugknop in de header).
- **Light/dark mode**: volgt automatisch de systeeminstelling (`useColorScheme()`), geen handmatige schakelaar. Kleuren zitten in `src/constants/heartopia-colors.ts` als `light`/`dark`-object; elk scherm/component gebruikt de hook `useHeartopiaColors()` en bouwt zijn `StyleSheet` dynamisch via een `makeStyles(colors)`-functie + `useMemo`. Gradient-headers blijven bewust hetzelfde in beide thema's.
- **Badge-afbeeldingen**: het prototype had 68 echte spel-iconen als base64 ingebakken (`BADGE_ICONS`). Die zijn uitgepakt naar losse jpg's in `assets/images/badges/` (528KB totaal) en gekoppeld via `src/constants/badge-icons.ts` (statische `require()`-mapping, nodig omdat Metro geen dynamische `require()`-paden ondersteunt). Badges zonder icoon (3 stuks) tonen het 🔒-emoji en staan gegroepeerd onderaan de "verborgen"-sectie.
- **Kaarten (Bubbels, Rainbow/Meteor)**: het prototype had ook een eilandkaart en een Whalefall Canyon-kaart als base64 (`BUBBLE_MAP_IMG`, `WHALEFALL_MAP_IMG`), uitgepakt naar `assets/images/maps/`. Herbruikbare component `src/components/heartopia/pin-map.tsx` toont pinnetjes op x/y-percentages bovenop de kaartafbeelding, met tap-to-toggle en een "niet actief"-overlay als de lijst leeg is (Rainbow/Meteor-locaties zijn nu leeg — die vult de game-community elke keer opnieuw in).
- **Alleen Nederlands**: bewuste keuze (gebruiker gaf aan snelheid > EN nu). De Engelse teksten staan al in het prototype, dus EN kan later alsnog toegevoegd worden zonder opnieuw data te hoeven zoeken.

### Bekende afwijkingen t.o.v. het prototype (bewuste vereenvoudigingen)

- Geen NL/EN-taalwissel (zie hierboven).
- Feedback-sectie is nu puur lokaal (op één toestel), i.p.v. "gedeeld met iedereen die de app opent" — er is geen backend in deze RN-app.
- Kleine pastelkleur-varianten (bv. verschillende iconachtergrondtinten per scherm) zijn samengevoegd tot één set thema-tokens (`surfaceSoft`, `iconBg`, `disclaimerBg/Border`, `chipBg`, `warningBg/Border/Text`) i.p.v. losse hex-codes — nodig voor de dark-mode-refactor, nauwelijks zichtbaar verschil.

### Waar is het prototype-bronbestand?

Het originele geüploade bestand stond in deze sessie op `/root/.claude/uploads/8bdde126-e68c-5456-868b-11d6e9b9576a/803b37f2-heartopiagidsprototype.jsx` — dat pad is sessie-gebonden en dus **niet meer bereikbaar in een nieuwe chat**. Als er later nog een sectie uit het prototype ontbreekt of moet worden nagekeken, moet de gebruiker het `.jsx`-bestand opnieuw uploaden.

### Open ideeën / mogelijk vervolg

- Engelse vertaling toevoegen (data heeft al NL/EN in het prototype, alleen UI_STRINGS + taalwissel-component ontbreken nog in deze app).
- Rainbow/Meteor- en Bubbels-locaties zijn tijdgebonden (wisselen wekelijks/per event) — de gebruiker kan in de chat vragen om actuele locaties op te zoeken en toe te voegen aan de data-bestanden.
- Geen automated tests; alles is handmatig getest via `expo start --web` + Playwright-screenshots tijdens de sessie.

### Repo-status

Alles gecommit en gepusht naar `main` op `github.com/Thesilly1995/heartopia-guide` (geen open branches, geen PR-workflow gebruikt — gebruiker werkt direct op main, zoals in eerdere sessies ook al gebeurde).
