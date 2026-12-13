#!/usr/bin/env python3
"""
Drip-feed generator for Pinterest Auto-publish RSS XML files.
Usage:
  python3 scripts/drip_pinterest_rss.py                # Re-render RSS XMLs from currently released items
  python3 scripts/drip_pinterest_rss.py --release 4    # Release next 4 unreleased items (round-robin across feeds) & rebuild XMLs
"""
import argparse, json, time
from email.utils import formatdate
from xml.sax.saxutils import escape

QUEUE_PATH = "pinterest/rss-queue.json"

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--release", type=int, default=0, help="Number of new items to release across feeds")
    ap.add_argument("--all", action="store_true", help="Rebuild all feed XML files even if no new items were released to them")
    args = ap.parse_args()

    data = json.load(open(QUEUE_PATH, encoding="utf-8"))
    items = data["items"]
    feeds = data["feeds"]

    touched_feeds = set()
    if args.release > 0:
        cur_batch = max([x["released_batch"] or 0 for x in items]) + 1
        # Round-robin across feeds so each batch stays balanced across books/boards
        feed_order = list(feeds.keys())
        released_now = []
        idx_rr = 0
        now_ts = int(time.time())
        while len(released_now) < args.release:
            progressed = False
            for _ in range(len(feed_order)):
                fk = feed_order[idx_rr % len(feed_order)]
                idx_rr += 1
                cand = next((x for x in items if x["feed"] == fk and not x["released"]), None)
                if cand:
                    cand["released"] = True
                    cand["released_batch"] = cur_batch
                    cand["pubDate"] = formatdate(now_ts + len(released_now) * 600, usegmt=True)
                    released_now.append(cand)
                    touched_feeds.add(fk)
                    progressed = True
                    if len(released_now) >= args.release:
                        break
            if not progressed:
                break
        with open(QUEUE_PATH, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        print(f"Released batch #{cur_batch}: {len(released_now)} items")
        for r in released_now:
            print(f"  + [{r['feed']}] {r['title']}")

    target_feeds = list(feeds.keys()) if (args.all or args.release == 0) else [fk for fk in feeds if fk in touched_feeds]

    # Rebuild target RSS XML files from currently released items
    for fk in target_feeds:
        meta = feeds[fk]
        rel = [x for x in items if x["feed"] == fk and x["released"]]
        blocks = []
        for x in rel:
            pub_date = x.get("pubDate") or "Tue, 08 Dec 2026 08:00:00 GMT"
            blocks.append(f"""    <item>
      <title>{escape(x['title'])}</title>
      <link>{escape(x['link'])}</link>
      <guid isPermaLink="false">{escape(x['guid'])}</guid>
      <pubDate>{escape(pub_date)}</pubDate>
      <description>{escape(x['description'])}</description>
      <enclosure url="{escape(x['image_url'])}" length="{x['image_bytes']}" type="image/jpeg" />
      <media:content url="{escape(x['image_url'])}" medium="image" type="image/jpeg" width="1000" height="1500" />
    </item>""")
        xml_txt = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>{escape(meta['title'])}</title>
    <link>{escape(meta['link'])}</link>
    <description>{escape(meta['description'])}</description>
    <language>en-us</language>
{chr(10).join(blocks)}
  </channel>
</rss>
"""
        with open(meta["file"], "w", encoding="utf-8") as f:
            f.write(xml_txt)
        pending = sum(1 for x in items if x["feed"] == fk and not x["released"])
        print(f"Wrote {meta['file']}: {len(rel)} live items ({pending} queued)")

if __name__ == "__main__":
    main()
