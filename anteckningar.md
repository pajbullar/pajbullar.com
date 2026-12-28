---
layout: default
title: "Anteckningar"
permalink: /anteckningar/
---

Karaktärer, platser, research och idéer som hör till berättelserna.

**[Inspiration & referenser]({{ '/inspiration/' | relative_url }})** — sparade bilder, stilar och stämningar att titta på igen.

{% assign texter = site.posts | where: "shelf", "anteckningar" %}
{% if texter.size > 0 %}
<ul class="textlista">
{% for text in texter %}
  <li><a href="{{ text.url | relative_url }}">{{ text.title }}</a> <span class="datum">{{ text.date | date: "%Y-%m-%d" }}</span></li>
{% endfor %}
</ul>
{% else %}
<p class="tomt">Här är det tomt på hyllan än så länge.</p>
{% endif %}
