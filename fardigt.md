---
layout: default
title: "Färdigt"
permalink: /fardigt/
---

Texter som har lämnat arbetsbänken.

{% assign texter = site.posts | where: "shelf", "fardigt" %}
{% if texter.size > 0 %}
<ul class="textlista">
{% for text in texter %}
  <li><a href="{{ text.url | relative_url }}">{{ text.title }}</a> <span class="datum">{{ text.date | date: "%Y-%m-%d" }}</span></li>
{% endfor %}
</ul>
{% else %}
<p class="tomt">Här är det tomt på hyllan än så länge.</p>
{% endif %}
