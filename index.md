---
layout: default
title: Verkstaden
permalink: /
---

<section class="flyer-intro" aria-label="Introduktion">
  <h2 class="flyer-rubrik"><span class="flyer-liten">på</span> bänken <span class="flyer-liten">just</span> nu<span class="flyer-punkt">.</span></h2>

  <p class="flyer-oppen"><span class="flyer-spok" aria-hidden="true">öppen</span>Verkstaden <span class="flyer-ar">är</span> <strong>öppen.</strong></p>

  <p class="flyer-text">Här samlar jag <strong class="flyer-stor">berättelser</strong> medan de fortfarande är <em>under arbete</em> — <strong>utkast,</strong> <strong class="flyer-mellan">fragment</strong> och anteckningar, sida vid sida med det som faktiskt blev <strong class="flyer-stor flyer-neon">färdigt.</strong> Inget här behöver låtsas vara mer klart än det är.</p>

  <p class="flyer-org">så här är det <strong>organiserat:</strong></p>

  <ul class="flyer-hyllor">
    <li><span class="flyer-spok" aria-hidden="true">berättelser</span><a href="{{ '/berattelser/' | relative_url }}">Berättelser</a><span class="flyer-kolon">:</span> längre texter och projekt, i läsordning</li>
    <li><span class="flyer-spok" aria-hidden="true">utkast</span><a href="{{ '/utkast-fragment/' | relative_url }}">Utkast &amp; fragment</a><span class="flyer-kolon">:</span> öppningar, scener och stycken som ännu inte hittat hem</li>
    <li><span class="flyer-spok" aria-hidden="true">inspiration</span><a href="{{ '/inspiration/' | relative_url }}">Inspiration &amp; referenser</a><span class="flyer-kolon">:</span> sparade bilder och referensmaterial i samlingar</li>
    <li><span class="flyer-spok" aria-hidden="true">färdigt</span><a href="{{ '/fardigt/' | relative_url }}">Färdigt</a><span class="flyer-kolon">:</span> det som är klart att läsa från början till slut</li>
  </ul>

  <p class="flyer-platsen">Platsen <span class="flyer-liten">jag</span> mina <strong>idéer</strong> bor på.</p>

  <div class="flyer-fot">
    <p class="flyer-datum"><span class="flyer-datum-etikett">senast uppdaterad:</span> <strong>26 december 2026</strong></p>
    <div class="flyer-lada">
      <p><strong>verkstaden:</strong> berättelser:utkast&amp;fragment:inspiration:färdigt</p>
      <p>under arbete — sida vid sida med det färdiga. inget låtsas vara mer klart än det är.</p>
    </div>
    <svg class="flyer-mal" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="17" class="flyer-mal-karna"/></svg>
  </div>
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
