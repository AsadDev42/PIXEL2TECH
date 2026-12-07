"""Verify the actual SSR responses from a running Pixel2Tech web server."""
import argparse
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parent.parent
I18N = ROOT / "src/lib/i18n"
BRANDING = "/services/branding-and-design"
WEDDING = "/wedding-video-editing-services"
ENGLISH_HEADING = "Brand identity design for startups and small businesses"
FORMER_HEADING = "Branding and design agency for a consistent identity"
FORMER_INTRO = (
    "Bring your logo, colors and everyday materials into one visual system, "
    "with clear guidelines and usable files."
)
ENGLISH_WEDDING = "White-label editing for wedding studios"
FORMER_WEDDING = "Wedding videographers"


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.lang = self.canonical = self.description = ""
        self.title = self.h1 = ""
        self.alternates = {}
        self.links = set()
        self.body = []
        self.active = []
        self.skip = []

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "html":
            self.lang = attrs.get("lang", "")
        elif tag == "link":
            if attrs.get("rel") == "canonical":
                self.canonical = attrs.get("href")
            elif attrs.get("rel") == "alternate" and attrs.get("hreflang"):
                self.alternates[attrs["hreflang"]] = attrs.get("href")
        elif tag == "meta" and attrs.get("name") == "description":
            self.description = attrs.get("content", "")
        elif tag == "a":
            self.links.add(attrs.get("href"))
        if tag in ("title", "h1"):
            self.active.append(tag)
        if tag in ("script", "style"):
            self.skip.append(tag)

    def handle_endtag(self, tag):
        if self.active and self.active[-1] == tag:
            self.active.pop()
        if self.skip and self.skip[-1] == tag:
            self.skip.pop()

    def handle_data(self, data):
        if self.skip:
            return
        if self.active:
            setattr(self, self.active[-1], getattr(self, self.active[-1]) + data)
        if data.strip():
            self.body.append(data.strip())


def fetch(base, path, code, canonical):
    doc = Page()
    with urlopen(base + path, timeout=35) as res:
        assert res.status == 200, (path, res.status)
        doc.feed(res.read().decode())
    assert doc.lang == code and doc.canonical == canonical + path, (path, doc.lang, doc.canonical)
    assert doc.description and doc.title and doc.alternates[code] == doc.canonical, path
    return doc


def check(base, canonical):
    for locale in json.loads((I18N / "locales.json").read_text()):
        code = locale["code"]
        prefix = "" if code == "en" else "/" + locale["segment"]
        brand = fetch(base, prefix + BRANDING, code, canonical)
        wedding = fetch(base, prefix + WEDDING, code, canonical)
        assert brand.alternates["en"] == canonical + BRANDING
        assert wedding.alternates["en"] == canonical + WEDDING
        if not prefix:
            assert brand.h1.strip() == ENGLISH_HEADING
            assert "Brand Identity Design for Startups" in brand.title
            assert "/blog/best-branding-agencies-europe" in brand.links
            assert ENGLISH_WEDDING in wedding.body
            assert "/blog/wedding-video-editing-outsourcing-europe" in wedding.links
        else:
            table = json.loads((I18N / "strings" / (code + ".json")).read_text())
            assert brand.h1.strip() == table[FORMER_HEADING], (code, brand.h1)
            assert table[FORMER_INTRO] in brand.body, (code, "untranslated hero introduction")
            assert ENGLISH_WEDDING not in wedding.body
            assert table[FORMER_WEDDING] in wedding.body, (code, "untranslated wedding card")
        print(f"{code}: both pages use the expected copy, canonical and language links", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base")
    parser.add_argument("--canonical", default="https://pixel2tech.com")
    args = parser.parse_args()
    check(args.base.rstrip("/"), args.canonical.rstrip("/"))
