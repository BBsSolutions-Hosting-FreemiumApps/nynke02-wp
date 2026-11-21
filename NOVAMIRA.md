# NOVAMIRA.md — site-specifieke conversie-instructie (hypnosetherapie.nu conceptdemo)

Doel: dèze one-pager foutloos vertalen naar native, visueel bewerkbare CrocoBuilder-elementen. Novamira MCP volgt deze regels bij de omzetting. De volgorde staat in AGENTS.md en luidt: eerst Global Style Tools, dan assets en basisstructuur, daarna de Theme Builder, en ten slotte header, footer en secties.

Belangrijk: dit bestand is herschreven voor het eigen ontwerp van deze site. De cijfertabellen van het BBs-basisdesign (section 80px, radius 12px, container 1152px, breakpoints 480/640px) gelden hier niet; onderstaande waarden zijn herleid uit css/style.css van deze repo en zijn leidend.

## 0. Vereiste invoer

- **css/style.css is verplichte invoer.** Reken vaste waarden altijd uit de werkelijke tokens in het aangeleverde bestand.
- **Inhoud is geen onderdeel van de conversie.** Ontbrekende bedrijfsgegevens blijven [placeholders]; de converter verzint nooit inhoud.

## 1. Import-scope van de Global Style Tools

- Importeer **het volledige css/style.css** in de CrocoBuilder Global Style Tools: de :root-tokens worden global styles en alle component-classes blijven als CSS-classes werken.
- Elementen houden hun oorspronkelijke classes (CSS-classes-veld van het element). Builder-instellingen alleen voor wat een class niet kan: structuur (Grid-kolommen, containerbreedte) en elementtypes.
- **Bij conflict wint de class**: geen inline builder-stijlen die een geïmporteerde class dupliceren.
- **Dark theme:** de site heeft een licht/donker-schakelaar (html[data-theme="dark"] overschrijft alle :root-tokens; toggle in main.js, voorkeur in localStorage). CrocoBuilder heeft hier geen native tegenhanger voor. Conversiebesluit vóór start: (a) donkerthema laten vallen en alleen het lichte palet omzetten, of (b) de tokenswitch als kleine custom snippet behouden. Standaard bij deze droogproef: optie (a), tenzij de opdrachtgever anders zegt.
- **Fonts:** --font-head is "Fraunces" (serif), --font-body is "Inter". Beide laden nu via een Google Fonts-CDN-link in de head. De standaardregel is: geen CDN-font, zelf hosten als woff2. Voor de droogproef is het conversiebesluit: fonts zelf hosten (woff2 via de mediatheek) of de bestaande CDN-link overnemen; kies zelf-hosting zodra de licentiebestanden er zijn, tot die tijd is de CDN-link de werkende tussenoplossing.

## 2. Berekende CSS-waarden naar builder-instellingen

Alle waarden herleid uit css/style.css van deze site (root 16px):

| CSS | Vaste waarde |
|---|---|
| scroll-padding-top: calc(--header-h 68px + --notice-h 38px + 12px) | 118px |
| --header-h / --notice-h | 68px / 38px (sticky header top: 38px, notice sticky top: 0) |
| .container | max 1120px, padding-inline 24px (netto content 1072px) |
| .container-narrow | max 820px, maar #autisme en #lezingen overschrijven naar 1120px |
| .section padding | 96px 0 desktop, 72px 0 t/m 900px |
| .hero padding | 80px 0 120px desktop; 64px 0 96px t/m 760px |
| .hero min-height | calc(100svh - 106px) (header 68 + notice 38) |
| --radius / --radius-sm | 20px / 12px |
| --shadow / --shadow-lg | 0 10px 30px rgba(44,35,64,.08) / 0 24px 60px rgba(44,35,64,.14) |
| --ease | cubic-bezier(0.22, 1, 0.36, 1) |
| .hero-title clamp(2.6rem, 7.5vw, 4.8rem) | 41.6px mobiel t/m ~555px, lineair tot 76.8px vanaf ~1024px viewport |
| .section-title clamp(1.7rem, 3.4vw, 2.4rem) | 27.2px t/m ~800px, lineair tot 38.4px vanaf ~1129px viewport |
| .hero-subtitle clamp(1.05rem, 2.2vw, 1.3rem) | 16.8px t/m ~764px, lineair tot 20.8px vanaf ~945px; max-width 620px |
| line-height | body 1.65; .hero-title 1.05; .section-title 1.2 |
| .btn padding/radius | 14px 30px, radius 999px (pill) |
| .nav-list a | padding 8px 12px, radius 999px |

Kleur-tokens (light theme): --bg #faf6ef, --bg-alt #f3ecdf, --bg-card #ffffff, --bg-accent #2c2340, --text #2c2340, --text-soft #5d5470, --text-on-accent #f5efe4, --primary #7c5cbf, --primary-deep #5d3fa3, --primary-soft #ece4fa, --gold #c9973f, --link #5d3fa3, --link-visited #8a4fb8, --border #e6ddcb. Donkerthema in html[data-theme="dark"] (alleen relevant bij conversiebesluit 1b).

**Breakpoints deze site:** 900px (kaarten naar 1 kolom, sectie 72px), 760px (mobiel menu, grids naar 1 kolom, hero kleiner, footer kolom), 600px (lightboxknoppen), 400px (container padding 18px, knoppen 100% breed, kaart padding 26px 22px). Stel de builder custom breakpoints in op 900/760/400; kan dat niet, kies de dichtstbijzijnde builder-breakpoints en controleer visueel.

**Statussen en gedrag (hover/focus):** kleuren uit de CSS, niet zelf kiezen:

| State | Waarde |
|---|---|
| .nav-list a:hover/:focus | kleur --text, achtergrond --primary-soft |
| a.nav-cta:hover | achtergrond --primary-deep, tekst #fff |
| .btn-primary:hover | achtergrond --primary-deep, translateY(-2px), shadow 0 14px 32px rgba(124,92,191,.42) |
| .card:hover | translateY(-6px), shadow-lg |
| .faq-item summary:hover | kleur --primary |
| .section-accent .btn-primary | achtergrond #fff, tekst --bg-accent (in de accent-sectie!), hover #f0e9ff |

## 3. Grids, gaps en tussenstanden

- **.cards (diensten en werkwijze):** repeat(3, 1fr), gap 24px. Onder 900px: 1 kolom met max-width 560px gecentreerd. Er is geen 2-koloms-tussenstand in dit ontwerp; bouw dus 3 kolommen desktop en 1 kolom vanaf 900px.
- **.about-grid (over):** 240px 1fr, gap 36px. Onder 760px: 1 kolom, foto max 220px gecentreerd.
- **.lezingen-grid:** 1fr auto, gap 40px; poster vast 300px breed. Onder 760px: 1 kolom, poster 260px gecentreerd.
- **.contact-grid:** 1fr 1fr, gap 44px binnen .contact-card (max 920px, padding 36px). Onder 760px: 1 kolom, kaart max 560px, padding 26px 22px.
- **.pricing-card:** max 560px gecentreerd.
- Gaps komen uit de classes; niet opnieuw als builder-getal invullen.

## 4. Secties, container en data-section-attributen

De negen secties met anker-id en data-section (label = naam van het CrocoBuilder-blok, tag section, id en classes meenemen als blokattributen):

| id | data-section | Bijzonderheden |
|---|---|---|
| hero | hero | Golfanimatie (hero-waves svg) is decoratief; behouden als afbeelding/svg-blok of vervangen door statische variant, animatie is geen builder-feature |
| diensten | services | 3 kaarten zonder afbeeldingen, card-icon inline svg's |
| over | about | about-grid: ronde portretfoto (aspect 484/577, border 5px --primary-soft) naast lange tekst |
| werkwijze | services | 3 kaarten mét afbeeldingen (card-img bloedt uit boven de kaart: width calc(100% + 60px), margin -34px -30px 22px; onder 760px -26px -22px 18px), card-featured heeft gradient + --primary-rand |
| prijzen | pricing | 1 gecentreerde kaart met lijst |
| autisme | text | platte tekstsectie (container-narrow, effectief 1120px) |
| lezingen | posts | tekstkolom + posterfoto; Google Maps is een gewone link (geen embed) |
| faq | faq | 3 details/summary-items, alle items dicht als default |
| contact | contact | accent-sectie (#2c2340), kaart met adres/tel/mailto-links + foto; knoppen: .section-accent .btn-primary is wit met donkere tekst |

- **.container** is de containerinstelling van het template: max 1120px, padding-inline 24px. Niet per Block herhalen.
- Kaarten binnen een sectie als Grid-element; elke kaart een Block met tag article.

## 4b. Header, footer en notice-balk (Theme Builder)

| HTML | CrocoBuilder |
|---|---|
| .notice-bar (goudkleurig, sticky top 0, min-hoogte 38px) | aparte boven-pagina-regio of bovenaan in de header-template, altijd vóór .site-header |
| header.site-header | Block met tag header; sticky top 38px, hoogte 68px, backdrop blur 14px, onderrand --border |
| .header-inner | Flex-container (space-between, gap 16px) |
| .brand + inline svg (brand-mark) | Link-element met class; het sv-logo kan als inline svg-tekst of afbeelding mee |
| nav.main-nav > ul.nav-list | Nav Menu-element met class main-nav; menu-items krijgen de nav-lijst-styling via de geïmporteerde CSS |
| a.nav-cta (Contact-knop, class op de a) | standaard een apart Link-element met classes nav-cta btn btn-primary naast het Nav Menu; menu-item met extra CSS-klassen alleen als de gegenereerde menu-HTML de classes aantoonbaar op de <a> zet |
| footer.site-footer > .footer-inner | Block met tag footer; Flex-wrap met twee Text-elementen (footer-brand, footer-note), @760px kolom |
| .theme-toggle | alleen meenemen bij conversiebesluit dark theme (1b), anders vervallen |

De skip-link (href="#main") en main met id="main" zitten in het paginatemplate (body-regio Theme Builder), niet in header- of footer-template.

## 5. Knoppen, navigatie, FAQ en formulieren

- CrocoBuilder kent geen apart Button-element: **.btn .btn-primary, .btn-ghost en .btn-outline worden Link-elementen met die classes**; tekstkleur #fff bij btn-primary (in de accent-sectie: witte knop, tekst --bg-accent, zie de tabel in regel 2).
- **FAQ:** details/summary worden een Collection-element met gedrag Accordion, default alle items dicht. Chevron-vierkant (faq-chevron) is een CSS-element; bij een native accordion zonder chevron-plugin is de pijl eventueel de builder-variant accepteren.
- **Formulieren:** deze site heeft er geen. Contact is mailto/tel: dat blijft zo (contact-zonder-formulier-regel); JetFormBuilder alleen als de opdrachtgever later een formulier vraagt.
- **JavaScript-features die geen builder-tegenhanger hebben** (alle uit js/main.js): reveal-on-scroll (IntersectionObserver), lightbox met deler-knop en toetsenbordbediening, mobiel hamburgermenu, FAQ één-tegelijk-open, theme-toggle. Conversiebesluit per feature: (a) laten vervallen voor de droogproef, of (b) als kleine custom snippet in het paginatemplate behouden. Standaard: mobiel menu overnemen uit de builder, FAQ-accordion via Collection, overige vallen weg, behalve als de opdrachtgever ze expliciet wil.

- **Custom HTML-blokken voor elementen zonder builder-tegenhanger:** de hero-animatie (concentrische cirkels / hero-waves-svg) en vergelijkbare decoratieve of interactieve onderdelen die CrocoBuilder niet native kent, worden overgenomen als CrocoBuilder **HTML-element (custom HTML-blok)** binnen de bestaande sectie: exacte markup uit index.html van deze repo, styling via de geïmporteerde classes uit css/style.css, geen inline styles, BEM-classnamen intact. De sectie zelf blijft een Block met tag section met anker-id en data-section. Chirurgisch gebruiken: alleen per onderdeel dat de builder niet kan bouwen; wat in een HTML-blok zit is niet visueel bewerkbaar in de builder — de bewuste prijs voor 1-op-1-gedrag. Bijbehorend JavaScript (reveal, lightbox, themawissel) hoort bij één centraal snippet in het paginatemplate, niet gedupliceerd per blok.

## 6. Assets en head

- Zes foto's in gebruik, uploaden naar de WordPress Media Library: nynke-muntendam.png (over), trap-naar-binnen.jpg, quantum-hypnose.jpg, kinder-hypnose.jpg (werkwijze), events.jpg (lezingen), quantum-aarde.jpg (contact). Niet in gebruik (niet uploaden voor de conversie): info-avond-2025.png, schermopname-25076.png, schermopname-25077.png.
- Externe embeds: geen (alleen een gewone Google Maps-tekstlink, blijft link).
- Head/JSON-LD: deze HTML heeft geen JSON-LD. Eventuele SEO-plugin-module (LocalBusiness/FAQPage) mag als één bron worden toegevoegd; niet naast een eigen snippet.
- Meertaligheid: niet van toepassing (NL-only).

## 7. Volgorde van de omzetting

1. css/style.css volledig importeren in de Global Style Tools (tokens én classes eerst).
2. De zes foto's uploaden naar de Media Library; startpagina aanmaken.
3. Theme Builder: eerst paginatemplate met weergaveconditie (hele site), skip-link en main id="main" daarin; containerinstelling 1120px vastleggen.
4. Notice-balk, header en footer bouwen en aan het template toewijzen.
5. Body opbouwen: de negen secties via de data-section-tabel in regel 4, in dezelfde volgorde als de one-pager.

## 8. Prompt-aanpak: per fase één gerichte prompt

De omzetting verloopt beter in meerdere korte, gerichte prompts dan in één mega-opdracht. Voer per prompt precies één fase uit regel 7 uit, en laat elke fase bevestigen wat er is geland voordat de volgende prompt komt.

1. **Prompt 1 — stijlbasis (regel 7, stap 1):** vraag de volledige inhoud van css/style.css te importeren in de CrocoBuilder Global Style Tools; in deze prompt nog niets bouwen. Vraag daarna een bevestiging waarin de actuele waarden worden teruggenoemd van minimaal --bg, --bg-accent, --primary, --gold en beide fonts ("Fraunces", "Inter"). Zonder die bevestiging niet verder: afwijkende kleuren later in de conversie zijn vrijwel altijd een onvolledige of gedeeltelijk gelande import. Bestaat er al een eerdere import, dan die volledig vervangen, niet samenvoegen.
2. **Prompt 2 — media (stap 2):** de zes foto's uit regel 6 naar de Media Library en de startpagina aanmaken.
3. **Prompt 3 — Theme Builder (stap 3 en 4):** paginatemplate met weergaveconditie, skip-link, main id="main", container 1120px; daarna notice-balk (38px), header (68px, sticky top 38px) en footer toewijzen. Controleer expliciet de scroll-padding-top 118px (tabel regel 2) en dat elk sectie-blok het oorspronkelijke anker-id als blokattribuut krijgt (tabel regel 4); zonder die combinatie springen de ankermen (#diensten t/m #contact) weg achter de sticky header.
4. **Prompt 4 en verder — secties (stap 5):** hoogstens twee secties per prompt, via de data-section-tabel in regel 4; benoem per sectie de bloknaam (= data-section-label), tag section, anker-id én de classes als blokattributen. Id's of classes weglaten breekt tegelijk de ankernavigatie en de styling.
5. **Meetronde en fix-prompts:** bronsite naast WP-versie op 1440, 760 en 390, met de vaste kernchecks van deze site: pill-knoppen (radius 999px, padding 14px 30px), accent-contactsectie met witte knop en donkere tekst, zes foto's, FAQ dicht bij start, mobiel menu. Eén fix-prompt per bevinding, met de exacte waarde uit de tabellen in dit bestand; geen algemene opdrachten ("kleuren beter"), wel concrete ("importeer de volledige style.css opnieuw in de Global Style Tools", "herstel de scroll-padding-top op 118px").
6. **Gedrag en markup-controle:** de vastgestelde conversiebesluiten zijn leidend (dark theme: regel 1; JavaScript-features: regel 5). Wil de opdrachtgever tóch exact origineel gedrag (themawissel, lightbox, reveal, FAQ één-tegelijk-open), dan per feature één aparte prompt. Laat bij hardnekkige styling-verschillen de gerenderde WP-markup inspecteren: dragen de elementen hun classes daadwerkelijk, en heeft een builder-state (normal/hover/focus/visited) of inline instelling een geïmporteerde class overschreven? Bij conflict wint de class (regel 1). Blijft een fase na een fix-prompt fout, geef dan die hele fase-prompt opnieuw in plaats van losse puntcorrecties: een volledige her-import lost meer op dan tien losse class-correcties.
7. **Eén gesprek per conversie:** verbinding, gelande import en correctie-historie leven in het gesprek waarin de omzetting loopt. Een nieuwe chat of een hernieuwde koppeling betekent terug naar prompt 1.


## 9. Conversie-checklist volgende omzettingen (lessen uit de nynke02-wp-meetronde)

Deze punten gelden voor elke volgende omzetting. Cline en Devin checken ze vóór en tijdens de meetronde; de volgorde hieronder is de volgorde van afhandelen.

1. **@keyframes toetsen zodra de compile draait, niet pas achteraf.** De CrocoBuilder-compile schrijft scoping-prefixen binnen keyframe-selectors (letterlijk `@keyframes breathe{.hero-waves 0%{...}}`), wat ongeldig is per CSS-spec: browsers verwerpen de keyframes en elke animatie staat stil. Kopiëer vanaf het begin de geldige keyframes letterlijk uit de bron naar het overrides-bestand, met een `@media (prefers-reduced-motion: reduce)`-blok conform de bron.
2. **Na elke import niet alleen de markup controleren, maar ook de gediënde CSS en JS zelf**, het bestand dat de browser binnenkrijgt. Het keyframe-defect stond daarin en was in de pagina-render niet zichtbaar.
3. **Sandbox- en tabelregels:** nooit back-ups als .php in de Novamira-sandbox laten staan; de loader includeert daar alles en een herdeclaratie zet de hele support-laag stil met een .crashed-marker (back-ups hernoemen naar .php.txt en de marker verwijderen). De CrocoBuilder-SQL-tabellen (wp_cb_*) bevatten kale JSON zonder WordPress-slashing: lezen met json_decode($raw, true) of na stripslashes, schrijven met wp_json_encode. Postmeta (_crocoblocks_data) juist wel met addslashes(wp_json_encode(...)).
4. **Per component vóór de uitvoering classificeren welke behandelvorm geldt en die in het plan opnemen; dit scheelt de zoekweg per bevinding:**
   - document-attributen: content.__attrs = [{name: "attribuut", value: "..."}] op de node (ankers, aria-attributen, role);
   - bounded HTML in tekstinhoud (content.text) voor markup-spannen binnen een leaf (bijv. span.brand-tld);
   - the_content-filter voor runtime-onderdelen in de content (chevron, reveal-klassen, exacte hero-markup);
   - output-buffering rond de header-locatie-acties (jet-theme-core/theme-builder/render/header-location/before en /after) voor alles wat een button-root nodig heeft; CrocoBuilder beta.19 kent geen button- of html-elementtype.
5. **Triviale zaken vooraan af,** niet als slotbevindingen: sitetaal, paginatitel en meta description zijn in vijf minuten klaar en geven direct een correcte site.
6. **Meetregels:** cache-busters nooit gereserveerde namen geven (tb = trackback geeft een 404-titel in de meting); id-tellingen altijd met woordgrens, preg_match('~(?<![a-z0-9_-])id="X"~'), om vals alarm te vermijden (data-id bevat id="X" als substring).
7. **Cache- en opcache-discipline:** na elke file-write opcache_reset() + opcache_invalidate() + wp_cache_flush(); na elke meta/post-write clean_post_cache() + wp_cache_flush(). Meten via wp_remote_get met cache-buster naast een echte-browser-render (apify) om ook het JS-gedrag te verifiëren.
