"""Haalt de laatste Instagram-posts op en schrijft updates/instagram.json + afbeeldingen.

Draait in de GitHub-workflow .github/workflows/instagram.yml met het secret IG_TOKEN:
een Instagram-token (IG...) van de Instagram API met Instagram Login, of een Facebook-token (EAA...),
bij voorkeur een pagina-token, van de Facebook-pagina waaraan het Instagram-account gekoppeld is.
Afbeeldingen worden in de repository gezet, zodat de site geen scripts of cookies van Instagram laadt.
"""
import json
import os
import pathlib
import urllib.error
import urllib.parse
import urllib.request

API = "https://graph.instagram.com"
FB_API = "https://graph.facebook.com"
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


def facebook_ig_id(get):
    """Zoekt het Instagram-account achter een Facebook-token: eerst als pagina-token, anders via de pagina's van de gebruiker."""
    try:
        ig = (get("me", fields="instagram_business_account").get("instagram_business_account") or {}).get("id")
        if ig:
            return ig
    except RuntimeError:  # gebruikerstoken: 'me' is dan geen pagina
        pass
    for page in get("me/accounts", fields="instagram_business_account").get("data", []):
        if page.get("instagram_business_account"):
            return page["instagram_business_account"]["id"]
    raise RuntimeError("Geen Instagram-account gevonden dat aan een Facebook-pagina van dit token gekoppeld is.")


def main():
    token = (os.environ.get("IG_TOKEN") or "").strip().strip('"')  # spaties, enters of aanhalingstekens uit het secret halen
    if not token:
        print("IG_TOKEN ontbreekt; Instagram-updates overgeslagen.")
        return

    facebook = token.startswith("EAA")

    def get(path, **query):
        query["access_token"] = token
        try:
            with urllib.request.urlopen(f"{FB_API if facebook else API}/{path}?{urllib.parse.urlencode(query)}", timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:  # Meta legt in de body uit wat er mis is; de body bevat het token niet
            raise RuntimeError(f"Instagram API-fout bij {path} ({e.code}): {e.read().decode('utf-8', 'replace')}") from None

    if facebook:
        media_path = f"{facebook_ig_id(get)}/media"
    else:
        media_path = "me/media"
        # shortcut: verversen verlengt het token alleen als Meta dezelfde tokenstring houdt; werkt het na 60 dagen niet meer, zet dan met de hand een nieuw IG_TOKEN.
        try:
            get("refresh_access_token", grant_type="ig_refresh_token")
        except Exception as e:  # verversen is een extraatje; ophalen mag doorgaan
            print("Token verversen mislukt:", e)

    media = get(media_path, fields="id,caption,media_type,media_url,thumbnail_url,permalink,timestamp",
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
