# AGENTS.md — code-standaard voor deze repo

Dit bestand is de bron van waarheid voor alle AI-tools die aan deze repo werken (Mistral Code CLI, GitHub Copilot, Cursor, Vibe CLI, Cline, Devin, Novamira). De instructiebestanden .github/copilot-instructions.md en .cursor/rules/ verwijzen hiernaartoe; wijzig regels dus alleen hier.

## HTML-code-basis (CrocoBuilder-ready)

1. **Semantische HTML5 zonder onnodige wrappers.** Gebruik section, header, nav, article en footer. Geef secties, header en footer precies één .container voor de contentbreedte en gebruik daarbinnen alleen een extra Flex- of Grid-div waar de layout dat vereist, zoals .cards, .reviews en .faq. Dit komt overeen met CrocoBuilder Block- en Grid-elementen (en met Spectra- en Divi 5-containers).
2. **Eén centraal CSS-bestand met design tokens.** Alle styling zit in css/style.css. Kleuren, typografie, radius en spacing staan als tokens bovenaan in :root, inclusief de tekst-op-kleur-tokens (--color-on-primary, --color-on-accent: accentkleur is licht en vraagt donkere tekst) en de twee rand-tokens (--color-border voor decoratieve randen, --color-border-strong, minimaal 3:1, voor betekenisdragende randen). Voor een nieuwe klant pas je alléén het token-blok aan. Het token-blok bevat de per klant wisselende waarden (kleuren, fonts, radii, sectieruimte); herbruikbare typografie-details zoals line-heights van titels en em-schalingen staan bewust als literals bij hun component.
3. **Geen Tailwind-utility-soep, geen inline styles, geen JavaScript-frameworks.** De basis is pure HTML5 en vanilla CSS; alle class-namen volgen strikt BEM (blok__element--modifier). Schone component-classes zetten vele malen sneller om naar visueel bewerkbare stijlregels.

## Structuurconventies

- Elke sectie krijgt een anker-id, ook de hero (id="hero"), én een data-section-attribuut met het sectielabel. Vaste labels: hero, services, reviews, about, faq, contact, page-header, text, team, pricing, gallery, cta, posts, form, map. Nieuwe labels komen eerst hier.
- Heading-regels: precies één h1 per pagina, in de hero (one-pager) of in .page-header (subpagina's). Niveaus volgen de structuur (sectietitel h2, kaarttitel h3), de grootte komt uit de class; niveaus nooit overslaan.
- Elke klikbare actie krijgt expliciete knop-classes (btn btn--primary), ook de navigatie-CTA. Tekstkleur via de on-tokens.
- Optioneel reviews-blok tussen diensten en over: klantquotes als figure/blockquote met figcaption.
- Responsive: pas op smalle schermen voor secties alleen --space-section aan; de bestaande navigatiecompacting op 30em blijft behouden; de navigatie-CTA blijft op mobiel altijd zichtbaar; geen horizontale scrollbalk, ook niet op 360px.
- Standaard sectieprofiel (one-pager): hero, services, about, faq, contact. Reviews is optioneel en valt als eerste weg bij een limiet van vijf secties; secties worden expliciet meergegeven, niet afgeleid.
- AI-tools bedenken géén bedrijfsinhoud: ontbrekende bedrijfsgegevens, talen, dienstnamen, FAQ-antwoorden of formuliervelden blijven [placeholders] tot de opdrachtgever ze aanlevert.
- Astro is bewust geen onderdeel van de v1-basis, maar een logische latere stap voor echte component-hergebruik.

## Multi-pagina (vanaf de tweede pagina)

- Vaste structuur: /[pagina]/index.html met kebab-case namen.
- Alle interne links en assets root-relatief (/css/style.css, /#contact); links zonder .html (Cloudflare Pages stuurt de .html-versie door, dus met extensie kost elke klik een extra redirect). Root-relatieve paden werken niet via file://, preview dus altijd via een http-server.
- Root-relatieve paden zijn de standaard voor productie op een eigen domein; op een projectpad (zoals github.io/repo/) werken ze niet, de 404 op de docs-branch is die beperking bewust geaccepteerd.
- Subpagina's zetten de h1 in een gelabelde page-header-sectie (data-section="page-header") en verdere inhoud in gelabelde text-secties; 404.html en privacy/index.html zijn het patroon.
- De actieve link krijgt aria-current="page".
- Header en footer staan tussen vaste commentaar-markers (header:start/header:end, footer:start/footer:end) en zijn op elke pagina identiek (op aria-current na). Wijzig ze altijd op alle pagina's tegelijk; één AI-tool past anders maar één pagina aan.
- Breadcrumbs vanaf het tweede niveau: nav met ol, laatste item aria-current="page", plus een BreadcrumbList in de JSON-LD uit dezelfde tekst.

## Afbeeldingen

- Inhoudelijke beelden altijd als img met width en height; de alt-tekst beschrijft wat het beeld doet; decoratieve beelden krijgen alt="".
- loading="lazy", behalve de hero-afbeelding (fetchpriority="high").
- Formaat WebP, maximaal circa 2000px breed; bestanden in /assets/img/ met beschrijvende namen (die worden de titels in de Media Library).
- figure met figcaption alleen bij een echt inhoudelijk onderschrift.

## Formulieren (regel; niet standaard in het template)

- Versturen zonder JS-afhankelijkheid: form method="post" action="[endpoint]" naar een eigen endpoint. Standaardkeuze: een n8n-webhook (eigen stack); alternatief een Cloudflare Pages Function. Na versturen een bedankpagina met noindex.
- Elk veld heeft een label met for; browser-validatie (required, type="email", autocomplete); een verborgen honeypot-veld als spamfilter, geen captcha.
- Bij de verzendknop staat een privacyzin met link naar de privacypagina; een akkoord-vinkje alleen als de gegevens voor meer dan beantwoording worden gebruikt, en nooit vooraf aangevinkt.
- BEM: .form__field, .form__label, .form__input, .form__error.

## Externe embeds, widgets en statistieken

- Embeds (YouTube, Maps, Calendly, Instagram): klik-om-te-laden. Eerst een statische afbeelding met een gewone link naar de bron; de iframe (met title en loading="lazy") laadt pas na een klik.
- Eigen widgets alleen als extra laag: de HTML bevat altijd een fallback-link; scripts staan in /js/ met defer.
- Statistieken uitsluitend cookieloos, dan is geen cookiebalk nodig. Is een toestemmingsbalk onvermijdelijk, dan een eigen lichte balk met een even zichtbare weigeren-knop.
- Mededelingsbalk (bijv. vakantiesluiting): een statische aside met class notice en aria-label="Mededeling" boven de header. De tekst staat altijd in de HTML; wegklikken mag als JS-extra.

## Navigatie bij veel items

- Vanaf 5 items in de navigatie (inclusief CTA) krijgt mobiel een vast menupatroon dat ook zonder JS werkt; de CTA blijft erbuiten en altijd zichtbaar. Daaronder volstaat compactere links (het demo-menu met 4 items valt dus nog onder de drempel).
- Submenu's maximaal één niveau diep.

## Meertaligheid

- Per taal een eigen map (/en/, /ro/ ...) met een eigen lang-attribuut; op elke pagina hreflang-links inclusief x-default.
- De taalwissel bestaat uit tekstlinks in de taal zelf, geen vlaggen.
- Alle vaste UI-teksten (skip-link, aria-labels, 404-pagina, JSON-LD, og:locale) horen bij de vertaling.

## Head-blok per pagina (checklist)

- title-patroon: [Pagina] — [Bedrijfsnaam].
- Absolute canonical; absolute og:url en og:image (1200x630 in /assets/); og:locale; twitter:card summary_large_image.
- favicon.svg in de root; per klant aanvullen met favicon.ico en apple-touch-icon (180px).

## Sitemap, robots en preview-URL's

- Per klant een sitemap.xml met alle indexeerbare pagina's als absolute URL's (zonder 404- en bedankpagina's); activeer de Sitemap-regel in robots.txt.
- _headers zet X-Robots-Tag: noindex op alle *.pages.dev-URL's, zodat alleen het productiedomein indexeerbaar is.
- noindex is géén toegangsbeveiliging: *.pages.dev-preview-URL's zijn openbaar. Niet-openbare klantinhoud krijgt pas een preview nadat de toegang is afgeschermd (bijv. Cloudflare Access); test de preview zonder ingelogde sessie.
- Sitemap, llm.txt en navigatie bijwerken bij elke nieuwe pagina.

## Relaunch en oude URL's

- Inventariseer vóór het koppelen van het domein de bestaande URL's van de oude site (oude sitemap of crawl) en leid elke oude URL om met een permanente 301 in _redirects (Cloudflare Pages) of .htaccess (eigen server). Deze stap hoort standaard in de snelstart, vóór de domeinkoppeling.

## Wettelijke footer en privacy

- De footer bevat altijd bedrijfsnaam, vestigingsadres, e-mail, KvK-nummer en btw-identificatienummer, plus een link naar de privacypagina.
- De vaste privacypagina staat op /privacy/index.html met placeholderblokken; definitieve teksten laten controleren door iemand met juridische kennis.

## Fonts en iconen

- Standaard de system-ui-stack uit --font-family. Wil de klant een eigen font, dan zelf hosten als woff2 in /assets/fonts/ met font-display: swap, maximaal twee families, gekoppeld via --font-family. Geen Google Fonts of andere CDN-afhankelijkheid.
- Iconen als inline SVG met aria-hidden="true"; nooit icon-fonts.

## Pages CMS bij meerdere pagina's

- Per bewerkbare pagina een eigen entry in .pages.yml, met tekst en beelden als structured fields. Zonder fields opent Pages CMS de volledige HTML in de raw-file editor (incl. head, header en footer); activeer een entry dus pas nadat de fields zijn gemodelleerd. De klant bewerkt alleen die fields.

## Aanvullende regels

- Kerninhoud staat altijd statisch in de HTML; de pagina moet zonder JavaScript volledig leesbaar zijn.
- FAQ's als native details/summary-elementen.
- Geen CDN-afhankelijkheden.
- Toegankelijkheid: skip-link direct na body (href naar id="main" op main), tekstcontrast minimaal 4,5:1 voor gewone tekst en 3:1 voor grote tekst (WCAG 2.2 AA; test na elke klantpaletwissel óók gewone links op accentvlakken: op --color-accent geldt --color-on-accent, --color-primary haalt daar de 4,5:1 niet), randen: decoratief = --color-border, betekenisdragend = --color-border-strong, prefers-reduced-motion respecteren, zichtbare focusstijlen.
- SEO: JSON-LD-blokken (LocalBusiness en FAQPage) uit dezelfde placeholders vullen als de FAQ-sectie.
- Eén placeholder-notatie: alles tussen [ ]. Vaste lijst die [placeholder] blijft tot de opdrachtgever het aanlevert: bedrijfsgegevens, tweede taal en taalwissel-teksten, dienstnamen en FAQ-inhoud, formuliervelden, privacyteksten, eigen fonts, FAQ-openstand bij start. Vóór go-live levert zoeken op [ en op "voorbeeld" in de sitebestanden niets meer op (AGENTS.md en NOVAMIRA.md vallen erbuiten; in JSON-LD zijn [ en ] array-syntax zoals "mainEntity": [ en dus géén placeholders, valideer JSON-LD apart als JSON).

## Go-live-checklist

Deze checklist is een verplichte release-gate vóór de eerste productie-uitrol; de PR-validatie controleert alleen de oude naam en de sync, dus een groene PR betekent niet klaar voor livegang.

1. Geen [ of "voorbeeld" meer in de sitebestanden (*.html, css/style.css, llm.txt, robots.txt, sitemap.xml, .pages.yml); AGENTS.md en NOVAMIRA.md vallen erbuiten.
2. JSON-LD gevalideerd.
3. sitemap.xml, robots.txt en llm.txt bijgewerkt.
4. Redirects van de oude site getest.
5. .pages.yml bewust aan- of uitgezet.
6. Alle head-tags gevuld (canonical, og:url, og:image, og:locale, twitter:card).

## Werkwijze

- Eén klus = één branch; merge pas naar main na controle.
- De readme-branch bevat alleen documentatie en demo; sitemap.xml.example, _redirects.example, .clinerules, .vscode/tasks.json, _headers, .devcontainer, .cursor, .github (copilot-instructions, issue-sjablonen, pull request-sjablonen), assets/README.md en /privacy/index.html bestaan bewust alleen op main en worden niet gesynchroniseerd; uitzondering: .github/workflows/pr-validatie.yml is het tiende gesyncte bestand zodat ook readme-sync-PR's automatisch gecontroleerd worden. De tien gesyncte bestanden (css/style.css, 404.html, .pages.yml.example, llm.txt, AGENTS.md, NOVAMIRA.md, robots.txt, favicon.svg, .gitignore, .github/workflows/pr-validatie.yml) zijn identiek tussen de branches.
- De readme-branch is bewust onbeschermd (geen verplichte PR of statuscheck) zodat sync-pushes direct kunnen landen; de sync-check vergelijkt bewust negen content-bestanden, de workflow zelf is het tiende gesyncte bestand en controleert zichzelf niet.
- Eerst een audit (alleen rapporteren), daarna een fix met diff per wijziging; niets pushen zonder akkoord.
- Nooit twee AI-tools tegelijk actief op dezelfde repo.
- Elke PR wordt automatisch gecontroleerd door .github/workflows/pr-validatie.yml: toegevoegde regels in sitebestanden (*.html, css/, llm.txt, robots.txt) mogen de oude naam (BBs Site Template / bbss-site-template) niet bevatten; een PR naar readme faalt als de negen gesyncte content-bestanden na merge niet identiek aan main zijn; een main-PR die gesyncte bestanden wijzigt krijgt een waarschuwing dat de readme-sync volgt. De workflow zelf is het tiende gesyncte bestand en controleert zichzelf niet. Klantsites erven de workflow via de kopie en kunnen hem per klant verwijderen.

## CrocoBuilder-omzetting (waar van toepassing)

1. Importeer het volledige css/style.css (:root-tokens én álle component-classes) in CrocoBuilder Global Style Tools (CSS/JSON-import of MCP).
2. Laat Novamira eerst assets naar de WordPress Media Library uploaden en de benodigde pagina's aanmaken; JetEngine CPT's alléén als items afzonderlijk beheerd, hergebruikt of gearchiveerd moeten worden (NOVAMIRA.md regel 7).
3. Maak in de CrocoBuilder Theme Builder eerst het paginatemplate of conditieknooppunt aan met de juiste weergaveconditie, bouw daarna header en footer en wijs ze aan dat template toe, en zet ten slotte per pagina de HTML-secties om naar native Block-, Grid- en Link-elementen gekoppeld aan de geïmporteerde classes.
4. De gedetailleerde vertaalregels staan in NOVAMIRA.md; volg die bij elke omzetting.
