---
permalink: /
title:
description: "Kaisar Dauyey is a physician and translational researcher: whole-person patient care, and the tissue, molecular, and microbial evidence that answers clinical questions."
author_profile: false
banner_quote: "There is only one corner of the universe you can be certain of improving, and that's your own self."
banner_quote_source: "https://podcasts.apple.com/ca/podcast/aldous-huxley-there-is-only-one-corner-of-the/id1723882003?i=1000774531837"
hero: open-art/hokusai-ryuto-banner.webp
hero_credit: hokusai-ryuto
hero_position: "center"
banner_size: research-art
hide_banner_title: true
redirect_from:
  - /about/
  - /about.html
  - /internal-work/
---

<div class="reading-home">
  <section class="reading-intro reading-intro--solo" aria-labelledby="home-title">
    <div>
      <div class="about-profile"><span class="about-name">Kaisar Dauyey</span></div>
      <p class="eyebrow">Physician and researcher</p>
      <h2 id="home-title">Questions from medicine.<br>Answers from biology.</h2>
      <p class="reading-lead">My work starts with a question about a person, a population, or an organism. I use clinical observation, genetics, and computation to understand what the evidence can tell us.</p>
      <p>My papers follow infections, cancer, immune disease, the brain, and the people who provide care. My doctoral thesis brings together ancient human genomes and the response of reef fish to a changing ocean.</p>
      <div class="reading-actions"><a class="about-button about-button--primary" href="/research/">Explore the research →</a><a class="text-link" href="/publications/">Read the papers →</a> <a class="text-link" href="#simulations">{{ site.data.home_study.en.simulations }} →</a> <a id="education" class="text-link" href="{{ '/education/' | relative_url }}">{{ site.data.languages.en.education }} →</a></div>
      <p class="reading-caption">MD, Nazarbayev University · PhD in Genetics, SOKENDAI<br>Postdoctoral research, Hokkaido University</p>
    </div>
  </section>
<section id="news" class="reading-section home-news" aria-labelledby="news-title">
  <h2 id="news-title">News</h2>
  <article>
    <p class="eyebrow"><time datetime="2026-12-28">28 December 2026</time> · Marine life</p>
    <h3>New reading guide: jumping genes in fish</h3>
    <p>Did pieces of DNA cross between lampreys and the fish they feed on? Follow the evidence through published papers, a step-by-step drawing and a linked video.</p>
    <div class="reading-actions"><a href="{{ '/education/reading/jumping-genes/' | relative_url }}">Open the reading guide</a> <a href="{{ '/education/marine-life/' | relative_url }}">More on marine life</a></div>
  </article>
</section>
{% include home-study.html %}

<section class="reading-next reading-next--cats" aria-labelledby="conversation-title"><figure class="reading-portrait reading-cats"><div class="cat-animation"><img src="{{ site.baseurl }}/images/about-cats-golden-kamui.webp" alt="Golden Kamui-inspired collage of black cats, tabbies, a black-and-white cat, and a calico by the Okinawa sea" width="896" height="1120" loading="lazy">{% for cat in (1..5) %}<img class="cat-blink cat-blink--{{ cat }}" src="{{ site.baseurl }}/images/about-cats-blink.webp" alt="" aria-hidden="true" width="896" height="1120" decoding="async">{% endfor %}</div><figcaption><span>Critical inspiration for research work.</span><button class="cat-animation-toggle" type="button" aria-pressed="false" hidden>Pause animation</button></figcaption></figure><div><p class="eyebrow">Collaboration</p><h2 id="conversation-title">What question are you working on?</h2><p>Tell me what you want to understand and what evidence you have.</p></div><a class="about-button about-button--primary" href="/contact/">Get in touch →</a></section>
  <nav class="reading-related" aria-label="More about Kaisar"><a href="/clinical-practice/">Clinical practice</a><a href="/diagnostic-medicine/">Diagnostic medicine</a><a href="/interests/">Fieldwork and interests</a><a href="/cv/">CV and training</a></nav>
{% include visitor-tracker.html %}
</div>
