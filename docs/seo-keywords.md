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
| `/produkt/komponenter` | komponenter til møbler | trækomponenter, emner efter tegning, møbeldele | body uddyber træsorter + proces |
| `/produkt/dampboejet-trae` | dampbøjet træ | dampbøjede emner, bøjet træ stole, ryglæn | body uddyber proces + bøg/ask |
| `/produkt/boegesveller` | bøgesveller | jernbanesveller, togskinner sveller | smal niche, kort body |
| `/produkt/svejfede-emner` | svejfede emner | faconskårne emner, emner efter tegning/skabelon | body uddyber eg/valnød/bøg |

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
