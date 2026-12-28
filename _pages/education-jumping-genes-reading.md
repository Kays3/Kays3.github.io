---
lang: en
title: "Jumping genes in fish: a reading guide"
description: "A guided reading list on transposable elements in fish and other vertebrates, from Shigehiro Kuraku's lamprey study to genome-wide surveys of horizontal transfer."
permalink: /education/reading/jumping-genes/
return_url: /education/marine-life/
return_label: "Back to Marine life"
author_profile: false
---

<p class="page-intro">Transposable elements are stretches of DNA that can move or copy themselves within a genome. Sometimes they also appear to have crossed from one species to another. This guide follows that question through the work of Shigehiro Kuraku and related studies of fish and other vertebrates.</p>

<style>
.reading-figure { display: block; max-width: 34rem; margin: 1rem 0 1.5rem; }
.reading-figure img { width: 100%; height: auto; border-radius: .5rem; }
.reading-figure--tall { max-width: 20rem; }
.page__content .reading-figure figcaption { font-size: 1rem; line-height: 1.5; }
.reading-filter { border: 1px solid var(--kd-line); border-radius: .5rem; padding: .8rem 1rem; margin: 1rem 0; }
.reading-filter p { margin: 0 0 .6rem; }
.reading-filter button { font: inherit; min-height: 2.65rem; padding: .35rem .8rem; margin: 0 .4rem .5rem 0; border: 1px solid var(--kd-ink); border-radius: .4rem; background: transparent; color: var(--kd-ink); cursor: pointer; }
.reading-filter button[aria-pressed="true"] { background: var(--kd-ink); color: var(--kd-paper); }
.reading-match { border-left: 4px solid var(--kd-ocean); padding-left: .6rem; background: var(--kd-surface); color: var(--kd-ink); scroll-margin-top: 6rem; }
.gene-movement { display: block; max-width: 46rem; margin: 1rem 0 1.5rem; padding: 1rem; border: 1px solid var(--kd-line); border-radius: .5rem; background: var(--kd-surface); color: var(--kd-ink); }
.gene-movement__panels { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); gap: 1rem 1.5rem; }
.gene-movement__title { margin: 0 0 .4rem; }
.gene-movement svg { display: block; width: 100%; height: auto; }
.gm-line { stroke: var(--kd-ink); stroke-width: 3; }
.gm-gene { fill: var(--kd-ocean); }
.gm-element { fill: var(--kd-coral); }
.gm-stripes { stroke: var(--kd-surface); stroke-width: 3; }
.gm-old, .gm-path { fill: none; stroke: var(--kd-coral); stroke-width: 2.5; stroke-dasharray: 6 5; }
.gm-match { fill: none; stroke: var(--kd-ink); stroke-width: 2.5; opacity: 0; }
.gm-label { fill: var(--kd-ink); font-size: 16px; }
.gm-question { fill: var(--kd-ink); font-size: 24px; font-weight: 700; }
.gm-mover { transform: translateX(110px); }
.gene-movement[data-step="1"] .gm-mover { transform: none; }
.gene-movement[data-step="1"] :is(.gm-old, .gm-path), .gene-movement:is([data-step="1"], [data-step="2"], [data-step="3"]) .gm-route { opacity: 0; }
.gene-movement[data-step="3"] .gm-match { opacity: 1; }
.gene-movement__controls { margin: .8rem 0; }
.gene-movement button { font: inherit; min-height: 2.75rem; padding: .35rem .9rem; margin: 0 .4rem .4rem 0; border: 1px solid var(--kd-ink); border-radius: .4rem; background: transparent; color: var(--kd-ink); cursor: pointer; }
.gene-movement__steps li { padding-left: .5rem; border-left: 4px solid transparent; }
.gene-movement__steps li[aria-current] { border-left-color: var(--kd-ocean); background: var(--kd-paper); }
.page__content .gene-movement figcaption { font-size: 1rem; line-height: 1.5; }
@media (prefers-reduced-motion: no-preference) {
.gene-movement[data-step="2"] .gm-mover { animation: gm-jump 2.4s ease-in-out; }
.gene-movement[data-step="3"] .gm-match, .gene-movement[data-step="4"] .gm-route { animation: gm-appear 1.2s ease-out; }
.gene-movement.is-paused * { animation-play-state: paused !important; }
}
@keyframes gm-jump { 0% { transform: translate(0, 0); } 50% { transform: translate(55px, -45px); } 100% { transform: translate(110px, 0); } }
@keyframes gm-appear { from { opacity: 0; } to { opacity: 1; } }
.reading-video { max-width: 34rem; margin: 1rem 0 1.5rem; }
</style>

<nav class="education-jumps" aria-label="Sections of this guide">
<a href="#about">About</a> <a href="#movement">Two kinds of movement</a> <a href="#conclusions">Conclusions</a> <a href="#reading-order">Reading order</a> <a href="#kuraku">Kuraku’s work</a> <a href="#related">Related work</a> <a href="#evidence">Weighing the evidence</a> <a href="#credits">Image and video credits</a>
</nav>

<div class="reading-filter" id="reading-filter" role="group" aria-labelledby="reading-filter-title" aria-describedby="reading-filter-note" hidden>
<p id="reading-filter-title"><strong>How much did the AI assistant read?</strong></p>
<p id="reading-filter-note">Mark papers by how much was read for this guide. This is not about access: look for “free copy” links to find papers anyone can open.</p>
<button type="button" data-label="" aria-pressed="true">No marking</button>
<button type="button" data-label="FULL" aria-pressed="false">Assistant read main text</button>
<button type="button" data-label="PART" aria-pressed="false">Assistant read part</button>
<button type="button" data-label="ABS" aria-pressed="false">Assistant read abstract only</button>
<p id="reading-filter-status" role="status"></p>
<button type="button" id="reading-filter-next" hidden>Go to next marked paper</button>
</div>
<script defer src="{{ '/assets/js/reading-guide.js' | relative_url }}"></script>

<figure class="reading-figure reading-figure--tall"><img src="{{ '/images/education/jumping-genes/maize-mutator.webp' | relative_url }}" width="650" height="793" alt="Close-up of an ear of corn. Some kernels are plain yellow and others are densely speckled with reddish brown." loading="lazy" decoding="async"><figcaption>Heavy spotting on some of these corn kernels reveals activity of the Mutator transposon system. This is one example, not a general explanation of kernel patterns. Photo: Damon Lisch, from <a href="https://doi.org/10.1371/journal.pbio.0040353">Gross 2006, PLoS Biology</a>, <a href="https://commons.wikimedia.org/wiki/File:PLoS_Mu_transposon_in_maize.jpg">via Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>.</figcaption></figure>

## About this guide {#about}

This is a selective review, not a systematic one. It was prepared on 28 December 2026 with Claude, an AI assistant, from PubMed, web and Crossref searches. Papers are grouped by shared ideas, which does not imply that their authors worked together. Every DOI was matched to a Crossref record.

The labels in brackets show how much of each paper the AI assistant read for this guide. They do not say whether a paper is free to read:

- **[FULL]**: the main text, but not the supplements.
- **[PART]**: selected sections of the full text.
- **[ABS]**: the abstract only.

**Free copy** links lead to a full version at PubMed Central that anyone can read, checked on 28 December 2026. A Creative Commons (CC) licence is named where one was confirmed. Without a named licence, assume that you can read the paper but not reuse it. A missing link means only that no free copy was confirmed.

Read the original paper before relying on a specific claim, especially where the label is [PART] or [ABS].

## Two kinds of movement {#movement}

A transposable element can move within the genome that carries it. That is different from crossing into another species, which none of the studies in this guide watched happen in nature.

{% include jumping-genes-movement.html %}

To see real movement within a genome, visit NASA's page [Watching "Jumping Genes" in Action](https://astrobiology.nasa.gov/news/watching-jumping-genes-in-action/). Its 10-second silent clip shows living bacteria in a laboratory glowing as an element leaves its place. The page explains the clip in text. It does not show transfer between species.

## Main conclusions {#conclusions}

1. **Kuraku's central paper on horizontal transfer is the 2012 lamprey and teleost study.** The searches found no other paper of his mainly about this topic. His later work on repeats is mostly about how genomes are organised.
2. **Horizontal transfer among fishes is well supported, but only by inference.** No study listed here watched an element move between species in nature.
3. **The route is unresolved.** Parasites, viruses, predation and shared habitat are all plausible.
4. **Living in water is not a sufficient explanation.** The broadest survey listed here found no general aquatic effect.

## Suggested reading order {#reading-order}

1. **Foundations:** Wells & Feschotte 2020, then Sotero-Caio 2017.
2. **How transfer is inferred:** Schaack 2010, then Peccoud 2018.
3. **The lamprey case:** de Boer 2007, Pocwierz-Kotus 2007, then Kuraku 2012.
4. **The parasite hypothesis:** Gilbert 2010, then Kambayashi 2022.
5. **Scale and the aquatic question:** Zhang 2020, then Muller 2025. Read these as a pair.
6. **Active elements:** Kawakami 2000, Inoue 2017, then Suzuki 2026.
7. **Genome organisation:** Yamaguchi 2023, Kuraku et al. 2026, then the Hox review.

**Short on time?** Read Kuraku 2012, Zhang 2020, Muller 2025 and Inoue 2017.

## Kuraku's work {#kuraku}

### Horizontal transfer

<figure class="reading-figure"><img src="{{ '/images/education/jumping-genes/lamprey-attached.webp' | relative_url }}" width="784" height="349" alt="Drawing of a dark, eel-shaped lamprey attached by its mouth to the side of a much larger fish." loading="lazy" decoding="async"><figcaption>A lamprey attached to a ray-finned fish. The drawing illustrates close contact. It is not evidence that DNA was transferred. Drawing: LadyofHats, <a href="https://commons.wikimedia.org/wiki/File:Lamprey_attached.png">Wikimedia Commons</a>, cropped from <a href="https://commons.wikimedia.org/wiki/File:Lamprey_illustration_side.png">the original</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a>.</figcaption></figure>

<div class="reading-video">
<p><strong>Watch a lamprey’s mouth and feeding habits explained.</strong> In this 2019 Voice of America report, U.S. Geological Survey biologist Scott Miehls describes how a sea lamprey attaches to a fish. The report is about controlling an invasive species, including killing and sterilising lampreys. It does not discuss DNA transfer.</p>
<p><a href="https://www.voanews.com/a/episode_most-dangerous-fish-4100411/6106105.html">Watch at Voice of America</a> (6 min 29 s, starts by itself) · <a href="https://www.voanews.com/a/6168171.html">Read the transcript</a> · <a href="https://www.youtube.com/watch?v=XqTKZnR9448">Watch on YouTube</a> (automatic English captions)</p>
</div>

[Kuraku, Qiu & Meyer 2012](https://doi.org/10.1093/gbe/evs069) **[FULL]** · [free copy, CC BY 3.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC3516227/)

- **Observed:** The sea lamprey genome assembly contained thousands of similar copies of one Tc1 element, about 0.7% of the assembly. The element was also detected in two northern lampreys and some teleosts. It was not detected in hagfishes, southern lampreys, cartilaginous fishes, sturgeon or gar.
- **Inferred:** High similarity, a patchy distribution and conflict with the expected family tree point to repeated transfer. Nearly all surveyed fishes that lampreys feed on carried the element. Walleye was the exception.
- **Limitations:**
  - Support within the key group of the tree was mostly weak, so the direction and number of transfers are poorly resolved.
  - The authors call the vector unknown.
  - Similar sequences occur in a blood fluke, a protozoan fish parasite and the sea louse, so a third species could be the source.
  - Failing to detect an element does not prove that it is absent.
  - Records of which fishes lampreys feed on are incomplete.

### Repeats and genome organisation

- [Ishijima et al. 2017](https://doi.org/10.1093/dnares/dsw053) **[FULL]** · [free copy, CC BY-NC 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC5381345/): Laboratory mapping placed a repeat on nearly all Arctic lamprey chromosomes. Its location was observed directly. Its origin and spread are inferred.
- [Smith et al. 2013](https://doi.org/10.1038/ng.2568) **[PART]** · [free copy](https://pmc.ncbi.nlm.nih.gov/articles/PMC3709584/): The sea lamprey genome paper, with Kuraku as a co-author, put repeats at 34.7% of the assembly. The authors consider this a likely underestimate.
- [Hara et al. 2018](https://doi.org/10.1038/s41559-018-0673-5) **[ABS]**: Shark genomes are large, at 3.8–6.7 billion bases, and the study recovered Hox C genes.
- [Yamaguchi et al. 2023](https://doi.org/10.1101/gr.276840.122) **[PART]** · [free copy, CC BY-NC 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC10620051/): In the zebra shark, longer chromosomes carry more interspersed repeats and fewer simple tandem repeats. Repeats have heavily invaded the Hox C cluster, yet most of its genes are still transcribed.
- [Kuraku et al. 2026](https://doi.org/10.1101/gr.281149.125) **[ABS]**; [preprint](https://doi.org/10.1101/2025.06.08.657570) **[PART]**, free to read on bioRxiv. The assistant read the preprint partly through automated summaries. Repeats accumulate in the elongated regions of larger shark, skate and ray genomes. The preprint reports repeat coverage of 61.2% in red stingray and 63.9% in whitebelly skate. This association does not show that the elements caused the genomes to grow.
- [Kuraku 2026, Hox review](https://doi.org/10.2108/zs250058) **[ABS]**: Hox clusters are described as poor in repeats and constant in size, with rare exceptions. Fewer insertions and stronger selection against insertions could produce the same pattern.

### Two co-authored teleost papers

<figure class="reading-figure"><img src="{{ '/images/education/jumping-genes/medaka.webp' | relative_url }}" width="800" height="532" alt="A small, slender golden fish with a large eye, swimming in front of blurred green plants." loading="lazy" decoding="async"><figcaption>Medaka, <em>Oryzias latipes</em>, the species in the Teratorn studies. The photo shows the species, not evidence of transfer. Photo: NOZO, <a href="https://commons.wikimedia.org/wiki/File:Nihonmedaka.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>. Colour adjusted by Togabi in 2019.</figcaption></figure>

- [Suzuki et al. 2026](https://doi.org/10.1101/gr.281813.125) **[PART]** · [free copy, CC BY-NC 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC13431155/): New medaka assemblies resolved 121 copies of the giant element Teratorn. Most copies follow the history of the strains, which supports ordinary inheritance. Occasional horizontal transfer is only suggested, for one subtype.
- [Kabir et al. 2022](https://doi.org/10.1073/pnas.2121469119) **[PART]** · [free copy, CC BY-NC-ND 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC9191631/): A sex-linked group of genes moved repeatedly in *Takifugu* pufferfish and is flanked by transposable elements. The authors favour recombination between repeats as the explanation. This is movement within genomes, **not horizontal transfer**.

## Related work {#related}

### Fish Tc1 elements before 2012

- [Ivics et al. 1997](https://doi.org/10.1016/s0092-8674(00)80436-5) **[ABS]**: An element reconstructed from inactive salmon-family copies, *Sleeping Beauty*, could move in cultured fish and mammalian cells. This shows capability in cells, not transfer in nature.
- [de Boer et al. 2007](https://doi.org/10.1186/1471-2164-8-422) **[PART]** · [free copy, CC BY 2.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC2198921/): Salmonid genomes show bursts of transposon activity. Similar sequences occur in lamprey, frogs and the parasite *Schistosoma*. This is a direct precursor to Kuraku 2012.
- [Pocwierz-Kotus et al. 2007](https://doi.org/10.1016/j.gene.2006.10.020) **[ABS]**: Wider sampling weakened an earlier claim of transfer between fish and frogs. It also found one stronger candidate among perciform fishes.

### Scale and ecology

- [Gilbert et al. 2010](https://doi.org/10.1038/nature08939) **[FULL]** · [free copy](https://pmc.ncbi.nlm.nih.gov/articles/PMC3004126/): A blood-feeding bug and several tetrapods share four transposon families. The study includes contamination controls, but the evidence for a parasite route is circumstantial.
- [Zhang et al. 2020](https://doi.org/10.1038/s41467-020-15149-4) **[FULL]** · [free copy, CC BY 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC7070016/): At least 975 transfers were inferred across 307 vertebrate genomes, about 94% involving ray-finned fishes. The method excludes species that diverged within the last 120 million years, so it cannot address recent transfer between close relatives.
- [Muller et al. 2025](https://doi.org/10.1101/gr.280432.125) **[FULL]** · [free copy, CC BY-NC 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC12400950/): At least 6,043 transfers were inferred across 247 animals. The study also found an excess in ray-finned fishes, but no general aquatic effect. Relatedness was a strong predictor and habitat similarity a weaker one.
- [Hassan et al. 2024](https://doi.org/10.1186/s13100-024-00318-9) **[FULL]** · [free copy, CC BY 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC11008031/): Turtles, fishes and a frog share one hAT transposon. The donor and direction are unknown, and the proposed role of aquatic parasites is speculative.
- [Kambayashi et al. 2022](https://doi.org/10.1093/molbev/msac052) **[PART]** · [free copy, CC BY 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC9007160/): At least 54 transfers of the element BovB from snakes to frogs were inferred, concentrated in Madagascar. Parasites carried BovB, but direct transfer remains possible.
- [Ivancevic et al. 2018](https://doi.org/10.1186/s13059-018-1456-7) **[PART]** · [free copy, CC BY 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC6036668/): This study extends the question to retrotransposons. Its candidate L1 transfers between phyla all involve marine organisms.

### Active elements and a possible viral vehicle

- [Koga et al. 2000](https://doi.org/10.1093/genetics/155.1.273) **[ABS]**: The element *Tol2* occurs in 2 of 10 *Oryzias* species, with very little variation. This suggests that it arrived recently.
- [Kawakami et al. 2000](https://doi.org/10.1073/pnas.97.21.11403) **[ABS]** · [free copy](https://pmc.ncbi.nlm.nih.gov/articles/PMC17212/): Experiments directly showed *Tol2* moving in the zebrafish germ line.
- [Inoue et al. 2017](https://doi.org/10.1038/s41467-017-00527-2) **[PART]** · [free copy, CC BY 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC5601938/): Teratorn combines a transposon with a herpesvirus genome. Cell experiments supported its ability to move, and differences between medaka stocks suggest movement in living fish. The authors did **not** detect viral proteins, so spread by virus particles remains a hypothesis.
- [Inoue et al. 2018](https://doi.org/10.1186/s40851-018-0089-8) **[PART]** · [free copy, CC BY 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC5822658/): Elements resembling Teratorn occur across teleosts.

### Transfer of a host gene

- [Graham et al. 2008](https://doi.org/10.1371/journal.pone.0002616) **[ABS]** · [free copy, CC BY 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC2440524/): Lateral transfer is proposed to explain nearly identical antifreeze genes in herring, smelt and sea raven.
- [Graham & Davies 2021](https://doi.org/10.1016/j.tig.2021.02.006) **[ABS]**: The authors argue that the gene passed from herring to smelt. Accompanying transposable elements and disrupted gene order support that direction.

### Reviews and background

- [Schaack et al. 2010](https://doi.org/10.1016/j.tree.2010.06.001) **[ABS]** · [free copy](https://pmc.ncbi.nlm.nih.gov/articles/PMC2940939/): how horizontal transfer is detected.
- [Peccoud et al. 2018](https://doi.org/10.1002/bies.201700177) **[ABS]**: biases in large-scale surveys.
- [Gilbert & Feschotte 2018](https://doi.org/10.1016/j.gde.2018.02.007) **[ABS]** · [free copy](https://pmc.ncbi.nlm.nih.gov/articles/PMC6069605/): consequences of transfer, and viruses as possible vectors.
- [Wells & Feschotte 2020](https://doi.org/10.1146/annurev-genet-040620-022145) **[ABS]** · [free copy](https://pmc.ncbi.nlm.nih.gov/articles/PMC8293684/): the general biology of transposable elements.
- [Sotero-Caio et al. 2017](https://doi.org/10.1093/gbe/evw264) **[ABS]** · [free copy, CC BY-NC 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC5381603/): diversity in vertebrates, and pitfalls in annotation.
- [Chalopin et al. 2015](https://doi.org/10.1093/gbe/evv005) **[PART]** · [free copy, CC BY-NC 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC4350176/): a comparison of 23 vertebrate genomes. Transposable elements made up 6% of the genome in the pufferfish *Tetraodon* and 55% in zebrafish.
- [Gao et al. 2016](https://doi.org/10.1186/s13100-016-0059-7) **[ABS]** · [free copy, CC BY 4.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC4746887/): transposable elements and genome size in four teleosts.

## Weighing the evidence {#evidence}

| Evidence | What it can show | What it cannot show alone |
|---|---|---|
| Movement in a laboratory test | The element can move in that system | Movement between species in nature |
| Laboratory detection or mapping | Presence or location | True absence, or how the element arrived |
| Unexpectedly high similarity | Conflict with simple inheritance | Donor, direction or vector |
| Patchy distribution | Gain or repeated loss | Which of the two happened |
| Host and parasite overlap | A plausible contact route | That the parasite carried the element |

**Other explanations to rule out:** contamination, repeated loss, unusually slow evolution, mixed-up element subfamilies, unsampled intermediate hosts, and uneven genome assembly or annotation.

Stronger cases combine several checks. They compare the element's divergence with that of host genes, examine the surrounding sequence, find multiple copies in each genome and sample many species.

## Image and video credits {#credits}

All three photographs and artworks were converted to WebP for this page, at their original pixel size. The licences below apply to the images, not to the papers listed in this guide.

- **Spotted corn kernels:** [photo by Damon Lisch](https://commons.wikimedia.org/wiki/File:PLoS_Mu_transposon_in_maize.jpg), from [Gross 2006](https://doi.org/10.1371/journal.pbio.0040353), [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/). Changes: file format only.
- **Attached lamprey:** [drawing by LadyofHats](https://commons.wikimedia.org/wiki/File:Lamprey_attached.png), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Changes: already cropped on Wikimedia Commons from [a larger labelled drawing](https://commons.wikimedia.org/wiki/File:Lamprey_illustration_side.png), then file format.
- **Medaka:** [photo by NOZO](https://commons.wikimedia.org/wiki/File:Nihonmedaka.jpg), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Changes: colour adjusted on Wikimedia Commons by Togabi in 2019, then file format.
- **Two kinds of movement:** drawn in code for this guide with Claude, an AI assistant. It uses no outside artwork.
- **Lamprey video:** [A Most Dangerous Fish!](https://www.voanews.com/a/episode_most-dangerous-fish-4100411/6106105.html), Voice of America, reporter and camera Ailin Li, 22 November 2019. Linked only. This site does not host or embed a copy.
- **Bacteria clip:** linked only. Video by T.E. Kuhlman, University of Illinois at Urbana-Champaign, shown by NASA with the journal's permission.
