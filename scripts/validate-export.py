from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
root = Path("out")
prefix = "/arkana-engineering"
for route in ("", "projects", "capabilities", "industries", "about", "hse-quality", "insights", "contact"):
    assert (root / route / "index.html").is_file(), route
class Check(HTMLParser):
    def __init__(self, page):
        super().__init__()
        self.page = page
    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k not in ("src", "href") or not v or not v.startswith("/") or v.startswith("//"):
                continue
            if tag == "link" and k == "href" and v == "/" and dict(attrs).get("rel") == "preconnect":
                continue
            p = unquote(urlsplit(v).path)
            assert p == prefix or p.startswith(prefix + "/"), f"Unprefixed URL in {self.page}: {tag}[{k}]={v}"
            dest = root / p[len(prefix):].lstrip("/")
            assert dest.is_file() or (dest / "index.html").is_file() or dest.with_suffix(".html").is_file(), f"Missing target in {self.page}: {tag}[{k}]={v}"
pages = list(root.rglob("index.html"))
assert len(pages) >= 29, len(pages)
for page in root.rglob("*.html"):
    Check(page).feed(page.read_text())
print(f"Validated {len(pages)} exported routes and all HTML documents")
