#!/usr/bin/env python3
"""
Generate 30 high-CTR, mobile-optimized 1000x1500 (2:3) Pinterest Pins
from verified unused pages of 4 Store A KDP paperback interior PDFs,
and append them as queued (released=false) entries in pinterest/rss-queue.json
for 30-day zero-touch GitHub Actions RSS drip auto-publishing.
"""
import json
import math
from pathlib import Path
import cv2
import numpy as np
import pymupdf
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1000, 1500
BASE_URL = "https://tinyanimalworlds.com"
QUEUE_PATH = Path("pinterest/rss-queue.json")
SCRATCH_DIR = Path("/Users/yuanfeng/.gemini/antigravity/brain/f8326d75-6277-41d6-91d5-02adb550b925/scratch")
SCRATCH_DIR.mkdir(parents=True, exist_ok=True)

FONT_SERIF_BOLD = "/System/Library/Fonts/Supplemental/Georgia Bold.ttf"
FONT_SANS = "/System/Library/Fonts/HelveticaNeue.ttc"

PDFS = {
    "B0H9DN6XHK": "/Users/yuanfeng/Downloads/KDP_PRINT_BOOK_PUBLISHER_INTERIOR",
    "B0H6V4ZHVS": "/Users/yuanfeng/Downloads/KDP_PRINT_BOOK_PUBLISHER_INTERIOR (1)",
    "B0H87JXZMD": "/Users/yuanfeng/Downloads/KDP_PRINT_BOOK_PUBLISHER_INTERIOR (3)",
    "B0HF5DDTXB": "/Users/yuanfeng/Downloads/KDP_PRINT_BOOK_PUBLISHER_INTERIOR (1).pdf",
}

# 30 hand-verified unused pages with unique hooks, SEO titles & descriptions
ITEMS = [
    # --- Group A: B0H9DN6XHK Ink Tracing Ocean (8 pins -> ink-tracing) ---
    ("B0H9DN6XHK", 16, "ink-tracing", "kdp-b0h9dn6xhk", "b0h9dn6xhk-pin-06-coral-reef-tunnel.jpg",
     "https://tinyanimalworlds.com/blog/ink-tracing-coloring-guide-ocean-nature",
     "ink_split_black", "FREE PRINTABLE", "Coral Reef Tunnel", "Trace light-gray lines with 1 fineliner",
     "Coral Reef Tunnel Ink Tracing Page + 2 Free Printable Ocean Sheets",
     "Unwind tonight with this calming underwater coral reef ink tracing design! Use a single 0.1mm or 0.5mm black fineliner to turn soft gray ocean lines into crisp ink art. Print 2 free real ocean tracing sheets at tinyanimalworlds.com."),
    ("B0H9DN6XHK", 18, "ink-tracing", "kdp-b0h9dn6xhk", "b0h9dn6xhk-pin-07-seashell-starfish-bouquet.jpg",
     "https://tinyanimalworlds.com/blog/ink-tracing-coloring-guide-ocean-nature",
     "ink_split_navy", "TRACE & RELAX", "Seashell & Starfish", "Try deep ocean navy ink on gray lines",
     "Seashell & Starfish Ocean Ink Tracing Idea + 2 Free Printable Samples",
     "Swap black ink for deep coastal navy fineliners! Watch delicate seashells and starfish pop off the page with zero color-choice stress. Grab 2 free printable ocean ink tracing sheets and our nib size guide."),
    ("B0H9DN6XHK", 20, "ink-tracing", "kdp-b0h9dn6xhk", "b0h9dn6xhk-pin-08-leaping-dolphins-waves.jpg",
     "https://tinyanimalworlds.com/blog/ink-tracing-coloring-guide-ocean-nature",
     "ink_split_black", "1 PEN. ZERO STRESS.", "Dolphins in Waves", "Before & after archival fineliner demo",
     "Leaping Dolphins Ocean Wave Ink Tracing + Free Printable Tracing Guide",
     "See the dramatic before-and-after contrast of tracing ocean waves and leaping dolphins with waterproof fineliners! Ideal for 20-minute evening stress relief—download 2 free real tracing pages today."),
    ("B0H9DN6XHK", 22, "ink-tracing", "kdp-b0h9dn6xhk", "b0h9dn6xhk-pin-09-coral-reef-tropical-fish.jpg",
     "https://tinyanimalworlds.com/blog/ink-tracing-coloring-guide-ocean-nature",
     "ink_split_sepia", "MINDFUL TRACING", "Tropical Coral Reef", "Warm vintage sepia fineliner look",
     "Try Vintage Sepia Fineliners on Ocean Reef Ink Tracing Pages + Free Sheets",
     "Give underwater coral reefs and tropical fish a vintage sketchbook look using 0.1mm sepia fineliners! Read our line-weight tracing guide and print 2 free ocean tracing pages at home."),
    ("B0H9DN6XHK", 24, "ink-tracing", "kdp-b0h9dn6xhk", "b0h9dn6xhk-pin-10-coastal-lighthouse-waves.jpg",
     "https://tinyanimalworlds.com/blog/ink-tracing-coloring-guide-ocean-nature",
     "ink_split_black", "FREE PRINTABLE", "Coastal Lighthouse", "0.1mm sky lines + 0.5mm bold waves",
     "Coastal Lighthouse Ink Tracing Line-Weight Tip + 2 Free Ocean Printables",
     "Use a fine 0.1mm nib for distant sunbeams and a bold 0.5mm nib for crashing foreground waves to create instant ink depth! Get our full fineliner chart and 2 free printable tracing pages."),
    ("B0H9DN6XHK", 26, "ink-tracing", "kdp-b0h9dn6xhk", "b0h9dn6xhk-pin-11-ocean-vortex-mandala.jpg",
     "https://tinyanimalworlds.com/blog/ink-tracing-coloring-guide-ocean-nature",
     "ink_split_navy", "STRESS RELIEF", "Ocean Swirl Mandala", "Hypnotic center-outward tracing flow",
     "Ocean Swirl Sea Turtle Mandala Ink Tracing + Free Printable Samples",
     "Melt away anxiety by tracing swirling ocean currents, tiny shells, and sea turtles from the center outward! No color palette stress—just pick up one archival fineliner and print 2 free sample sheets."),
    ("B0H9DN6XHK", 30, "ink-tracing", "kdp-b0h9dn6xhk", "b0h9dn6xhk-pin-12-ornate-seahorse-swirls.jpg",
     "https://tinyanimalworlds.com/blog/ink-tracing-coloring-guide-ocean-nature",
     "ink_split_black", "BEFORE & AFTER", "Ornate Seahorse", "Light-gray guide to crisp black ink",
     "Ornate Seahorse Ink Tracing Transformation + 2 Free Ocean Tracing Sheets",
     "Watch intricate seahorse swirls transform from soft light-gray outlines into crisp black ink illustration! Discover our favorite smudge-free fineliners and print 2 free real ocean sample pages."),
    ("B0H9DN6XHK", 32, "ink-tracing", "kdp-b0h9dn6xhk", "b0h9dn6xhk-pin-13-sleeping-baby-seal-reef.jpg",
     "https://tinyanimalworlds.com/blog/ink-tracing-coloring-guide-ocean-nature",
     "ink_split_sepia", "COZY EVENING ART", "Sleeping Baby Seal", "20-minute relaxing fineliner unwind",
     "Cute Sleeping Baby Seal Ocean Ink Tracing + Free Printable Sample Pages",
     "Looking for a gentle screen-free evening ritual? Trace this peaceful sleeping baby seal surrounded by sea stars and shells using a single fineliner—grab 2 free real tracing pages to try tonight."),

    # --- Group B: B0H6V4ZHVS Ink Tracing Florals & Mandalas (7 pins -> ink-tracing) ---
    ("B0H6V4ZHVS", 16, "ink-tracing", "kdp-b0h6v4zhvs", "b0h6v4zhvs-pin-06-starburst-petal-mandala.jpg",
     "https://tinyanimalworlds.com/blog/floral-mandala-ink-tracing-mindful-coloring",
     "ink_split_black", "FREE PRINTABLE", "Starburst Mandala", "Calm your mind with symmetrical tracing",
     "Symmetrical Starburst Petal Mandala Ink Tracing + 2 Free Printable Sheets",
     "Quiet a racing mind in 20 minutes with repetitive botanical petal tracing! Soft gray guides keep every mandala petal crisp and balanced—print 2 free floral mandala tracing sheets at home."),
    ("B0H6V4ZHVS", 18, "ink-tracing", "kdp-b0h6v4zhvs", "b0h6v4zhvs-pin-07-blooming-dahlia-mandala.jpg",
     "https://tinyanimalworlds.com/blog/floral-mandala-ink-tracing-mindful-coloring",
     "ink_split_plum", "MINDFUL FLOW", "Blooming Dahlia", "Try burgundy or plum ink on petals",
     "Blooming Dahlia Ink Tracing Idea (Try Burgundy Ink!) + Free Printables",
     "Elevate floral mandala tracing with deep burgundy or plum 0.2mm fineliners! See how rich colored ink transforms layered dahlia petals, plus download 2 free printable mandala tracing sheets."),
    ("B0H6V4ZHVS", 20, "ink-tracing", "kdp-b0h6v4zhvs", "b0h6v4zhvs-pin-08-water-lilies-pond.jpg",
     "https://tinyanimalworlds.com/blog/floral-mandala-ink-tracing-mindful-coloring",
     "ink_split_black", "1 PEN RELAXATION", "Lotus Water Lilies", "Trace serene pond ripples & blooms",
     "Serene Lotus & Water Lilies Ink Tracing Guide + 2 Free Sample Sheets",
     "Slow down with flowing water lily pads and blooming lotus outlines designed for archival fineliners! Includes our center-outward tracing routine and 2 free real printable sample pages."),
    ("B0H6V4ZHVS", 24, "ink-tracing", "kdp-b0h6v4zhvs", "b0h6v4zhvs-pin-09-honeycomb-wildflowers.jpg",
     "https://tinyanimalworlds.com/blog/floral-mandala-ink-tracing-mindful-coloring",
     "ink_split_sepia", "VINTAGE SKETCH", "Honeycomb Florals", "Sepia ink botanical journal aesthetic",
     "Botanical Honeycomb & Wildflowers Ink Tracing + Free Printable Samples",
     "Turn geometric honeycombs and wildflowers into frame-worthy botanical ink art with a warm sepia fineliner! Explore 3 calming floral palettes and print 2 free tracing sheets at tinyanimalworlds.com."),
    ("B0H6V4ZHVS", 26, "ink-tracing", "kdp-b0h6v4zhvs", "b0h6v4zhvs-pin-10-vintage-botanical-poppies.jpg",
     "https://tinyanimalworlds.com/blog/floral-mandala-ink-tracing-mindful-coloring",
     "ink_split_plum", "FREE PRINTABLE", "Botanical Poppies", "Crisp ink linework for stress relief",
     "Vintage Botanical Poppies Ink Tracing Page + 2 Free Floral Sample Sheets",
     "Love vintage herbarium art? Trace delicate poppy stems and ruffled petals over soft gray lines with zero drawing stress! Grab 2 free printable floral mandala sheets to practice tonight."),
    ("B0H6V4ZHVS", 28, "ink-tracing", "kdp-b0h6v4zhvs", "b0h6v4zhvs-pin-11-symmetrical-lotus-mandala.jpg",
     "https://tinyanimalworlds.com/blog/floral-mandala-ink-tracing-mindful-coloring",
     "ink_split_black", "BEFORE & AFTER", "Layered Lotus Art", "Center-outward mindful ink tracing",
     "Layered Lotus Mandala Before & After Ink Tracing + Free Printable Pages",
     "Watch soft light-gray lotus petals turn into crisp symmetrical black-ink mandala art! Learn our anti-smudge hand placement trick and download 2 free floral ink tracing sheets."),
    ("B0H6V4ZHVS", 30, "ink-tracing", "kdp-b0h6v4zhvs", "b0h6v4zhvs-pin-12-cherry-blossom-branch.jpg",
     "https://tinyanimalworlds.com/blog/floral-mandala-ink-tracing-mindful-coloring",
     "ink_split_sepia", "20-MIN UNWIND", "Cherry Blossoms", "Delicate 0.1mm sakura ink tracing",
     "Delicate Cherry Blossom Branch Ink Tracing + 2 Free Printable Floral Sheets",
     "Practice feather-light 0.1mm fineliner strokes on drifting cherry blossom petals! Read our mindful ink tracing guide and print 2 free floral & mandala sample sheets with 1 click."),

    # --- Group C: B0H87JXZMD Watercolor Ocean (7 pins -> watercolor-ocean) ---
    ("B0H87JXZMD", 16, "watercolor-ocean", "kdp-b0h87jxzmd", "b0h87jxzmd-pin-06-great-ocean-wave.jpg",
     "https://tinyanimalworlds.com/blog/watercolor-coloring-guide-paper-brushes-techniques",
     "watercolor_ocean", "WATERCOLOR DEMO", "Great Ocean Wave", "Wet-on-wet turquoise & cerulean wash",
     "How to Paint Luminous Ocean Waves on Printable Pages + 2 Free Samples",
     "Turn crisp ocean wave line art into glowing cerulean and seafoam watercolor art! Learn our tested laser vs. inkjet waterproof paper guide and print 2 free ocean watercolor sample sheets."),
    ("B0H87JXZMD", 18, "watercolor-ocean", "kdp-b0h87jxzmd", "b0h87jxzmd-pin-07-clownfish-sea-anemone.jpg",
     "https://tinyanimalworlds.com/blog/watercolor-coloring-guide-paper-brushes-techniques",
     "watercolor_coral", "FREE PRINTABLE", "Coral Clownfish", "Vibrant coral, gold & aqua washes",
     "Watercolor Coral Reef & Clownfish Coloring Tutorial + Free Printable Pages",
     "Blend bright coral orange and sunlit turquoise without warping your paper! Follow our painter's-tape anti-curl method and print 2 free ocean watercolor sample sheets on 110 lb cardstock."),
    ("B0H87JXZMD", 20, "watercolor-ocean", "kdp-b0h87jxzmd", "b0h87jxzmd-pin-08-coastal-cliffside-cove.jpg",
     "https://tinyanimalworlds.com/blog/watercolor-coloring-guide-paper-brushes-techniques",
     "watercolor_sunset", "WATERCOLOR GUIDE", "Coastal Cliff Cove", "Warm sunset peach & turquoise sea",
     "Coastal Cliffside Cove Watercolor Wash Guide + 2 Free Ocean Printables",
     "Master soft sky-to-sea watercolor gradients on printable coloring pages! Includes brush sizes, paper weight chart (90–140 lb), and 2 free real ocean watercolor sample sheets."),
    ("B0H87JXZMD", 22, "watercolor-ocean", "kdp-b0h87jxzmd", "b0h87jxzmd-pin-09-gliding-manta-ray.jpg",
     "https://tinyanimalworlds.com/blog/watercolor-coloring-guide-paper-brushes-techniques",
     "watercolor_ocean", "BEGINNER WASH", "Gliding Manta Ray", "Easy 3-color indigo & teal gradient",
     "Easy Beginner Manta Ray Watercolor Coloring Idea + 2 Free Sample Sheets",
     "Open coastal compositions are the easiest way to learn wet-on-wet watercolor blending! Grab our 3-color ocean wash recipe and print 2 free ocean watercolor pages at tinyanimalworlds.com."),
    ("B0H87JXZMD", 24, "watercolor-ocean", "kdp-b0h87jxzmd", "b0h87jxzmd-pin-10-sailboat-calm-horizon.jpg",
     "https://tinyanimalworlds.com/blog/watercolor-coloring-guide-paper-brushes-techniques",
     "watercolor_sunset", "FREE PRINTABLE", "Sunset Sailboat", "Golden sky reflections in watercolor",
     "Peaceful Sunset Sailboat Watercolor Coloring Guide + Free Ocean Samples",
     "Paint glowing peach-and-gold reflections across calm ocean ripples without smearing your printed lines! Read our waterproof printer ink guide and download 2 free ocean watercolor pages."),
    ("B0H87JXZMD", 30, "watercolor-ocean", "kdp-b0h87jxzmd", "b0h87jxzmd-pin-11-flowing-ocean-octopus.jpg",
     "https://tinyanimalworlds.com/blog/watercolor-coloring-guide-paper-brushes-techniques",
     "watercolor_coral", "BEFORE & AFTER", "Ocean Octopus Art", "Coral pink & deep sea teal wash",
     "Watercolor Ocean Octopus Color Blending Guide + 2 Free Printable Sheets",
     "See how layered coral pink and deep lagoon teal turn an ocean octopus outline into vibrant watercolor art! Includes paper prep tips and 2 free printable ocean coloring samples."),
    ("B0H87JXZMD", 32, "watercolor-ocean", "kdp-b0h87jxzmd", "b0h87jxzmd-pin-12-wooden-beach-pier.jpg",
     "https://tinyanimalworlds.com/blog/watercolor-coloring-guide-paper-brushes-techniques",
     "watercolor_sunset", "PAPER & BRUSH TIPS", "Sunset Beach Pier", "Stop paper buckling with 1 simple tip",
     "Sunset Beach Pier Watercolor Tutorial + 2 Free Printable Ocean Pages",
     "Tired of thin coloring pages pilling or curling with watercolor? Follow our 110 lb cardstock printing checklist and grab 2 free ocean watercolor sample sheets to paint tonight."),

    # --- Group D: B0HF5DDTXB Woodland Fox (8 pins -> woodland-fox) ---
    ("B0HF5DDTXB", 36, "woodland-fox", "kdp-b0hf5ddtxb", "b0hf5ddtxb-pin-06-fox-floral-wreath.jpg",
     "https://tinyanimalworlds.com/blog/woodland-fox-coloring-guide-fur-shading-palettes",
     "fox_autumn", "FREE PRINTABLE", "Fox Floral Wreath", "4-pencil russet fur shading formula",
     "Woodland Fox Floral Wreath Coloring Page + 4-Pencil Fur Shading Guide",
     "Make red fox fur glow against mossy forest berries! Follow our 4-pencil layering formula (Warm Cream, Golden Ochre, Burnt Sienna, Espresso) and print 2 free real fox coloring pages."),
    ("B0HF5DDTXB", 44, "woodland-fox", "kdp-b0hf5ddtxb", "b0hf5ddtxb-pin-07-ornate-paisley-fox.jpg",
     "https://tinyanimalworlds.com/blog/woodland-fox-coloring-guide-fur-shading-palettes",
     "fox_forest", "FUR SHADING TIP", "Ornate Paisley Fox", "Copper fur + deep birch forest contrast",
     "Intricate Paisley Woodland Fox Coloring Inspiration + 2 Free Fox Samples",
     "See how rich autumn copper fur pops against cool pine-green birch woods! Learn directional pencil strokes for realistic fur depth and grab 2 free printable adult fox coloring pages."),
    ("B0HF5DDTXB", 52, "woodland-fox", "kdp-b0hf5ddtxb", "b0hf5ddtxb-pin-08-fox-rowan-berries.jpg",
     "https://tinyanimalworlds.com/blog/woodland-fox-coloring-guide-fur-shading-palettes",
     "fox_autumn", "AUTUMN PALETTE", "Fox & Rowan Berries", "Warm ochre, terracotta & sage leaves",
     "Cute Fox Under Autumn Rowan Berries Coloring Guide + Free Printable Pages",
     "Color warm copper fox fur and bright autumn berries with zero flat orange! Read our colored-pencil blending guide and print 2 free woodland fox sample sheets at tinyanimalworlds.com."),
    ("B0HF5DDTXB", 56, "woodland-fox", "kdp-b0hf5ddtxb", "b0hf5ddtxb-pin-09-fox-and-stag-deer.jpg",
     "https://tinyanimalworlds.com/blog/woodland-fox-coloring-guide-fur-shading-palettes",
     "fox_forest", "FREE PRINTABLE", "Fox & Woodland Stag", "Cozy forest shading palette & guide",
     "Woodland Fox & Stag Deer Forest Coloring Guide + 2 Free Sample Sheets",
     "Bring quiet storybook forest scenes to life with complementary warm russet and mossy pine shades! Download 2 free real woodland fox coloring pages from our 55-page adult book."),
    ("B0HF5DDTXB", 64, "woodland-fox", "kdp-b0hf5ddtxb", "b0hf5ddtxb-pin-10-fox-and-owl-moon.jpg",
     "https://tinyanimalworlds.com/blog/woodland-fox-coloring-guide-fur-shading-palettes",
     "fox_twilight", "TWILIGHT PALETTE", "Fox & Moonlit Owl", "Warm russet vs. cool indigo night sky",
     "Moonlit Fox & Owl Coloring Color Palette + 2 Free Printable Fox Pages",
     "Pair warm burnt-sienna fox fur with deep twilight indigo and golden moonlight for instant storybook contrast! Read our fox fur shading guide and print 2 free sample pages."),
    ("B0HF5DDTXB", 76, "woodland-fox", "kdp-b0hf5ddtxb", "b0hf5ddtxb-pin-11-fox-forest-stream.jpg",
     "https://tinyanimalworlds.com/blog/woodland-fox-coloring-guide-fur-shading-palettes",
     "fox_forest", "BEFORE & AFTER", "Fox by Forest Stream", "Layering fur, ferns & sunlit water",
     "Woodland Fox by a Forest Stream Coloring Tutorial + 2 Free Fox Samples",
     "Learn how to layer soft cream muzzle highlights and deep espresso tail shadows over crisp woodland fox outlines! Includes 4-pencil swatch chart and 2 free printable fox coloring sheets."),
    ("B0HF5DDTXB", 84, "woodland-fox", "kdp-b0hf5ddtxb", "b0hf5ddtxb-pin-12-fox-wildflower-meadow.jpg",
     "https://tinyanimalworlds.com/blog/woodland-fox-coloring-guide-fur-shading-palettes",
     "fox_autumn", "COLORING GUIDE", "Fox in Wildflowers", "Stop coloring foxes flat orange!",
     "Woodland Fox in Wildflower Meadow Coloring Tips + 2 Free Printable Sheets",
     "Stop coloring foxes flat orange! Follow our 4-step colored-pencil fur shading guide to create plush storybook texture, plus print 2 free full-page woodland fox sample sheets."),
    ("B0HF5DDTXB", 88, "woodland-fox", "kdp-b0hf5ddtxb", "b0hf5ddtxb-pin-13-fox-autumn-maple-woods.jpg",
     "https://tinyanimalworlds.com/blog/woodland-fox-coloring-guide-fur-shading-palettes",
     "fox_twilight", "FREE PRINTABLE", "Autumn Birch Fox", "Rich maple leaves & cozy fur shading",
     "Autumn Maple Woods Fox Coloring Inspiration + 2 Free Printable Fox Pages",
     "Unwind with crisp woodland fox illustrations surrounded by falling maple leaves and birch trees! Grab our 4-pencil fur palette and print 2 free adult fox coloring samples today."),
]


def load_font(path: str, size: int, index: int = 0):
    try:
        return ImageFont.truetype(path, size=size, index=index)
    except Exception:
        return ImageFont.load_default()


def extract_clean_art(doc, page_idx: int, target_w: int, target_h: int) -> np.ndarray:
    """Render PDF page at high DPI, trim excess blank margins, and fit into crisp white card."""
    pix = doc[page_idx].get_pixmap(matrix=pymupdf.Matrix(2.4, 2.4))
    im = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
    arr = np.array(im, dtype=np.uint8)
    gray = cv2.cvtColor(arr, cv2.COLOR_RGB2GRAY)
    ys, xs = np.where(gray < 240)
    if len(xs) > 100:
        pad = 22
        x0 = max(0, int(xs.min()) - pad)
        y0 = max(0, int(ys.min()) - pad)
        x1 = min(arr.shape[1], int(xs.max()) + pad)
        y1 = min(arr.shape[0], int(ys.max()) + pad)
        im = Image.fromarray(arr[y0:y1, x0:x1])

    inner_pad = 30
    aw, ah = target_w - inner_pad * 2, target_h - inner_pad * 2
    scale = min(aw / im.width, ah / im.height)
    nw, nh = max(1, int(im.width * scale)), max(1, int(im.height * scale))
    im_rs = im.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", (target_w, target_h), (255, 255, 255))
    canvas.paste(im_rs, ((target_w - nw) // 2, (target_h - nh) // 2))
    return np.array(canvas, dtype=np.uint8)


def style_ink_split(art_rgb: np.ndarray, ink_rgb, accent_rgb):
    """High-contrast diagonal BEFORE (soft gray guide) -> AFTER (rich archival ink) split (65% inked for strong mobile pop)."""
    h, w, _ = art_rgb.shape
    g = cv2.cvtColor(art_rgb, cv2.COLOR_RGB2GRAY).astype(np.float32)

    # Soft light-gray guide side
    before_v = np.clip(255.0 - (255.0 - g) * 0.52, 0, 255)
    before_rgb = np.stack([before_v, before_v * 0.996, before_v * 0.988], axis=-1)

    # Rich, bold inked side (high contrast for mobile feed!)
    ink_s = np.clip((236.0 - g) / 62.0, 0.0, 1.0)
    ink_s = np.power(ink_s, 0.66)
    ink_dil = cv2.dilate(ink_s, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)), iterations=1)
    ink_f = np.maximum(ink_s, ink_dil * 0.85)[..., None]
    paper_warm = np.array([254.0, 251.0, 246.0], dtype=np.float32)
    ink_col = np.array(ink_rgb, dtype=np.float32)
    after_rgb = paper_warm * (1.0 - ink_f) + ink_col * ink_f

    # Diagonal split exposing ~65% richly inked (bottom-right/center) vs 35% soft gray (top-left)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    diag = (xx / w) * 0.65 + (yy / h) * 0.35
    split_pos = 0.40
    mask = (diag >= split_pos).astype(np.float32)[..., None]
    comp = before_rgb * (1.0 - mask) + after_rgb * mask

    # Crisp accent divider line along diagonal
    dist = np.abs(diag - split_pos)
    line_mask = (dist < 0.0045)[..., None]
    comp = np.where(line_mask, np.array(accent_rgb, dtype=np.float32), comp)
    return np.clip(comp, 0, 255).astype(np.uint8)


def style_watercolor_split(art_rgb: np.ndarray, palette_stops):
    """Vibrant organic watercolor wash over 65% of illustration + crisp original line-art on 35%."""
    h, w, _ = art_rgb.shape
    g = cv2.cvtColor(art_rgb, cv2.COLOR_RGB2GRAY).astype(np.float32)

    # Build rich multi-stop wet-on-wet watercolor wash field
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    xn, yn = xx / w, yy / h
    # Organic swirl perturbation
    p1 = np.clip(yn + 0.14 * np.sin(xn * 5.2 + 0.4) + 0.08 * np.cos(yn * 6.5), 0.0, 1.0)
    p2 = np.clip(xn + 0.12 * np.cos(yn * 4.8) - 0.07 * np.sin(xn * 7.1), 0.0, 1.0)

    c0 = np.array(palette_stops[0], dtype=np.float32)
    c1 = np.array(palette_stops[1], dtype=np.float32)
    c2 = np.array(palette_stops[2], dtype=np.float32)
    c3 = np.array(palette_stops[3], dtype=np.float32)

    top_mix = c0 * (1.0 - p2[..., None]) + c1 * p2[..., None]
    bot_mix = c2 * (1.0 - p2[..., None]) + c3 * p2[..., None]
    wash = top_mix * (1.0 - p1[..., None]) + bot_mix * p1[..., None]

    # Soft radial paper-glow vignette so outer corners stay airy like real wet-on-wet watercolor
    rad = np.hypot((xn - 0.5) * 1.15, (yn - 0.5) * 1.15)
    art_density = cv2.GaussianBlur((g < 225).astype(np.float32), (81, 81), 0)
    art_density = np.clip(art_density * 4.2, 0.0, 1.0)
    wash_strength = np.clip((1.0 - np.clip((rad - 0.36) * 2.2, 0.0, 0.72)) * (0.45 + 0.55 * art_density), 0.0, 0.94)[..., None]

    paper = np.array([254.0, 252.0, 248.0], dtype=np.float32)
    painted = paper * (1.0 - wash_strength) + wash * wash_strength

    # Multiply crisp ink lines cleanly on top
    line_k = np.clip((g - 20.0) / 218.0, 0.0, 1.0)[..., None]
    after_rgb = painted * line_k + np.array([24.0, 34.0, 44.0], dtype=np.float32) * (1.0 - line_k)

    # Diagonal split: top-left 34% crisp printable line art, bottom-right 66% luminous watercolor
    diag = xn * 0.62 + yn * 0.38
    split_pos = 0.37
    m = (diag >= split_pos).astype(np.float32)[..., None]
    comp = art_rgb.astype(np.float32) * (1.0 - m) + after_rgb * m
    dist = np.abs(diag - split_pos)
    comp = np.where((dist < 0.0045)[..., None], np.array([255.0, 255.0, 255.0], dtype=np.float32), comp)
    return np.clip(comp, 0, 255).astype(np.uint8)


def style_fox_colored_split(art_rgb: np.ndarray, theme: str):
    """Region-aware warm russet fox + pine/autumn/twilight shading over 68% of the page, crisp line-art on 32%."""
    h, w, _ = art_rgb.shape
    g = cv2.cvtColor(art_rgb, cv2.COLOR_RGB2GRAY)
    _, white = cv2.threshold(g, 188, 255, cv2.THRESH_BINARY)
    white_c = cv2.erode(white, np.ones((2, 2), np.uint8), iterations=1)
    n_lbl, labels, stats, centroids = cv2.connectedComponentsWithStats(white_c, connectivity=4)
    border = set(np.unique(labels[0, :])) | set(np.unique(labels[-1, :])) | set(np.unique(labels[:, 0])) | set(np.unique(labels[:, -1]))

    if theme == "fox_autumn":
        center_cols = [(214, 108, 56), (234, 166, 86), (246, 224, 188), (186, 74, 48)]
        outer_cols = [(118, 150, 98), (86, 120, 82), (218, 148, 72), (168, 118, 78)]
    elif theme == "fox_twilight":
        center_cols = [(216, 106, 54), (236, 164, 88), (248, 232, 202), (182, 78, 46)]
        outer_cols = [(72, 98, 142), (98, 126, 168), (54, 78, 114), (232, 204, 124)]
    else:  # fox_forest
        center_cols = [(212, 104, 52), (232, 158, 82), (246, 228, 196), (176, 78, 46)]
        outer_cols = [(94, 134, 92), (130, 164, 112), (68, 104, 76), (164, 132, 96)]

    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    shade = 0.88 + 0.16 * (1.0 - (0.55 * (yy / h) + 0.45 * (xx / w)))
    colored = np.full((h, w, 3), 252.0, dtype=np.float32)

    # Soft tinted ambient sky/meadow wash behind open areas
    bg_tint = np.array([245.0, 240.0, 230.0] if theme != "fox_twilight" else [224.0, 230.0, 242.0], dtype=np.float32)
    colored[:] = bg_tint

    for lbl in range(1, n_lbl):
        if lbl in border:
            continue
        area = int(stats[lbl, cv2.CC_STAT_AREA])
        if area < 50:
            continue
        cx, cy = float(centroids[lbl][0]), float(centroids[lbl][1])
        dist = math.hypot((cx - w * 0.5) / w, (cy - h * 0.54) / h)
        if dist < 0.28:
            rgb = center_cols[lbl % len(center_cols)]
        else:
            rgb = outer_cols[lbl % len(outer_cols)]
        rmask = cv2.dilate((labels == lbl).astype(np.uint8), np.ones((3, 3), np.uint8), iterations=1).astype(bool)
        for ch in range(3):
            colored[:, :, ch] = np.where(rmask, np.clip(rgb[ch] * shade, 0, 255), colored[:, :, ch])

    ink_k = np.clip((g.astype(np.float32) - 18.0) / 215.0, 0.0, 1.0)[..., None]
    after_rgb = colored * ink_k + np.array([28.0, 22.0, 18.0], dtype=np.float32) * (1.0 - ink_k)

    # Clean diagonal split: 32% crisp B&W line art (top-left) vs 68% warmly shaded color (center/bottom-right)
    diag = (xx / w) * 0.62 + (yy / h) * 0.38
    split_pos = 0.36
    m = (diag >= split_pos).astype(np.float32)[..., None]
    comp = art_rgb.astype(np.float32) * (1.0 - m) + after_rgb * m
    comp = np.where((np.abs(diag - split_pos) < 0.0045)[..., None], np.array([255.0, 255.0, 255.0], dtype=np.float32), comp)
    return np.clip(comp, 0, 255).astype(np.uint8)


THEMES = {
    "ink_split_black":  {"header": (18, 66, 82),  "bg": (244, 240, 232), "badge_bg": (242, 198, 92), "badge_fg": (24, 34, 40),  "cta_bg": (18, 66, 82),  "ink": (20, 24, 28),  "accent": (18, 114, 138), "split_labels": ("GRAY GUIDE", "BLACK INK"), "cta": "GET 2 FREE TRACING SHEETS"},
    "ink_split_navy":   {"header": (22, 52, 92),  "bg": (240, 244, 248), "badge_bg": (246, 206, 108),"badge_fg": (20, 32, 52),  "cta_bg": (22, 52, 92),  "ink": (18, 46, 88),  "accent": (36, 98, 162),  "split_labels": ("GRAY GUIDE", "NAVY INK"),  "cta": "GET 2 FREE TRACING SHEETS"},
    "ink_split_sepia":  {"header": (88, 52, 34),  "bg": (248, 242, 232), "badge_bg": (242, 202, 112),"badge_fg": (48, 28, 18),  "cta_bg": (88, 52, 34),  "ink": (76, 42, 24),  "accent": (162, 96, 56),  "split_labels": ("GRAY GUIDE", "SEPIA INK"), "cta": "GET 2 FREE TRACING SHEETS"},
    "ink_split_plum":   {"header": (96, 40, 68),  "bg": (249, 242, 245), "badge_bg": (248, 210, 126),"badge_fg": (54, 22, 38),  "cta_bg": (96, 40, 68),  "ink": (92, 28, 58),  "accent": (168, 68, 112), "split_labels": ("GRAY GUIDE", "PLUM INK"),  "cta": "GET 2 FREE TRACING SHEETS"},
    "watercolor_ocean": {"header": (16, 88, 112), "bg": (238, 246, 248), "badge_bg": (250, 214, 110),"badge_fg": (14, 52, 66),  "cta_bg": (16, 88, 112), "stops": [(118, 204, 222), (76, 166, 206), (36, 118, 162), (74, 188, 178)], "split_labels": ("LINE ART", "WATERCOLOR"), "cta": "PRINT 2 FREE OCEAN PAGES"},
    "watercolor_coral": {"header": (176, 74, 68), "bg": (250, 243, 238), "badge_bg": (252, 220, 128),"badge_fg": (82, 30, 26),  "cta_bg": (176, 74, 68), "stops": [(244, 152, 128), (242, 198, 122), (78, 184, 188), (44, 134, 164)], "split_labels": ("LINE ART", "WATERCOLOR"), "cta": "PRINT 2 FREE OCEAN PAGES"},
    "watercolor_sunset":{"header": (168, 84, 52), "bg": (250, 244, 236), "badge_bg": (254, 222, 132),"badge_fg": (76, 36, 20),  "cta_bg": (168, 84, 52), "stops": [(248, 186, 122), (240, 136, 124), (86, 172, 196), (48, 112, 158)], "split_labels": ("LINE ART", "WATERCOLOR"), "cta": "PRINT 2 FREE OCEAN PAGES"},
    "fox_autumn":       {"header": (154, 62, 34), "bg": (249, 242, 234), "badge_bg": (248, 212, 112),"badge_fg": (74, 30, 16),  "cta_bg": (154, 62, 34), "split_labels": ("LINE ART", "SHADED FUR"), "cta": "PRINT 2 FREE FOX SAMPLES"},
    "fox_forest":       {"header": (38, 82, 58),  "bg": (242, 246, 240), "badge_bg": (244, 206, 110),"badge_fg": (24, 50, 34),  "cta_bg": (38, 82, 58),  "split_labels": ("LINE ART", "SHADED FUR"), "cta": "PRINT 2 FREE FOX SAMPLES"},
    "fox_twilight":     {"header": (36, 54, 92),  "bg": (240, 242, 248), "badge_bg": (248, 208, 112),"badge_fg": (24, 34, 58),  "cta_bg": (36, 54, 92),  "split_labels": ("LINE ART", "SHADED FUR"), "cta": "PRINT 2 FREE FOX SAMPLES"},
}


def draw_centered(draw, text, y, font, fill):
    bb = draw.textbbox((0, 0), text, font=font)
    tw = bb[2] - bb[0]
    draw.text(((W - tw) // 2, y), text, font=font, fill=fill)


def draw_pill(draw, text, cx, cy, font, bg, fg, pad_x=28, pad_y=11):
    bb = draw.textbbox((0, 0), text, font=font)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    x0, y0 = int(cx - tw / 2 - pad_x), int(cy - th / 2 - pad_y)
    x1, y1 = int(cx + tw / 2 + pad_x), int(cy + th / 2 + pad_y)
    draw.rounded_rectangle([x0, y0, x1, y1], radius=(y1 - y0) // 2, fill=bg)
    draw.text((int(cx - tw / 2), int(cy - th / 2 - bb[1] * 0.45)), text, font=font, fill=fg)


def render_pin(doc, page_idx: int, style_key: str, badge_txt: str, headline: str, subline: str, out_jpg: Path):
    th = THEMES[style_key]
    canvas = Image.new("RGB", (W, H), th["bg"])
    draw = ImageDraw.Draw(canvas)

    # Strong high-contrast top banner (instant mobile scroll-stopper!)
    header_h = 318
    draw.rectangle([0, 0, W, header_h], fill=th["header"])
    # Subtle warm gold divider accent stripe
    draw.rectangle([0, header_h - 8, W, header_h], fill=th["badge_bg"])

    f_badge = load_font(FONT_SANS, 28, index=1)
    f_h1 = load_font(FONT_SERIF_BOLD, 74)
    # Shrink headline slightly if very long
    if draw.textbbox((0, 0), headline, font=f_h1)[2] > 900:
        f_h1 = load_font(FONT_SERIF_BOLD, 64)
    f_sub = load_font(FONT_SANS, 30, index=0)
    f_cta = load_font(FONT_SANS, 34, index=1)
    f_url = load_font(FONT_SANS, 26, index=0)
    f_chip = load_font(FONT_SANS, 22, index=1)

    draw_pill(draw, badge_txt, W // 2, 66, f_badge, th["badge_bg"], th["badge_fg"], pad_x=32, pad_y=10)
    draw_centered(draw, headline, 120, f_h1, (255, 255, 255))
    draw_centered(draw, subline, 226, f_sub, (236, 240, 242))

    # Framed hero artwork card (880 x 960)
    card_w, card_h = 880, 960
    card_x, card_y = (W - card_w) // 2, 346
    art_raw = extract_clean_art(doc, page_idx, card_w, card_h)

    if style_key.startswith("ink_split_"):
        art_styled = style_ink_split(art_raw, th["ink"], th["accent"])
    elif style_key.startswith("watercolor_"):
        art_styled = style_watercolor_split(art_raw, th["stops"])
    else:
        art_styled = style_fox_colored_split(art_raw, style_key)

    # Soft shadow behind artwork card
    sh_pad = 36
    sh = Image.new("RGBA", (card_w + sh_pad * 2, card_h + sh_pad * 2), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    sd.rounded_rectangle([sh_pad, sh_pad + 10, sh_pad + card_w, sh_pad + card_h + 10], radius=24, fill=(32, 26, 22, 60))
    sh = sh.filter(ImageFilter.GaussianBlur(16))

    c_rgba = canvas.convert("RGBA")
    c_rgba.alpha_composite(sh, (card_x - sh_pad, card_y - sh_pad))
    canvas = c_rgba.convert("RGB")

    mask = Image.new("L", (card_w, card_h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, card_w - 1, card_h - 1], radius=24, fill=255)
    canvas.paste(Image.fromarray(art_styled), (card_x, card_y), mask)

    draw = ImageDraw.Draw(canvas)
    # Clean crisp BEFORE / AFTER chips inside corners of art card
    lbl_l, lbl_r = th["split_labels"]
    draw_pill(draw, lbl_l, card_x + 128, card_y + 42, f_chip, (108, 114, 120), (255, 255, 255), pad_x=20, pad_y=8)
    draw_pill(draw, lbl_r, card_x + card_w - 134, card_y + card_h - 42, f_chip, th["header"], (255, 255, 255), pad_x=22, pad_y=8)

    # Bottom bold click-trigger CTA + clean domain
    draw_pill(draw, th["cta"], W // 2, 1372, f_cta, th["cta_bg"], (255, 255, 255), pad_x=48, pad_y=18)
    draw_centered(draw, "tinyanimalworlds.com", 1438, f_url, (82, 86, 92))

    out_jpg.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out_jpg, format="JPEG", quality=88, optimize=True)
    return out_jpg.stat().st_size


def main():
    docs = {asin: pymupdf.open(path) for asin, path in PDFS.items()}
    queue = json.load(open(QUEUE_PATH, encoding="utf-8"))
    existing_guids = {x["guid"] for x in queue["items"]}

    generated_paths = []
    added = 0
    for (asin, p_idx, feed, folder, fname, link, style_key, badge, head, sub, title, desc) in ITEMS:
        out_jpg = Path("public/pinterest") / folder / fname
        size_bytes = render_pin(docs[asin], p_idx, style_key, badge, head, sub, out_jpg)
        generated_paths.append(out_jpg)
        img_url = f"{BASE_URL}/pinterest/{folder}/{fname}"
        if img_url not in existing_guids:
            queue["items"].append({
                "feed": feed,
                "guid": img_url,
                "title": title,
                "link": link,
                "description": desc,
                "image_url": img_url,
                "image_bytes": size_bytes,
                "released": False,
                "released_batch": None,
                "pubDate": None,
            })
            existing_guids.add(img_url)
            added += 1

    with open(QUEUE_PATH, "w", encoding="utf-8") as f:
        json.dump(queue, f, indent=2, ensure_ascii=False)

    # Render 6x5 QA contact sheet (all 30 pins!)
    tw, th = 220, 330
    cols, rows = 6, 5
    sheet = Image.new("RGB", (cols * tw + (cols + 1) * 14, rows * th + (rows + 1) * 14), (24, 24, 28))
    for i, jp in enumerate(generated_paths):
        im = Image.open(jp).resize((tw, th), Image.Resampling.LANCZOS)
        r, c = i // cols, i % cols
        sheet.paste(im, (14 + c * (tw + 14), 14 + r * (th + 14)))
    cs_path = SCRATCH_DIR / "ammo30_contact_sheet.png"
    sheet.save(cs_path, quality=88)

    pending = sum(1 for x in queue["items"] if not x.get("released"))
    print(f"Generated {len(generated_paths)} high-CTR pins | Added to queue: {added} | Total queued (unreleased): {pending}")
    print(f"Contact sheet saved: {cs_path}")


if __name__ == "__main__":
    main()
