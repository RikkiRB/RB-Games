"""Optimize the website copy of a GDevelop HTML export before fingerprinting it."""
import base64
import io
import json
from pathlib import Path
import re
import subprocess
import sys

from PIL import Image



def optimize(folder):
    data = folder / "data.js"
    source = data.read_text()
    start = source.index("{")
    project, length = json.JSONDecoder().raw_decode(source[start:])
    project["properties"]["sceneResourcesPreloading"] = "never"
    replaced_files = set()
    early = {r["name"] for r in project["usedResources"]}
    for scene in project["layouts"]:
        if scene["name"] in ("Loader", "TitleScreen"):
            early.update(r["name"] for r in scene["usedResources"])

    for resource in project["resources"]["resources"]:
        asset = folder / resource["file"]
        if resource["kind"] == "image" and asset.suffix.lower() == ".png":
            # Inline the frequently used animation frames to avoid dozens of requests.
            with Image.open(asset) as image:
                encoded = io.BytesIO()
                image.save(encoded, "WEBP", quality=84, method=5)
            payload = encoded.getvalue()
            if len(payload) < asset.stat().st_size:
                if resource["name"] in early:
                    resource["file"] = "data:image/webp;base64," + base64.b64encode(payload).decode("ascii")
                else:
                    target = asset.with_suffix(".webp")
                    target.write_bytes(payload)
                    resource["file"] = str(target.relative_to(folder))
                replaced_files.add(asset)
        elif asset.suffix.lower() == ".wav" and asset.stat().st_size > 1024 * 1024:
            target = asset.with_suffix(".mp3")
            if not target.exists():
                subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(asset),
                                "-codec:a", "libmp3lame", "-b:a", "112k", str(target)], check=True)
            resource["file"] = str(target.relative_to(folder))
            replaced_files.add(asset)

    data.write_text(source[:start] + json.dumps(project, ensure_ascii=False, separators=(",", ":")) + source[start + length:])
    # Resource names used by events stay intact. Drop superseded physical files
    # only if no exported text file still refers to that filename.
    texts = [p.read_bytes() for p in folder.rglob("*")
             if p.suffix in {".js", ".json", ".html", ".webmanifest"}]
    for asset in replaced_files:
        if all(asset.name.encode() not in text for text in texts):
            asset.unlink()
    index = folder / "index.html"
    html = index.read_text()
    tags = re.compile(r'<script src="([^"]+)" crossorigin="anonymous"></script>')
    matches = list(tags.finditer(html))
    # Only consolidate consecutive classic scripts, in the exported execution order.
    for first, second in zip(matches, matches[1:]):
        if html[first.end():second.start()].strip():
            raise ValueError("Unexpected markup inside GDevelop script list")
    bundle = folder / "game-runtime.js"
    bundle.write_text("\n;\n".join((folder / m[1]).read_text() for m in matches if m[1] != "data.js"))
    subprocess.run(["node", "--check", str(bundle)], check=True)
    if matches[-1][1] != "data.js":
        raise ValueError("Expected project data after runtime scripts")
    index.write_text(html[:matches[0].start()] + '<script src="game-runtime.js"></script>\n<script src="data.js"></script>' + html[matches[-1].end():])


if __name__ == "__main__":
    optimize(Path(sys.argv[1]))
