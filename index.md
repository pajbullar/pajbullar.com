---
layout: default
title: Verkstaden
permalink: /
---

## På bänken just nu

Verkstaden är öppen.

Här samlar jag berättelser medan de fortfarande är under arbete — utkast, fragment och anteckningar, sida vid sida med det som faktiskt blev färdigt. Inget här behöver låtsas vara mer klart än det är.

Så här är det organiserat:

* **Berättelser** — längre texter och projekt, i läsordning
* **Utkast & fragment** — öppningar, scener och stycken som ännu inte hittat hem
* **Anteckningar** — personer, platser, research och idéer
* **Färdigt** — det som är klart att läsa från början till slut

Nån ska få höra dom. Det här är platsen där de blir till.

Senast uppdaterad: 26 december 2026

## Senast på bänken

<ul class="textlista">
{% for text in site.posts limit: 5 %}
  <li><a href="{{ text.url | relative_url }}">{{ text.title }}</a> <span class="datum">{{ text.date | date: "%Y-%m-%d" }}</span></li>
{% endfor %}
</ul>
