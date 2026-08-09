# SEO — søgeord og Google Search Console

Dette er "kilden til sandhed" for søgeord på csshardwood.dk. Når du skriver eller retter
tekst, så kig her først, og flet det primære søgeord naturligt ind i `<title>`, meta
description, `<h1>` og brødtekst. Følg altid `docs/writing-style.md` — søgeord må aldrig
gå ud over Peters stemme eller blive til keyword-stuffing.

> **Vigtigt om Google Search Console:** Man kan **ikke** "tilføje søgeord" i GSC. Søgeord
> hører hjemme i selve sidens indhold (denne fil styrer det). GSC bruges til at få siden
> indekseret, indsende sitemap og *aflæse* hvilke søgeord folk faktisk finder dig på — som
> så fodres tilbage i tabellerne nedenfor.

## Sådan søger målgruppen
Køberen er typisk indkøber eller ejer i en møbelvirksomhed/snedkeri. De søger på
**træsort + form** ("emner i eg", "blokvarer eg"), på **proces** ("dampbøjet træ",
"svejfede emner") og på **rolle** ("underleverandør hårdttræ", "løvtræ leverandør").
Bemærk: "hårdttræ" og "løvtræ" er nærmest synonymer på dansk — begge søges, så vi bruger
begge, hvor det er naturligt. "møbeltræ" er et godt bredt term.

> **Delvist modbevist — se "Hvad GSC faktisk viste" nedenfor.** Antagelsen om at køberen
> søger på "emner i eg" og "blokvarer eg" holdt ikke: de ord gav **nul** visninger på
> 28 dage. Afsnittet står, fordi rolle- og proces-delen holdt.

## Hvad GSC faktisk viste (28 dage, aflæst 9. august 2026)

~638 visninger, 7 klik, klikprocent 1,1 %. Fire ting værd at huske, før der gættes igen:

1. **Google klarer selv dansk sammensætning og bøjning.** `valnøddetræ planker` gav
   **70 visninger**, og ordet `valnøddetræ` findes ikke ét sted på sitet. Samme mønster
   for `valnødde planker` (31) og `valnød træ planker` (23). **Jagt derfor ikke
   sammensatte varianter** som "egetræ" vs. "eg" — det er spildt arbejde.
2. **Formordene er skævt fordelt.** `planker` ~330 visninger fordelt på 3 sider.
   `emner` **0** fordelt på 5 sider. `blokvarer` **0** på 2 sider. `kantskåret/-e` **0**.
   Ikke én søgning på 28 dage indeholdt "emner" eller "blokvarer". Ordene bliver stående
   — det er Peters fagsprog og det han sælger — men forvent ikke trafik på dem.
3. **Eg er fraværende, ikke lavt placeret.** Samlet eg-volumen: `amerikansk eg` (1) og
   `naturtørret eg` (1). Bøg: 2. Ask: 0. `egetræ`: 0. Det er konkurrence, ikke ordvalg:
   "egetræ" ejes i DK af gulv-, køkken- og trælastfirmaer. Den kamp tages ikke.
4. **Størstedelen af trafikken er forkert målgruppe.** ~118 visninger er forbrugere der
   vil have færdige møbler (`amerikansk valnød bordplade` 66 med nul klik,
   `ur i amerikansk valnød` 18, `amerikansk valnød plankebord` 13, `skænk valnød`,
   `skærebræt i amerikansk valnød`). ~50 leder efter Copenhagen Hardwood (`hardwood` 35,
   `copenhagen hardwood aps`, `cph hardwood`). Kun ~37 visninger er reelt B2B.

**Konklusion:** Vindbar jord er smalle B2B-fagord uden konkurrence — ikke træsorter.
Beviset er `dampboejet-trae`, som med 17 visninger (`dampbøjning af træ` 10, `bøjet træ`
5, `bøjning af træ` 1, `bøge stol damp` 1) er den bedst fungerende ikke-valnød-side.
`komponenter` og `svejfede-emner` er den samme slags jord. Mål fremover på **andelen af
B2B-søgninger og klikprocenten**, ikke på det samlede visningstal — det må gerne falde.

## Søgeordskort pr. side

| Side | Primært søgeord | Sekundære søgeord | Status / note |
|------|-----------------|-------------------|----------------|
| `/` (forside) | hårdttræ til møbelindustrien | løvtræ leverandør, underleverandør hårdttræ, møbeltræ | løvtræ + møbeltræ tilføjet i meta + om-tekst |
| `/om` | underleverandør af hårdttræ | løvtræ til møbler, møbeltræ, hårdttræ Danmark | løvtræ/møbeltræ flettet ind i 3. afsnit |
| `/produkt/emner-europaeisk-eg` | emner i europæisk eg | egetræ emner, ovntørret eg, FSC eg | body uddyber sortering (FAS), tørring, FSC, oprindelse |
| `/produkt/emner-europaeisk-ask` | emner i europæisk ask | askeemner, ovntørret ask, FSC ask | mangler billeder (fixes senere) |
| `/produkt/emner-europaeisk-boeg` | emner i europæisk bøg | bøgeemner, ovntørret bøg, FSC bøg | mangler billeder (fixes senere) |
| `/produkt/blokvarer-eg` | blokvarer i eg | egeblokvarer, bomkant, planker eg | body uddyber bomkant + tykkelser |
| `/produkt/sipo-mahogni-blokvarer` | sipo mahogni blokvarer | sipo mahogni, mahogni planker, FSC mahogni | body uddyber farve + FSC |
| `/produkt/komponenter` | trækomponenter | møbelkomponenter, færdige komponenter, emner efter tegning | **rettet aug. 2026:** stod som `træ-komponenter` med bindestreg 17 steder; ordet i ét ord fandtes ikke på sitet, mens søgningen er `trækomponenter producent` |
| `/produkt/dampboejet-trae` | dampbøjet træ | dampbøjning af træ, bøjet træ stole, ryglæn | **sitets bedste ikke-valnød-side** — 17 visninger. Modellen for hvad der virker: smalt proces-fagord uden konkurrence |
| `/produkt/boegesveller` | bøgesveller | jernbanesveller, togskinner sveller | `jernbanesveller` tilføjet i body aug. 2026 (stod før kun i `AbilityGrid.astro` + JSON-LD) |
| `/produkt/svejfede-emner` | svejfede emner | faconskårne emner, emner efter tegning/skabelon | body uddyber eg/valnød/bøg |
| `/produkt/planker-amerikansk-valnoed` | planker i amerikansk valnød | valnød planker, valnøddetræ planker, massiv valnød | **sitets stærkeste side** — bærer alene ~330 visninger på `planker`-søgninger |
| `/produkt/emner-amerikansk-valnoed` | emner i amerikansk valnød | amerikansk valnød træ, massiv valnød | `amerikansk valnød` 20 visn.; `emner` giver intet |
| `/produkt/kantskaarede-planker-amerikansk-valnoed` | kantskårede planker i amerikansk valnød | kantskåret valnød, FAS, 1COMMON, Rustic | `kantskåret` (ental) tilføjet aug. 2026 |
| `/produkt/kantskaarede-planker-amerikansk-eg` | kantskårede planker i amerikansk eg | amerikansk eg, kantskåret eg, FAS, 1COMMON | eneste eg-side med målbar visning (`amerikansk eg`, 1) |

### Ord vi bevidst dækker bredt
emner, planker, blokvarer, komponenter, kantskårede planker, limtræsplader, kævle,
ovntørret, savskåret, faconskåret, bomkant, FSC / FSC 100%, savværk, Østeuropa/Italien/Tyskland.

## On-page-tjekliste (ved ny/ændret tekst)
- [ ] Præcis ét `<h1>` med det primære søgeord.
- [ ] `<title>` (≤ ~60 tegn) og meta description (≤ ~155 tegn) er unikke og indeholder primært søgeord.
- [ ] Søgeordet optræder mindst én gang i den synlige brødtekst — naturligt, ikke stoppet ind.
- [ ] Billeder har beskrivende `alt`, `width`/`height` og lazy-load under folden.
- [ ] Mindst ét internt link til/fra siden (fx via `related` i produkt-JSON).

## Google Search Console — opsætning (manuel, engangsopgave)

**Udgangspunkt:** Der findes allerede en ejendom for `https://www.csshardwood.dk` (URL-præfiks,
**www**). Men siden serveres på **non-www** (`https://csshardwood.dk`), som alle canonical-tags
og sitemap peger på. Den gamle www-ejendom dækker derfor ikke de faktiske sider.

1. **Opret en Domæne-ejendom** (dækker www + non-www + http/https på én gang):
   [search.google.com/search-console](https://search.google.com/search-console) →
   *Tilføj ejendom* → vælg **Domæne** → indtast `csshardwood.dk`.
2. **Verificér via DNS:** kopiér den TXT-record Google viser, og tilføj den hos
   domæneudbyderen. (Den gamle www-ejendom kan blive stående — den gør ikke skade.)
3. **Indsend sitemap:** *Sitemaps* → indtast `sitemap-index.xml` → Send.
4. **Bed om indeksering:** brug *URL-inspektion* på forsiden + de vigtigste produktsider →
   "Anmod om indeksering".
5. (Anbefalet) Bekræft at `www.csshardwood.dk` 301-omdirigerer til non-www (styres i
   CloudFront/DNS, ikke i koden).

## Google Search Console — løbende brug (hver 2.-4. uge)
1. Åbn **Resultater** (Performance). Sortér efter visninger/klik.
2. Find søgeord (queries) hvor du får **mange visninger men få klik** → siden rangerer,
   men titlen/teksten lokker ikke nok. Skærp `<title>`/meta og evt. body.
3. Find søgeord du *næsten* rangerer på (position 8-20) → styrk den side med mere konkret
   indhold om netop det emne. Skriv nye fund ind i søgeordskortet ovenfor.
4. Tjek **Indeksering → Sider** for sider der ikke er indekseret, og ret årsagen.

## Næste skridt uden for koden (valgfrit)
- **Bing Webmaster Tools:** kan importere alt fra GSC med få klik. Gratis ekstra trafik.
- **Google Virksomhedsprofil:** sprunget over — virksomheden er landsdækkende uden fysisk
  kundeadresse, så en lokal profil giver ikke mening her.
