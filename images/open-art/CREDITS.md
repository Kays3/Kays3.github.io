# Open-access artwork

These images replace the AI-generated artwork on the home page and illustrate the Research page in all four languages. Each one is in the public domain, CC0 or CC BY. They were downloaded from Wikimedia Commons on 10 December 2026, checked against the licence recorded on each file page, and cropped, resized and saved as WebP for the web. Nothing else was changed, except in the *H. pylori* print, which was made for this site. Captions, licences and translated titles are in `_data/open_art.yml`.

| File | Work | Creator, date | Source | Licence | Processing |
| --- | --- | --- | --- | --- | --- |
| `hokusai-ryuto-banner.webp` | Pines and Waves at Ryūtō (琉球八景 龍洞松濤), *Eight Views of the Ryūkyū Islands* | Katsushika Hokusai, c. 1832; The Metropolitan Museum of Art | [Commons](https://commons.wikimedia.org/wiki/File:%E7%90%89%E7%90%83%E5%85%AB%E6%99%AF_%E9%BE%8D%E6%B4%9E%E6%9D%BE%E6%BF%A4-Pines_and_Waves_at_Ry%C5%ABt%C5%8D_(Ry%C5%ABt%C5%8D_sh%C5%8Dt%C5%8D),_from_the_series_Eight_Views_of_the_Ry%C5%ABky%C5%AB_Islands_(Ry%C5%ABky%C5%AB_hakkei)_MET_DP141128.jpg) | CC0 | Banner: 3:1 band from 30% of the height, paper margins trimmed |
| `hokusai-choko.webp` | Autumn Sky at Chōkō (琉球八景 長虹秋霽), same series | Katsushika Hokusai, c. 1832; The Metropolitan Museum of Art | [Commons](https://commons.wikimedia.org/wiki/File:%E7%90%89%E7%90%83%E5%85%AB%E6%99%AF_%E9%95%B7%E8%99%B9%E7%A7%8B%E9%9C%BD-Autumn_Sky_at_Ch%C5%8Dk%C5%8D_(Ch%C5%8Dk%C5%8D_sh%C5%ABsei),_from_the_series_Eight_Views_of_the_Ry%C5%ABky%C5%AB_Islands_(Ry%C5%ABky%C5%AB_hakkei)_MET_DP141127.jpg) | CC0 | Museum colour chart cropped off the bottom |
| `cajal-retina.webp` | Structure of the mammalian retina | Santiago Ramón y Cajal, 1901; Cajal Institute, CSIC | [Commons](https://commons.wikimedia.org/wiki/File:CajalMammalianRetina.tif) | Public domain | Archive caption cropped off the bottom |
| `haeckel-actiniae.webp` | Actiniae, plate 49 of *Kunstformen der Natur* | Ernst Haeckel, 1904 | [Commons](https://commons.wikimedia.org/wiki/File:Haeckel_Actiniae.jpg) | Public domain | Resized |
| `haeckel-discoidea.webp` | Discoidea, *Kunstformen der Natur* | Ernst Haeckel, 1904 | [Commons](https://commons.wikimedia.org/wiki/File:Haeckel_Discoidea.jpg) | Public domain | Resized |
| `darwin-tree-1837.webp` | "I think" tree, Notebook B | Charles Darwin, 1837 | [Commons](https://commons.wikimedia.org/wiki/File:Darwin_Tree_1837.png) | Public domain | Resized |
| `flemming-mitosis-plate.webp` | Plate IIIb, *Zellsubstanz, Kern und Zelltheilung* | Walther Flemming, 1882; scan by Wellcome Collection | [Commons](https://commons.wikimedia.org/wiki/File:Zellsubstanz,_Kern_und_Zelltheilung_Wellcome_L0060921.jpg) | CC BY 4.0 (Wellcome Collection) | Right-hand page cropped from the book spread |
| `fildes-the-doctor.webp` | *The Doctor* | Luke Fildes, 1891; Tate Britain | [Commons](https://commons.wikimedia.org/wiki/File:The_Doctor_Luke_Fildes_crop.jpg) | Public domain (the painter died in 1927) | Resized |
| `jomon-dogu.webp` | Dogū figurine, Final Jōmon period | Unknown artist, Japan, c. 1000–400 BCE; The Metropolitan Museum of Art, 1975.268.191 | [Commons](https://commons.wikimedia.org/wiki/File:Dog%C5%AB_Figurine_Final_J%C5%8Dmon_Period.jpg) | CC0 | Resized |

## *H. pylori* stencil print

`h-pylori-stencil-print.webp` is a two-colour print in the style of the bingata posters on the Education pages. It was made for this site on 10 December 2026 with a Python script (Pillow, NumPy, SciPy), without AI image generation. It combines two sources:

- **Tissue (vermilion):** Henry Gray, *Anatomy of the Human Body* (1918), fig. 1053, a section of stomach mucosa near the cardiac orifice (after v. Ebner and J. Schaffer; ×45). [Commons](https://commons.wikimedia.org/wiki/File:Gray1053.png), public domain. The figure labels were removed, the drawing was enlarged and thresholded into a stencil, and the bottom muscle layer was cropped.
- **Bacteria (indigo):** Yutaka Tsutsumi, Department of Pathology, Fujita Health University School of Medicine, an electron micrograph of *H. pylori* with multiple flagella (negative staining). [Commons](https://commons.wikimedia.org/wiki/File:EMpylori.jpg), marked "copyrighted free use". The cell outline and flagella were traced from the micrograph and placed three times, at different sizes and angles.

The wavy blue lines stand for the mucus layer. The bacteria are drawn far larger than the tissue; the caption says so. New contributions are offered under CC BY 4.0, to the extent that rights exist.

A file on Commons named `Hpylori.jpg` was considered and rejected: its description identifies it as *"Flexispira rappini"*, not *H. pylori*.

## Publications banner

`publications-screen.webp` (2000 × 747) was composed for this site on 10 December 2026 with a Python script (Pillow), without AI image generation. Five works stand side by side like the panels of a folding screen, one for each reading path on the Publications page: the *H. pylori* print (infection), Fildes's *The Doctor* (clinical medicine), the Jōmon dogū (ancient genomes), Haeckel's *Actiniae* (the reef thesis) and Cajal's retina (neuroscience). Each panel is a crop of the file listed above, framed in indigo on a washi-coloured ground. It replaces `papers/publications-journey-banner.jpg`, which stays in the repository. New contributions are offered under CC BY 4.0, to the extent that rights exist.
