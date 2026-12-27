# Lowes skriverier — pajbullar.com

En organiserad verkstad för berättelser under arbete. Sajten är byggd med
[Jekyll](https://jekyllrb.com/) och publiceras gratis med GitHub Pages.
Ingen WordPress-plan behövs — bara domänen pajbullar.com.

## Ändra en text

Alla texter ligger i mappen `_posts/` som Markdown-filer, en fil per text.
Öppna filen, ändra texten, spara och pusha — GitHub bygger om sajten automatiskt.

Överst i varje fil finns några rader mellan `---`:

```yaml
---
layout: post
title: "Maskfri åker"
date: 2024-12-08
shelf: utkast-fragment
---
```

` shelf:` bestämmer vilken hylla texten står på. Giltiga värden:

- `berattelser` — Berättelser
- `utkast-fragment` — Utkast & fragment
- `anteckningar` — Anteckningar
- `fardigt` — Färdigt

Byt värde och pusha, så flyttar texten hylla.

## Skriva en ny text

1. Skapa en ny fil i `_posts/` med namnet `ÅÅÅÅ-MM-DD-kort-titel.md`,
   till exempel `2026-12-28-min-nya-berattelse.md`. Använd inga å, ä eller ö i filnamnet.
2. Kopiera början från en befintlig text och byt titel, datum och hylla.
3. Skriv texten i Markdown under den andra `---`-raden.
4. Committa och pusha.

Det finns också en mall i `_drafts/exempel.md`. Filer i `_drafts/` publiceras inte.

## Sidorna

- `index.md` — Verkstaden (startsidan, "På bänken just nu")
- `berattelser.md`, `utkast-fragment.md`, `anteckningar.md`, `fardigt.md` — hyllorna,
  listorna fylls i automatiskt från texternas `shelf:`
- `om-verkstaden.md` — Om verkstaden
- `_layouts/` och `assets/css/style.css` — utseende, ändra bara om du vill styla om

## Publicera på GitHub Pages (första gången)

1. Skapa ett nytt tomt repository på GitHub, till exempel `pajbullar`.
2. Pusha det här projektet dit:

   ```bash
   git remote add origin https://github.com/DITT-ANVANDARNAMN/pajbullar.git
   git push -u origin main
   ```

3. I repositoryt: **Settings → Pages → Build and deployment → Deploy from a branch**,
   välj `main` och `/ (root)`.
4. Under **Custom domain** ska det stå `pajbullar.com` (filen `CNAME` i projektet sköter det).
5. Peka DNS hos WordPress.com (där domänen är registrerad) till GitHub Pages:
   - Fyra A-poster för `@`: `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`
   - En CNAME-post för `www` till `DITT-ANVANDARNAMN.github.io`
   - Ta bort gamla A-/CNAME-poster som pekar mot WordPress.com.
6. När DNS-checken i GitHub blir grön: kryssa i **Enforce HTTPS**.

Lägg till domänen i GitHub (steg 4) innan du ändrar DNS (steg 5).
DNS-ändringar kan ta upp till ett dygn att slå igenom, oftast går det fortare.
Behåll WordPress-sajten tills den nya fungerar — den kostar inget.

## Förhandsvisa lokalt (valfritt)

Kräver Ruby:

```bash
gem install jekyll bundler
jekyll serve
```

Öppna sedan http://localhost:4000
