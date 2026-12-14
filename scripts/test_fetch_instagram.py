"""Controle van de omzetting in fetch_instagram.py. Draaien: python3 scripts/test_fetch_instagram.py"""
import fetch_instagram as f

media = [
    {"id": "1", "media_type": "IMAGE", "media_url": "https://x/1.jpg", "permalink": "https://ig/p/1",
     "timestamp": "2026-12-10T12:00:00+0000", "caption": "  Sleeptest!  "},
    {"id": "2", "media_type": "VIDEO", "media_url": "https://x/2.mp4", "thumbnail_url": "https://x/2.jpg",
     "permalink": "https://ig/p/2", "timestamp": "2026-12-01T08:00:00+0000"},
    {"id": "3", "media_type": "IMAGE", "permalink": "https://ig/p/3", "timestamp": "2026-11-01T08:00:00+0000"},
]
out = f.to_entries(media)
assert [e["id"] for e in out] == ["1", "2"], out          # post zonder afbeelding valt weg
assert out[0] == {"id": "1", "date": "2026-12-10", "caption": "Sleeptest!", "link": "https://ig/p/1", "src": "https://x/1.jpg"}
assert out[1]["src"] == "https://x/2.jpg" and out[1]["caption"] == ""   # video: thumbnail, geen bijschrift
assert len(f.to_entries(media[:1] * 20)) == f.AANTAL                    # maximaal AANTAL posts
print("ok")
