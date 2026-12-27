---
layout: default
title: "Berättelser"
permalink: /berattelser/
---

Varje berättelse får en egen sida med status, bakgrund och texterna i läsordning.

Status kan vara: idé, utkast, under bearbetning, vilar eller färdig.

{% assign texter = site.posts | where: "shelf", "berattelser" %}
{% if texter.size > 0 %}
<ul class="textlista">
{% for text in texter %}
  <li><a href="{{ text.url | relative_url }}">{{ text.title }}</a> <span class="datum">{{ text.date | date: "%Y-%m-%d" }}</span></li>
{% endfor %}
</ul>
{% else %}
<p class="tomt">Här är det tomt på hyllan än så länge.</p>
{% endif %}
