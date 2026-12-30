---
layout: default
title: Välkommen
permalink: /
---

<section class="poster-intro" aria-label="Introduktion">
  <h2 class="poster-rubrik">på bänken just nu.</h2>

  <p class="poster-text">Här på hemsidan samlar jag <strong>berättelser</strong> medan de fortfarande är <em>under arbete</em> — <strong>utkast,</strong> <strong>fragment</strong> och anteckningar, sida vid sida med det som förhoppningsvis blir <strong>färdigt.</strong></p>

  <p class="poster-live">så här är det organiserat:</p>

  <ul class="poster-hyllor">
    <li><a href="{{ '/berattelser/' | relative_url }}">Berättelser</a><span>längre texter och projekt, i läsordning</span></li>
    <li><a href="{{ '/utkast-fragment/' | relative_url }}">Utkast &amp; fragment</a><span>öppningar, scener och stycken som ännu inte hittat hem</span></li>
    <li><a href="{{ '/inspiration/' | relative_url }}">Inspiration &amp; referenser</a><span>sparade bilder och referensmaterial i samlingar</span></li>
    <li><a href="{{ '/fardigt/' | relative_url }}">Färdigt</a><span>det som är klart att läsa från början till slut</span></li>
    <li><a href="{{ '/verktyg/' | relative_url }}">Verktyg</a><span>små verktyg att använda direkt på sidan</span></li>
  </ul>

  <p class="poster-datum"><span>senast uppdaterad:</span> <strong>31 december 2026</strong></p>
</section>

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
            {% when 'verktyg' %}<span class="hylla-etikett">Verktyg</span>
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
