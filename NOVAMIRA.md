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
