import html
import json
import re
from pathlib import Path

dist = Path(__file__).resolve().parents[1] / "dist"
homepage = dist / "index.html"
products = json.loads((dist / "products.json").read_text())["products"]
escape = html.escape


def link(url, label):
    action = {
        "https://rb-games.itch.io/storydev-vn": "store_click",
        "https://storydev.rbgames.dev/": "product_site_click",
        "https://storydev.rbgames.dev/#downloads": "product_site_click",
        "https://desk.rbgames.dev/": "product_site_click",
    }.get(url)
    tracking = f' data-commercial-action="{action}"' if action else ""
    return f'<a href="{escape(url)}"{tracking}>{escape(label)}</a>'


def render_media(product):
    label = escape(f'{product["title"]} — {product["mediaLabel"]}')
    image = escape(product["image"])
    if product.get("video"):
        media = (
            f'<video controls playsinline preload="none" poster="{image}" aria-label="{label}">'
            f'<source src="{escape(product["video"])}" type="video/mp4"></video>'
        )
    else:
        media = f'<img src="{image}" alt="{label}" loading="lazy">'
    if product.get("trailer"):
        media = (
            f'<a href="{escape(product["trailer"])}" target="_blank" rel="noopener">'
            f'{media}<span class="media-play">{escape(product["mediaLabel"])}</span></a>'
        )
    return f'<figure class="product-media">{media}<figcaption>{escape(product["mediaLabel"])}</figcaption></figure>'


def render_feedback(product):
    if not product.get("feedback"):
        return ""
    if not product.get("capture"):
        return f'<p>{link(product["feedback"], "Read original player comments")}</p>'
    feedback = escape(product["feedback"])
    caption = link(product["feedback"], "View on itch.io")
    alt = escape(product.get("captureAlt", "Original player comment"))
    return (
        f'<figure class="real-comment"><a href="{feedback}"><img src="{escape(product["capture"])}" '
        f'alt="{alt}" loading="lazy"></a><figcaption>Original itch.io comment · {caption}</figcaption></figure>'
    )


def render_product(product):
    key = product["id"]
    thumbnail = f"assets/home-arcade/icon-{key}.webp"
    icon = thumbnail if (dist / thumbnail).is_file() else product["icon"]
    links = link(product["url"], product["action"])
    if product.get("store"):
        store_label = {"focuslens-xr": "Project source", "one-burn": "Hackathon entry"}.get(key, "Store listing")
        links += link(product["store"], store_label)
    if key == "storydev":
        links += link("https://storydev.rbgames.dev/#downloads", "All platforms")
    if key == "storydev":
        links += link("/software/storydev/", "Visual novel maker guide")
        links += link("/software/storydev/interactive-training/", "Employee training scenarios")
    if key == "release-desk":
        links += link("/software/release-desk/", "App release management pilot")
    features = "".join(f"<li>{escape(feature)}</li>" for feature in product["features"])
    credit = f'\n            <p class="media-note">{escape(product["credit"])}</p>' if product.get("credit") else ""
    feedback = render_feedback(product)
    feedback = "\n            " + feedback if feedback else ""
    return f'''    <article class="product-entry" id="product-{escape(key)}">
      <details name="projects">
        <summary>
          <img class="product-icon" src="{escape(icon)}" width="48" height="48" alt="" loading="lazy">
          <span><strong>{escape(product["title"])}</strong><small>{escape(product["category"])} · {escape(product["status"])}</small></span>
          <span class="product-toggle" aria-hidden="true"></span>
        </summary>
        <div class="product-detail">
          <p>{escape(product["description"])}</p>
          <div class="links">{links}</div>
          {render_media(product)}
          <p class="product-platform">{escape(product["platform"])}</p>
          <ul>{features}</ul>
          <details class="product-notes">
            <summary>Development notes &amp; credits</summary>
            <p>{escape(product["story"])}</p>{credit}{feedback}
            <p>{link(product["source"], "Original product or project page")}</p>
          </details>
        </div>
      </details>
    </article>'''


order = {"storydev": 0, "release-desk": 1}
products.sort(key=lambda product: order.get(product["id"], 2))
entries = "\n".join(map(render_product, products))
catalogue = f'''<section class="journeys product-catalogue" id="journeys" aria-labelledby="journeys-title">
  <div class="catalogue-intro" id="studio">
    <h2 id="journeys-title">Made at<br>RB Games<span>.</span></h2>
    <p>Games, creative tools and XR experiments from the studio. Open a project to see it in action.</p>
  </div>
  <div class="product-list">
{entries}
  </div>
</section>'''

source = homepage.read_text()
updated, count = re.subn(r'<section class="journeys product-catalogue".*?</section>', lambda _: catalogue, source, flags=re.DOTALL)
if count != 1:
    raise ValueError("Expected one product catalogue on the homepage")
homepage.write_text(updated)
