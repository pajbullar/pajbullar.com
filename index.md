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

<section class="bank" aria-label="Senast på bänken">
  <h2>Senast på bänken</h2>
  <p class="bank-undertext">Det som ligger framme just nu — senast rört överst.</p>
  <div class="bank-yta">
    <ul class="bank-papper">
    {% for text in site.posts limit: 5 %}
      <li>
        <a href="{{ text.url | relative_url }}">{{ text.title }}</a>
        <div class="meta">
          {% case text.shelf %}
            {% when 'berattelser' %}<span class="hylla-etikett">Berättelser</span>
            {% when 'utkast-fragment' %}<span class="hylla-etikett">Utkast &amp; fragment</span>
            {% when 'anteckningar' %}<span class="hylla-etikett">Anteckningar</span>
            {% when 'fardigt' %}<span class="hylla-etikett">Färdigt</span>
          {% endcase %}
          <span>{{ text.date | date: "%Y-%m-%d" }}</span>
        </div>
      </li>
    {% endfor %}
    </ul>
  </div>
  <div class="bank-ben" aria-hidden="true"><span></span><span></span></div>
  <div class="bank-golv" aria-hidden="true"></div>
</section>
