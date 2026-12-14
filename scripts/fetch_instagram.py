"""Haalt de laatste Instagram-posts op en schrijft updates/instagram.json + afbeeldingen.

Draait in de GitHub-workflow .github/workflows/instagram.yml met het secret IG_TOKEN
(een long-lived token van de Instagram API met Instagram Login).
Afbeeldingen worden in de repository gezet, zodat de site geen scripts of cookies van Instagram laadt.
"""
import json
import os
import pathlib
import urllib.parse
import urllib.request

API = "https://graph.instagram.com"
AANTAL = 12
ROOT = pathlib.Path(__file__).resolve().parent.parent / "updates"


def to_entries(media):
    """Zet de API-respons om naar de items die updates.html toont (nieuwste eerst)."""
    out = []
    for m in media[:AANTAL]:
        src = m.get("thumbnail_url") if m.get("media_type") == "VIDEO" else m.get("media_url")
        if not src or not m.get("permalink"):
            continue
        out.append({
            "id": m["id"],
            "date": m["timestamp"][:10],
            "caption": (m.get("caption") or "").strip(),
            "link": m["permalink"],
            "src": src,
        })
    return out


def main():
    token = os.environ.get("IG_TOKEN")
    if not token:
        print("IG_TOKEN ontbreekt; Instagram-updates overgeslagen.")
        return

    def get(path, **query):
        query["access_token"] = token
        with urllib.request.urlopen(f"{API}/{path}?{urllib.parse.urlencode(query)}", timeout=30) as r:
            return json.load(r)

    # shortcut: verversen verlengt het token alleen als Meta dezelfde tokenstring houdt; werkt het na 60 dagen niet meer, zet dan met de hand een nieuw IG_TOKEN.
    try:
        get("refresh_access_token", grant_type="ig_refresh_token")
    except Exception as e:  # verversen is een extraatje; ophalen mag doorgaan
        print("Token verversen mislukt:", e)

    media = get("me/media", fields="id,caption,media_type,media_url,thumbnail_url,permalink,timestamp",
                limit=AANTAL)["data"]
    entries = to_entries(media)

    imgdir = ROOT / "ig"
    imgdir.mkdir(parents=True, exist_ok=True)
    for e in entries:
        dest = imgdir / f"{e['id']}.jpg"
        if not dest.exists():
            urllib.request.urlretrieve(e["src"], dest)
        e["image"] = f"updates/ig/{e['id']}.jpg"
        del e["src"]
    keep = {f"{e['id']}.jpg" for e in entries}
    for f in imgdir.glob("*.jpg"):
        if f.name not in keep:
            f.unlink()

    (ROOT / "instagram.json").write_text(json.dumps(entries, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(entries)} Instagram-posts geschreven.")


if __name__ == "__main__":
    main()
