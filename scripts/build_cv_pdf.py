"""Generate the downloadable CVs from _pages/cv.md and its translations (requires reportlab, PyYAML, Pillow).

    python3 scripts/build_cv_pdf.py            # all languages
    python3 scripts/build_cv_pdf.py ja ru      # selected languages

English uses the built-in Helvetica. Russian, Kazakh and Japanese need TrueType
fonts with Cyrillic or Japanese glyphs; common macOS and Linux locations are
searched, or point CV_FONT_REGULAR / CV_FONT_BOLD / CV_FONT_ITALIC at your own.
"""
from pathlib import Path
import io
import os
import re
import sys
from html import unescape
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import yaml
from PIL import Image as PILImage
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether, Flowable, Table, TableStyle, Image

ROOT = Path(__file__).resolve().parents[1]
# Ryukyu palette (see _sass/_ryukyu.scss): indigo headings, vermilion accents.
INDIGO = "#26406e"
ACCENT = "#a3361c"

LANGUAGES = {
    "en": {"source": "_pages/cv.md", "output": "files/kaisar-dauyey-cv.pdf",
           "subtitle": "Curriculum vitae", "fonts": None},
    "ja": {"source": "_pages/ja/cv.md", "output": "files/kaisar-dauyey-cv-ja.pdf",
           "subtitle": "経歴書", "fonts": "japanese"},
    "ru": {"source": "_pages/ru/cv.md", "output": "files/kaisar-dauyey-cv-ru.pdf",
           "subtitle": "Резюме", "fonts": "cyrillic"},
    "kk": {"source": "_pages/kk/cv.md", "output": "files/kaisar-dauyey-cv-kk.pdf",
           "subtitle": "Түйіндеме", "fonts": "cyrillic"},
}

# First existing file wins. Japanese fonts here have a single weight, so bold and
# italic fall back to the regular face.
FONT_CANDIDATES = {
    "cyrillic": {
        "regular": ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
                    "/System/Library/Fonts/Supplemental/Arial.ttf", "/Library/Fonts/Arial.ttf",
                    "C:/Windows/Fonts/arial.ttf"],
        "bold": ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
                 "/System/Library/Fonts/Supplemental/Arial Bold.ttf", "/Library/Fonts/Arial Bold.ttf",
                 "C:/Windows/Fonts/arialbd.ttf"],
        "italic": ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Oblique.ttf",
                   "/System/Library/Fonts/Supplemental/Arial Italic.ttf", "/Library/Fonts/Arial Italic.ttf",
                   "C:/Windows/Fonts/ariali.ttf"],
    },
    "japanese": {
        "regular": ["/usr/share/fonts/opentype/ipaexfont-gothic/ipaexg.ttf",
                    "/usr/share/fonts/opentype/ipafont-gothic/ipagp.ttf",
                    "/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf",
                    "/usr/share/fonts/truetype/fonts-japanese-gothic.ttf",
                    "/System/Library/Fonts/Supplemental/Arial Unicode.ttf",
                    "/Library/Fonts/Arial Unicode.ttf", "C:/Windows/Fonts/msgothic.ttc"],
    },
}


def register_fonts(kind):
    """Return (regular, bold) font names for a language, registering TrueType files if needed."""
    if kind is None:
        return "Helvetica", "Helvetica-Bold"
    found = {}
    for style in ("regular", "bold", "italic"):
        override = os.environ.get(f"CV_FONT_{style.upper()}")
        paths = [override] if override else FONT_CANDIDATES[kind].get(style, [])
        path = next((p for p in paths if p and Path(p).is_file()), None)
        if path:
            found[style] = path
    if "regular" not in found:
        sys.exit(f"No {kind} font found. Install DejaVu Sans / IPAex Gothic, or set CV_FONT_REGULAR.")
    names = {}
    for style in ("regular", "bold", "italic"):
        name = f"CV-{kind}-{style}"
        if name not in pdfmetrics.getRegisteredFontNames():
            pdfmetrics.registerFont(TTFont(name, found.get(style, found["regular"])))
        names[style] = name
    pdfmetrics.registerFontFamily(names["regular"], normal=names["regular"], bold=names["bold"],
                                  italic=names["italic"], boldItalic=names["bold"])
    return names["regular"], names["bold"]


def resolve_liquid(text, lang):
    # The CV pages embed a few Liquid tags; render the ones they use.
    research = yaml.safe_load((ROOT / "_data/current_research.yml").read_text())
    text = re.sub(r"\{%.*?%\}", "", text)
    text = re.sub(r"\{\{\s*site\.data\.current_research\[cv_language\]\.body\s*\}\}",
                  lambda _: research.get(lang, research["en"])["body"], text)
    return re.sub(r"\{\{\s*site\.baseurl\s*\}\}", "", text)


class CircularPortrait(Flowable):
    def __init__(self, path, size=25 * mm):
        super().__init__()
        self.image = ImageReader(str(path))
        self.width = self.height = size

    def draw(self):
        canvas = self.canv
        size = self.width
        width, height = self.image.getSize()
        scale = max(size / width, size / height)
        canvas.saveState()
        clip = canvas.beginPath()
        clip.circle(size / 2, size / 2, size / 2 - 1)
        canvas.clipPath(clip, stroke=0)
        canvas.drawImage(self.image, (size - width * scale) / 2,
                         (size - height * scale) / 2,
                         width=width * scale, height=height * scale)
        canvas.restoreState()
        canvas.setStrokeColor(colors.HexColor(ACCENT))
        canvas.circle(size / 2, size / 2, size / 2 - 1, stroke=1, fill=0)


def rich(text):
    # Keep prose and emphasis; translate Markdown links into clickable PDF links.
    text = re.sub(r'<a\s+href="([^"]+)"[^>]*>(.*?)</a>',
                  lambda match: f"[{match.group(2)}]({match.group(1)})", text, flags=re.S)
    text = re.sub(r"<(?!/?(?:em|strong)\b)[^>]+>", "", text)
    text = escape(unescape(text))
    for tag, target in [("em", "i"), ("strong", "b")]:
        text = text.replace(f"&lt;{tag}&gt;", f"<{target}>").replace(f"&lt;/{tag}&gt;", f"</{target}>")
    text = re.sub(r"\*\*(.*?)\*\*", r"<b>\1</b>", text)
    def link(match):
        label, url = match.groups()
        if url.startswith("/"):
            url = "https://kays3.github.io" + url
        return f'<link href="{url}" color="#2a4a7f">{label}</link>'
    return re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, text.strip())


def build(lang):
    config = LANGUAGES[lang]
    regular, bold = register_fonts(config["fonts"])
    wrap = {"wordWrap": "CJK"} if lang == "ja" else {}
    raw = (ROOT / config["source"]).read_text().split("---", 2)[2]
    raw_sections = re.split(r"^## (.+)$", raw, flags=re.M)
    sections_raw = dict(zip(raw_sections[1::2], raw_sections[2::2]))
    source = resolve_liquid(raw, lang)
    sections = re.split(r"^## (.+)$", source, flags=re.M)
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle("CVTitle", fontName=bold, fontSize=23, leading=28, textColor=colors.HexColor(INDIGO), spaceAfter=5))
    styles.add(ParagraphStyle("CVSection", fontName=bold, **wrap, fontSize=12, leading=16, textColor=colors.HexColor(INDIGO), spaceBefore=10, spaceAfter=6, keepWithNext=True))
    styles.add(ParagraphStyle("CVBody", fontName=regular, **wrap, fontSize=9.5, leading=12.5, spaceAfter=4, alignment=TA_LEFT))
    styles.add(ParagraphStyle("CVRole", parent=styles["CVBody"], fontName=bold, keepWithNext=True))
    header = Table([[[Paragraph("Kaisar Dauyey", styles["CVTitle"]),
                      Paragraph(f"{config['subtitle']} · kays3.github.io", styles["CVBody"])],
                     CircularPortrait(ROOT / "images/kaisar-golden-kamui-inspired.jpg")]],
                   colWidths=[A4[0] - 38 * mm - 28 * mm, 28 * mm])
    header.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
    ]))
    story = [header]
    intro = re.search(r'<p class="(?:page-intro|cv-profile)">(.*?)</p>', sections[0], re.S)
    if intro:
        story.append(Paragraph(rich(intro.group(1)), styles["CVBody"]))
    for heading, body in zip(sections[1::2], sections[2::2]):
        story.append(Paragraph(escape(heading), styles["CVSection"]))
        if 'class="cv-focus"' in body:
            for title, items, tail in re.findall(r"<article><h3>(.*?)</h3><ul>(.*?)</ul>(.*?)</article>", body, re.S):
                block = [Paragraph(rich(title), styles["CVRole"])]
                block += [Paragraph("• " + rich(li), styles["CVBody"]) for li in re.findall(r"<li>(.*?)</li>", items, re.S)]
                story.append(KeepTogether(block + [Spacer(1, 3)]))
            continue
        if "dive-log.html" in sections_raw.get(heading, ""):
            for p in re.findall(r"<p>(.*?)</p>", body, re.S):
                story.append(Paragraph(rich(p), styles["CVBody"]))
            log = yaml.safe_load((ROOT / "_data/dive_log.yml").read_text())
            cells = []
            for photo in log["photos"][:3]:
                # small JPEG thumbnails keep the PDF light
                thumb = PILImage.open(ROOT / "images" / photo["file"]).convert("RGB")
                thumb.thumbnail((700, 700))
                buffer = io.BytesIO()
                thumb.save(buffer, "JPEG", quality=80)
                buffer.seek(0)
                w, h = thumb.size
                width = (A4[0] - 38 * mm - 8 * mm) / 3
                cells.append(Image(buffer, width=width, height=width * h / w))
            row = Table([cells], colWidths=[(A4[0] - 38 * mm) / 3] * 3)
            row.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0)]))
            labels = log["labels"].get(lang, log["labels"]["en"])
            story.append(KeepTogether([row, Paragraph(f"<font color='#666666'>{escape(labels['credit'])}</font>", styles["CVBody"])]))
            continue
        if 'class="timeline"' in body:
            section_heading = story.pop()
            for entry_index, (date, title, rest) in enumerate(re.findall(r'<div class="timeline-item"><div class="timeline-date">(.*?)</div><div><h3>(.*?)</h3>(.*?)</div></div>', body, re.S)):
                paragraphs = re.findall(r"<p>(.*?)</p>", rest, re.S)
                story.append(KeepTogether([
                    *([section_heading] if entry_index == 0 else []),
                    Paragraph(f"{rich(title)} <font color='#666666'>| {rich(date)}</font>", styles["CVRole"]),
                    *[Paragraph(rich(p), styles["CVBody"]) for p in paragraphs],
                    Spacer(1, 3),
                ]))
        elif 'class="tag-cloud"' in body:
            tags = re.findall(r"<span>(.*?)</span>", body)
            story.append(Paragraph(" · ".join(rich(t) for t in tags), styles["CVBody"]))
        else:
            for line in body.strip().splitlines():
                if line.strip():
                    story.append(Paragraph(("• " + rich(line[2:])) if line.startswith("- ") else rich(line), styles["CVBody"]))
    def footer(canvas, doc):
        canvas.saveState()
        canvas.setFont(regular, 8)
        canvas.setFillColor(colors.HexColor("#666666"))
        canvas.drawString(19 * mm, 12 * mm, f"Kaisar Dauyey | {config['subtitle']}")
        canvas.drawRightString(A4[0] - 19 * mm, 12 * mm, str(doc.page))
        canvas.restoreState()
    output = ROOT / config["output"]
    output.parent.mkdir(exist_ok=True)
    SimpleDocTemplate(str(output), pagesize=A4, rightMargin=19*mm, leftMargin=19*mm, topMargin=18*mm, bottomMargin=20*mm, title=f"Kaisar Dauyey - {config['subtitle']}", author="Kaisar Dauyey", lang=lang).build(story, onFirstPage=footer, onLaterPages=footer)
    print(output)


if __name__ == "__main__":
    for code in sys.argv[1:] or LANGUAGES:
        if code not in LANGUAGES:
            sys.exit(f"Unknown language {code!r}; choose from {', '.join(LANGUAGES)}")
        build(code)
