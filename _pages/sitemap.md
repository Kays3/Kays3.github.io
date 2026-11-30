---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: false
---

<ul>
{% for route in site.data.translated_routes %}
  {% assign entry = site.pages | where: "url", route | first %}
  <li><a href="{{ route | relative_url }}">{{ entry.title | default: site.data.languages.en.home }}</a></li>
{% endfor %}
</ul>

[XML sitemap]({{ '/sitemap.xml' | relative_url }})
