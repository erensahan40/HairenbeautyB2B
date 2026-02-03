# Hairen Beauty B2B – Shopify Theme

Professioneel B2B Shopify-thema voor een haircare-producten leverancier. Geschikt voor **meer dan 500 producten**, volledig aanpasbaar via de Shopify theme editor en klaar voor groothandel/salon-klanten.

## Kenmerken

- **500+ producten**: Paginering (12–48 per pagina), filters op tags, snelle productgrid
- **Theme Editor**: Secties en instellingen zijn in Shopify aan te passen (kleuren, lettertypen, menu’s, hero, collecties, footer)
- **B2B**: Aankondigingsbalk, account/login, contactgegevens, optioneel “prijzen na inloggen”
- **Nederlands + Engels**: Vertalingen in `locales/nl.json` en `locales/en.default.json`
- **Responsive**: Mobiel, tablet en desktop

## Importeren via Git (GitHub)

1. **Nieuwe repository op GitHub**: [github.com/new](https://github.com/new) → naam bijv. `HairenbeautyB2B` → Create repository (geen README/ .gitignore toevoegen).
2. **Remote toevoegen en pushen** (vervang `JOUW-GEBRUIKERSNAAM` en `HairenbeautyB2B` door jouw repo):

   ```bash
   cd c:\Projects\HairenbeautyB2B
   git remote add origin https://github.com/JOUW-GEBRUIKERSNAAM/HairenbeautyB2B.git
   git push -u origin main
   ```

3. **Shopify importeren vanuit Git**: In Shopify Admin → Online Store → Themes → Add theme → **Connect from GitHub**. Koppel je GitHub-account, kies de repo en branch (`main`). Daarna kun je het thema bewerken en publiceren.

## Installatie in Shopify (ZIP)

1. **ZIP maken**: Comprimeer de map `HairenbeautyB2B` (zodat in de zip o.a. `config/`, `layout/`, `sections/`, `templates/`, `assets/`, `snippets/`, `locales/` zitten).
2. **Theme uploaden**: In Shopify Admin → **Online Store** → **Themes** → **Add theme** → **Upload ZIP**.
3. **Theme publiceren**: Na upload het thema **Customize** of **Publish** doen.

## Aanpassen in de Theme Editor

- **Kleuren & lettertypen**: Theme settings (onderste wieltje) → Kleuren, Typografie.
- **Header**: Logo, menu (bijv. “main-menu”), sticky aan/uit, aankondigingstekst.
- **Footer**: Logo, teksten, navigatiekolommen (blocks), contact (e-mail/telefoon uit theme settings).
- **Homepage**: Op de startpagina secties toevoegen/verwijderen/verslepen: Hero, Uitgelichte collectie, Rijke tekst.
- **Collectiepagina**: Aantal producten per pagina, filters (tags) aan/uit, leverancier, snel toevoegen.
- **Productpagina**: Toon/verberg leverancier.
- **B2B-instellingen**: Theme settings → B2B (contact e-mail/telefoon, optioneel “inloggen vereist voor prijzen”).

## Menu’s aanmaken

In **Shopify Admin** → **Online Store** → **Navigation**:

1. **Hoofdmenu** (bijv. “main-menu”): Home, Collecties, Over ons, Contact, etc.
2. **Footer** (bijv. “footer”): Algemene voorwaarden, Privacy, Retour, Contact.

De handle “main-menu” wordt in de header gebruikt; pas zo nodig de handle in de section settings aan.

## Ondersteuning voor veel producten

- **Paginering**: Standaard 24 producten per pagina (instelbaar 12–48) in Theme settings en in de collectie-sectie.
- **Filters**: Op collectiepagina’s kunnen klanten op tags filteren (aan/uit in de collectie-sectie).
- **Prestaties**: Lazy loading op afbeeldingen, eenvoudige productgrid zonder zware scripts.

## Bestandsstructuur (belangrijkste onderdelen)

```
config/          → settings_schema.json, settings_data.json
layout/          → theme.liquid
sections/        → header, footer, hero, featured-collection, collection, product, cart, rich-text, main-page, list-collections, search, 404
snippets/        → product-card, icon-*
templates/       → index.json, collection.json, product.json, page.json, cart.json, list-collections.json, search.json, 404.json, gift_card.liquid
templates/customers/ → login, register, account, order, addresses
assets/          → base.css, theme.css, theme.js, section-*.css, component-*.css
locales/         → nl.json, en.default.json
```

## Licentie

Eigen gebruik / Hairen Beauty. Aanpassen naar wens.
