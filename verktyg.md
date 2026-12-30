---
layout: default
title: Verktyg
permalink: /verktyg/
---

Här samlar jag texter, projekt och idéer som jag vill dela med mig av eller helt enkelt bara komma ihåg. Läs och kommentera gärna.

Verktyg att använda direkt på sidan:

{% assign texter = site.posts | where: "shelf", "verktyg" %}
{% if texter.size > 0 %}
<ul class="textlista">
{% for text in texter %}
  <li><a href="{{ text.url | relative_url }}">{{ text.title }}</a> <span class="datum">{{ text.date | date: "%Y-%m-%d" }}</span></li>
{% endfor %}
</ul>
{% else %}
<p class="tomt">Här är det tomt på hyllan än så länge.</p>
{% endif %}
