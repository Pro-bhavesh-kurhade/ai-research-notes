"""Render the public use-case Markdown as standalone GitHub Pages HTML."""

import posixpath
import re
from html import escape
from pathlib import Path
from urllib.parse import urlsplit

from markdown_it import MarkdownIt


ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "use-cases"
SITE = ROOT / "site"
TIMELINE_TITLE = "Master Build & Learning Timeline"
REPOSITORY = "https://github.com/Pro-bhavesh-kurhade/ai-research-notes"
SITE_URL = "https://pro-bhavesh-kurhade.github.io/ai-research-notes/"


def render_markdown(text, source, output):
    parser = MarkdownIt().enable("table")
    tokens = parser.parse(text)
    for token in tokens:
        for child in token.children or []:
            if child.type != "link_open":
                continue
            href = urlsplit(child.attrGet("href"))
            if href.scheme or href.netloc or not href.path.endswith(".md"):
                continue
            target = (source.parent / href.path).resolve()
            if target == ROOT / "README.md":
                destination = "index.html"
            else:
                relative = target.relative_to(SOURCE)
                destination = (
                    "use-cases/index.html" if relative == Path("README.md")
                    else f"use-cases/{relative.with_suffix('.html').as_posix()}"
                )
            path = posixpath.relpath(destination, output.parent.as_posix())
            child.attrSet("href", f"{path}#{href.fragment}" if href.fragment else path)

    html = parser.renderer.render(tokens, parser.options, {})
    return html.replace(
        "<table>", '<div class="table-wrap" tabindex="0" role="region" aria-label="Scrollable table">\n<table>'
    ).replace("</table>", "</table>\n</div>")


def write_page(chrome, output, title, description, content, source, category=None):
    head, header, footer = chrome
    prefix = posixpath.relpath(".", output.parent.as_posix()) + "/"
    name = escape(title)
    summary = escape(description, quote=True)
    head = re.sub(r"<title>.+?</title>", lambda _: f"<title>{name} | AI Research Notes</title>", head)
    for field, value in [
        ('name="description"', summary),
        ('property="og:title"', name),
        ('property="og:description"', summary),
        ('property="og:url"', SITE_URL + output.as_posix()),
    ]:
        head = re.sub(f'({field} content=")[^"]*', lambda m: m[1] + value, head)
    head = head.replace('href="./assets/', f'href="{prefix}assets/')
    header = re.sub(r'href="#(top|notes|prompts|python|library)"',
                    lambda m: f'href="{prefix}index.html#{m[1]}"', header)
    header = header.replace('href="./use-cases/', f'href="{prefix}use-cases/')
    hub = prefix + "use-cases/index.html"
    timeline = prefix + "use-cases/timeline.html"
    links = []
    if output.name != "index.html":
        links.append(f'<a href="{hub}">Use Cases</a>')
    if category:
        slug, label = category
        links.append(f'<a href="{hub}#{slug}">{escape(label)}</a>')
    if output.name != "timeline.html":
        links.append(f'<a href="{timeline}">Master Timeline</a>')
    markdown = f"{REPOSITORY}/blob/main/{source.relative_to(ROOT).as_posix()}"
    if output == Path("use-cases/timeline.html"):
        markdown += "#master-build--learning-timeline"
    lead = f'\n        <p class="hero-lead">{summary}</p>' if not category else ''
    links.append(f'<a href="{markdown}">View Markdown on GitHub</a>')
    nav = "\n          ".join(links)

    path = SITE / output
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(
        f"""{head}{header}
  <main id="main">
    <section class="hero">
      <div class="container hero-inner">
        <h1>{name}</h1>{lead}
        <nav class="hero-actions use-case-nav" aria-label="Use case links">
          {nav}
        </nav>
      </div>
    </section>
    <div class="section">
      <div class="container use-case-content">
{content.rstrip()}
      </div>
    </div>
  </main>
{footer}  <script src="{prefix}assets/app.js"></script>
</body>
</html>
""", encoding="utf-8", newline="\n")


def main():
    home = (SITE / "index.html").read_text(encoding="utf-8")
    head, body = home.split("<body>", 1)
    header = "<body>" + body.split('  <main id="main">', 1)[0].rstrip() + "\n"
    footer = home[home.index('  <footer class="footer">'):home.index('  <script src="./assets/prompts-data.js"')]
    chrome = head, header, footer

    source = SOURCE / "README.md"
    index, timeline = source.read_text(encoding="utf-8").split(f"\n## {TIMELINE_TITLE}\n", 1)
    categories = re.split(r"^## (.+)\n", index, flags=re.M)[1:]
    hub_path = Path("use-cases/index.html")
    timeline_path = Path("use-cases/timeline.html")
    names = {}
    blocks = []
    for title, text in zip(categories[::2], categories[1::2], strict=True):
        slug = title.lower().replace(" & ", " and ").replace(" ", "-")
        names[slug] = title
        content = render_markdown(text, source, hub_path)
        blocks.append(f'<section class="use-case-category" id="{slug}" aria-labelledby="{slug}-heading">\n'
                      f'<h2 id="{slug}-heading">{escape(title)}</h2>\n{content}</section>')
    write_page(chrome, hub_path, "Practical AI Use Cases",
               "Browse the setups, example folder trees, benchmarks and lessons from these projects.",
               "\n".join(blocks), source)
    write_page(chrome, timeline_path, TIMELINE_TITLE,
               "Experiments, builds and research in chronological order.",
               render_markdown(timeline, source, timeline_path), source)

    for source in sorted(SOURCE.glob("*/*.md")):
        title, _, body = source.read_text(encoding="utf-8").partition("\n")
        # The Markdown back link is replaced by the shared local page navigation.
        body = body.lstrip().split("\n\n", 1)[1]
        output = Path("use-cases") / source.relative_to(SOURCE).with_suffix(".html")
        category = source.parent.name
        problem = body.split("\n\n", 2)[1]
        write_page(chrome, output, title.removeprefix("# ").strip(), problem,
                   render_markdown(body, source, output), source, (category, names[category]))


if __name__ == "__main__":
    main()
