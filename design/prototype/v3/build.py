"""Joins src/ into three self-contained files. Run: python design/prototype/v3/build.py"""
from pathlib import Path
here = Path(__file__).resolve().parent
src = here / "src"
css, js = ((src / f).read_text(encoding="utf-8") for f in ("base.css", "base.js"))
for page in ("customer", "waiter", "panel"):
    html = (src / f"{page}.html").read_text(encoding="utf-8")
    assert "/*BASE_CSS*/" in html and "/*BASE_JS*/" in html, page
    (here / f"{page}.html").write_text(html.replace("/*BASE_CSS*/", css).replace("/*BASE_JS*/", js), encoding="utf-8", newline="\n")
    print(page, "ok")
