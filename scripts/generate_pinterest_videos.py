#!/usr/bin/env python3
"""
Generate free local 1080x1920 (9:16, 30fps, 12s) Pinterest Video Pins
from real Store A KDP coloring book interior samples.
Outputs MP4 files to output/pinterest-videos/ and 4-frame preview sheets.
"""
import math
import os
import subprocess
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1080, 1920
FPS = 30
DURATION = 12.0
TOTAL_FRAMES = int(FPS * DURATION)

OUT_DIR = Path("output/pinterest-videos")
OUT_DIR.mkdir(parents=True, exist_ok=True)

FONT_SERIF_BOLD = "/System/Library/Fonts/Supplemental/Georgia Bold.ttf"
FONT_SANS = "/System/Library/Fonts/HelveticaNeue.ttc"


def load_font(path: str, size: int, index: int = 0) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(path, size=size, index=index)
    except Exception:
        return ImageFont.load_default()


def ease_in_out(x: float) -> float:
    x = max(0.0, min(1.0, x))
    return x * x * (3.0 - 2.0 * x)


def make_paper_bg(bg_rgb, accent_rgb):
    """Create warm studio background with subtle vertical vignette and paper grain."""
    y_grad = np.linspace(0, 1, H, dtype=np.float32)[:, None, None]
    base = np.array(bg_rgb, dtype=np.float32)
    bottom = np.array(accent_rgb, dtype=np.float32)
    arr = base * (1.0 - y_grad * 0.45) + bottom * (y_grad * 0.45)
    arr = np.broadcast_to(arr, (H, W, 3)).copy()
    rng = np.random.default_rng(42)
    noise = rng.normal(0, 2.2, (H, W, 1)).astype(np.float32)
    arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
    return Image.fromarray(arr, mode="RGB")


def draw_centered_text(draw, text, y, font, fill):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text(((W - tw) // 2, y), text, font=font, fill=fill)
    return th


def draw_pill(draw, text, cx, cy, font, bg_fill, text_fill, pad_x=34, pad_y=14, outline=None, width=2):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    x0 = int(cx - tw / 2 - pad_x)
    y0 = int(cy - th / 2 - pad_y)
    x1 = int(cx + tw / 2 + pad_x)
    y1 = int(cy + th / 2 + pad_y)
    radius = (y1 - y0) // 2
    draw.rounded_rectangle([x0, y0, x1, y1], radius=radius, fill=bg_fill, outline=outline, width=width)
    draw.text((int(cx - tw / 2), int(cy - th / 2 - bbox[1] * 0.45)), text, font=font, fill=text_fill)
    return (x0, y0, x1, y1)


def prepare_art_card(img_path: str, card_w=900, card_h=1060, inner_pad=38):
    """Load real KDP interior image and fit cleanly into a white art-paper card."""
    im = Image.open(img_path).convert("RGB")
    avail_w = card_w - inner_pad * 2
    avail_h = card_h - inner_pad * 2
    scale = min(avail_w / im.width, avail_h / im.height)
    nw, nh = int(im.width * scale), int(im.height * scale)
    im_rs = im.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", (card_w, card_h), (255, 255, 255))
    ox = (card_w - nw) // 2
    oy = (card_h - nh) // 2
    canvas.paste(im_rs, (ox, oy))
    return np.array(canvas, dtype=np.uint8)


def create_card_shadow(card_w, card_h, radius=28, blur=24, offset=(0, 14)):
    """Pre-render crisp drop shadow + rounded mask for the paper sheet."""
    pad = blur * 2 + 24
    sh = Image.new("RGBA", (card_w + pad * 2, card_h + pad * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(sh)
    d.rounded_rectangle(
        [pad + offset[0], pad + offset[1], pad + card_w + offset[0], pad + card_h + offset[1]],
        radius=radius,
        fill=(48, 36, 28, 52),
    )
    sh = sh.filter(ImageFilter.GaussianBlur(blur))

    mask = Image.new("L", (card_w, card_h), 0)
    md = ImageDraw.Draw(mask)
    md.rounded_rectangle([0, 0, card_w - 1, card_h - 1], radius=radius, fill=255)
    return sh, mask, pad


def encode_frames_to_mp4(frames_iter, out_mp4: Path):
    cmd = [
        "ffmpeg", "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(FPS),
        "-i", "-",
        "-f", "lavfi", "-i", "anullsrc=channel_layout=stereo:sample_rate=44100",
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "medium",
        "-c:a", "aac", "-b:a", "128k",
        "-movflags", "+faststart",
        "-shortest",
        str(out_mp4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    preview_frames = {}
    sample_indices = {15, 110, 215, 325}
    for idx, frame_rgb in enumerate(frames_iter):
        proc.stdin.write(frame_rgb.tobytes())
        if idx in sample_indices:
            preview_frames[idx] = Image.fromarray(frame_rgb, mode="RGB")
    proc.stdin.close()
    err = proc.stderr.read().decode("utf-8", errors="ignore")
    rc = proc.wait()
    if rc != 0:
        raise RuntimeError(f"ffmpeg failed ({rc}): {err[-600:]}")
    return preview_frames


def save_contact_sheet(preview_frames: dict, out_png: Path):
    ordered = [preview_frames[k] for k in sorted(preview_frames.keys())]
    tw, th = 270, 480
    sheet = Image.new("RGB", (tw * len(ordered) + 24 * (len(ordered) + 1), th + 48), (30, 30, 34))
    for i, im in enumerate(ordered):
        sheet.paste(im.resize((tw, th), Image.Resampling.LANCZOS), (24 + i * (tw + 24), 24))
    out_png.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_png, quality=92)


def generate_ink_tracing_video(preview_dir: Path):
    """Video 1: B0H9DN6XHK Ocean Ink Tracing Sea Turtle — Light gray -> crisp black fineliner reveal."""
    card_w, card_h = 900, 1060
    card_x, card_y = (W - card_w) // 2, 375

    gray_card = prepare_art_card("public/images/kdp-samples/b0h9dn6xhk-sea-turtle-trace.webp", card_w, card_h, inner_pad=36)
    g = cv2.cvtColor(gray_card, cv2.COLOR_RGB2GRAY).astype(np.float32)

    # Create authentic "light-gray tracing" vs "rich black archival fineliner inked" pair
    # Keep original soft gray (slightly brightened toward warm paper) as BEFORE
    before_gray = np.clip(255.0 - (255.0 - g) * 0.62, 0, 255)
    before_rgb = np.stack([
        np.clip(before_gray * 1.00, 0, 255),
        np.clip(before_gray * 0.995, 0, 255),
        np.clip(before_gray * 0.985, 0, 255),
    ], axis=-1).astype(np.uint8)

    # Rich black archival fineliner strokes for AFTER
    # Any line darker than 236 gets deeply inked to crisp charcoal-black
    ink_strength = np.clip((238.0 - g) / 68.0, 0.0, 1.0)
    ink_strength = np.power(ink_strength, 0.72)
    # Slight dilation of ink for crisp 0.3mm fineliner body
    ink_dil = cv2.dilate(ink_strength, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)), iterations=1)
    ink_combined = np.maximum(ink_strength, ink_dil * 0.78)
    after_v = np.clip(255.0 - ink_combined * 238.0, 16, 255)
    after_rgb = np.stack([
        np.clip(after_v * 0.995, 0, 255),
        np.clip(after_v * 0.99, 0, 255),
        np.clip(after_v * 0.98, 0, 255),
    ], axis=-1).astype(np.uint8)

    # Precompute organic diagonal + wavy sweep field in [0, 1]
    yy, xx = np.mgrid[0:card_h, 0:card_w].astype(np.float32)
    xn = xx / card_w
    yn = yy / card_h
    wave = 0.055 * np.sin(yn * 10.5) + 0.035 * np.cos(xn * 8.0)
    sweep_field = (0.68 * yn + 0.32 * xn + wave)
    sweep_field = (sweep_field - sweep_field.min()) / (sweep_field.max() - sweep_field.min())

    # Static background & typography layer
    bg = make_paper_bg((245, 241, 232), (226, 236, 238))
    sh, mask, sh_pad = create_card_shadow(card_w, card_h)
    bg_rgba = bg.convert("RGBA")
    bg_rgba.alpha_composite(sh, (card_x - sh_pad, card_y - sh_pad))
    base_img = bg_rgba.convert("RGB")

    draw = ImageDraw.Draw(base_img)
    f_badge = load_font(FONT_SANS, 28, index=1)
    f_h1 = load_font(FONT_SERIF_BOLD, 62)
    f_sub = load_font(FONT_SANS, 30, index=0)
    f_cta = load_font(FONT_SANS, 34, index=1)
    f_url = load_font(FONT_SANS, 28, index=0)

    draw_pill(draw, "FREE PRINTABLE SAMPLE", W // 2, 118, f_badge, bg_fill=(27, 84, 102), text_fill=(255, 255, 255), pad_x=30, pad_y=12)
    draw_centered_text(draw, "1 Fineliner. Zero Stress.", 168, f_h1, (26, 48, 58))
    draw_centered_text(draw, "Trace light-gray ocean waves into crisp ink art", 252, f_sub, (72, 95, 104))

    # Bottom specs & CTA
    draw_pill(draw, "0.1mm & 0.5mm Archival Fineliner", W // 2, 1500, f_badge, bg_fill=(255, 255, 255), text_fill=(32, 74, 88), pad_x=30, pad_y=12, outline=(196, 214, 218), width=2)
    draw_pill(draw, "Print 2 Free Ocean Tracing Pages", W // 2, 1605, f_cta, bg_fill=(27, 84, 102), text_fill=(255, 255, 255), pad_x=48, pad_y=20)
    draw_centered_text(draw, "tinyanimalworlds.com", 1685, f_url, (72, 95, 104))

    base_arr = np.array(base_img, dtype=np.uint8)
    mask_arr = (np.array(mask, dtype=np.float32) / 255.0)[..., None]

    # Pre-render small status pills to composite cleanly onto the card
    f_tag = load_font(FONT_SANS, 24, index=1)

    def frame_gen():
        for i in range(TOTAL_FRAMES):
            t = i / FPS
            # Reveal progress: 1.4s -> 9.4s
            if t < 1.4:
                p = 0.0
            elif t < 9.4:
                p = ease_in_out((t - 1.4) / 8.0)
            else:
                p = 1.0

            # Soft-feathered alpha mask along sweep_field
            feather = 0.055
            alpha = np.clip((p * (1.0 + feather * 2) - feather - sweep_field) / feather, 0.0, 1.0)[..., None]
            # Subtle teal highlight band right at the active tracing edge
            edge_band = np.exp(-np.square((sweep_field - (p * (1.0 + feather * 2) - feather)) / 0.018))
            if p <= 0.005 or p >= 0.995:
                edge_band *= 0.0

            blended = before_rgb.astype(np.float32) * (1.0 - alpha) + after_rgb.astype(np.float32) * alpha
            # Tint active tracing ribbon very subtly with ocean teal glow
            teal_glow = np.array([28.0, 128.0, 148.0], dtype=np.float32)
            blended = blended * (1.0 - edge_band[..., None] * 0.16) + teal_glow * (edge_band[..., None] * 0.16)
            card_cur = np.clip(blended, 0, 255).astype(np.uint8)

            # Subtle gentle zoom inside card (1.0 -> 1.035)
            zoom = 1.0 + 0.035 * ease_in_out(t / DURATION)
            if zoom > 1.0005:
                zw = int(card_w / zoom)
                zh = int(card_h / zoom)
                x0 = (card_w - zw) // 2
                y0 = (card_h - zh) // 2
                card_cur = cv2.resize(card_cur[y0:y0 + zh, x0:x0 + zw], (card_w, card_h), interpolation=cv2.INTER_LINEAR)

            frame = base_arr.copy()
            roi = frame[card_y:card_y + card_h, card_x:card_x + card_w].astype(np.float32)
            comp = roi * (1.0 - mask_arr) + card_cur.astype(np.float32) * mask_arr
            frame[card_y:card_y + card_h, card_x:card_x + card_w] = comp.astype(np.uint8)

            # Overlay subtle step badge at top-right of paper card
            pil_f = Image.fromarray(frame, mode="RGB")
            d = ImageDraw.Draw(pil_f)
            if t < 1.4:
                lbl = "STEP 1: SOFT GRAY GUIDE"
                col = (108, 122, 128)
            elif t < 9.4:
                lbl = "TRACING WITH FINELINER"
                col = (27, 84, 102)
            else:
                lbl = "FINISHED INK ARTWORK"
                col = (24, 62, 54)
            draw_pill(d, lbl, card_x + card_w - 225, card_y + 48, f_tag, bg_fill=col, text_fill=(255, 255, 255), pad_x=22, pad_y=9)

            # Progress bar along bottom of paper card
            bar_x0, bar_x1 = card_x + 44, card_x + card_w - 44
            bar_y = card_y + card_h - 24
            d.rounded_rectangle([bar_x0, bar_y, bar_x1, bar_y + 8], radius=4, fill=(228, 234, 236))
            if p > 0.01:
                fill_x = int(bar_x0 + (bar_x1 - bar_x0) * p)
                d.rounded_rectangle([bar_x0, bar_y, max(bar_x0 + 8, fill_x), bar_y + 8], radius=4, fill=(27, 84, 102))

            yield np.array(pil_f, dtype=np.uint8)

    out_mp4 = OUT_DIR / "b0h9dn6xhk-ocean-ink-tracing-demo.mp4"
    previews = encode_frames_to_mp4(frame_gen(), out_mp4)
    save_contact_sheet(previews, preview_dir / "video1_ocean_ink_tracing_preview.png")
    print(f"Generated {out_mp4} ({out_mp4.stat().st_size / 1024:.1f} KB)")


def generate_alcohol_marker_video(preview_dir: Path):
    """Video 2: B0HB4XTQW1 Alcohol Marker Bold Botanicals — Petal-by-petal marker coloring bloom."""
    card_w, card_h = 900, 1060
    card_x, card_y = (W - card_w) // 2, 375

    line_card = prepare_art_card("public/images/kdp-samples/b0hb4xtqw1-botanical-bouquet.webp", card_w, card_h, inner_pad=36)
    gray = cv2.cvtColor(line_card, cv2.COLOR_RGB2GRAY)

    # Extract clean binary line mask for connected-component petal/leaf segmentation
    # Dark ink outlines are pixels < 175
    _, white_mask = cv2.threshold(gray, 185, 255, cv2.THRESH_BINARY)
    # Close tiny 1px gaps slightly before finding fillable cells
    white_clean = cv2.erode(white_mask, np.ones((2, 2), np.uint8), iterations=1)
    num_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(white_clean, connectivity=4)

    # Identify background component(s) touching the outer paper border
    border_labels = set(np.unique(labels[0, :])) | set(np.unique(labels[-1, :])) | set(np.unique(labels[:, 0])) | set(np.unique(labels[:, -1]))

    # Botanical alcohol marker palette (RGB): 5 cohesive shades
    palette = [
        ("Dusty Rose", (218, 122, 118)),
        ("Warm Peach", (236, 174, 142)),
        ("Honey Gold", (232, 192, 108)),
        ("Sage Leaf",  (132, 166, 126)),
        ("Deep Olive", (96, 134, 98)),
    ]

    # Collect interior fillable regions (petals, centers, leaves)
    regions = []
    cx_mid, cy_mid = card_w * 0.5, card_h * 0.48
    for lbl in range(1, num_labels):
        if lbl in border_labels:
            continue
        area = int(stats[lbl, cv2.CC_STAT_AREA])
        if area < 90 or area > (card_w * card_h * 0.25):
            continue
        cx, cy = float(centroids[lbl][0]), float(centroids[lbl][1])
        dist = math.hypot((cx - cx_mid) / card_w, (cy - cy_mid) / card_h)
        # Heuristic: upper/inner regions = blossoms (rose/peach/gold), outer/lower = foliage (sage/olive)
        if dist < 0.27 and cy < card_h * 0.64:
            if area < 340:
                color_idx = 2  # honey gold flower centers / small buds
            elif (lbl % 2) == 0:
                color_idx = 1  # warm peach petals
            else:
                color_idx = 0  # dusty rose main blooms
        else:
            if cy < card_h * 0.42 and (lbl % 4) == 0:
                color_idx = 1  # top outer buds
            elif (lbl % 2) == 0:
                color_idx = 3  # sage leaf
            else:
                color_idx = 4  # deep olive leaf
        # Order bloom from top-center outward cleanly
        order_key = dist * 0.7 + (cy / card_h) * 0.3
        regions.append((order_key, lbl, color_idx))

    regions.sort(key=lambda x: x[0])

    # Precompute full colored layer with soft alcohol-marker gradient shading & crisp original ink on top
    colored_layer = np.full((card_h, card_w, 3), 255, dtype=np.float32)
    yy, xx = np.mgrid[0:card_h, 0:card_w].astype(np.float32)
    # Soft directional light from top-left for marker-blending depth
    shade = 0.88 + 0.16 * (1.0 - (0.55 * (yy / card_h) + 0.45 * (xx / card_w)))

    # Map every pixel of each region to a normalized activation time in [0.0, 0.88]
    activation_map = np.full((card_h, card_w), 2.0, dtype=np.float32)
    n_reg = max(1, len(regions))
    for rank, (_, lbl, color_idx) in enumerate(regions):
        reg_mask = (labels == lbl)
        # Slightly expand fill by 1px under the black lines so there are zero white halos
        reg_u8 = cv2.dilate(reg_mask.astype(np.uint8), np.ones((3, 3), np.uint8), iterations=1).astype(bool)
        rgb = np.array(palette[color_idx][1], dtype=np.float32)
        for ch in range(3):
            colored_layer[:, :, ch] = np.where(reg_u8, np.clip(rgb[ch] * shade, 0, 255), colored_layer[:, :, ch])
        t_start = (rank / n_reg) * 0.84
        activation_map = np.where(reg_u8, np.minimum(activation_map, t_start), activation_map)

    # Multiply original razor-sharp black linework over colored fill
    ink_factor = (gray.astype(np.float32) / 255.0)[..., None]
    # Make white paper slightly warm cream and crisp black lines rich ink
    ink_factor = np.clip((ink_factor - 0.12) / 0.84, 0.0, 1.0)
    before_rgb = np.clip(line_card.astype(np.float32), 0, 255)
    after_rgb = np.clip(colored_layer * ink_factor + 18.0 * (1.0 - ink_factor), 0, 255)

    # Static background & typography
    bg = make_paper_bg((250, 245, 238), (242, 228, 220))
    sh, mask, sh_pad = create_card_shadow(card_w, card_h)
    bg_rgba = bg.convert("RGBA")
    bg_rgba.alpha_composite(sh, (card_x - sh_pad, card_y - sh_pad))
    base_img = bg_rgba.convert("RGB")

    draw = ImageDraw.Draw(base_img)
    f_badge = load_font(FONT_SANS, 28, index=1)
    f_h1 = load_font(FONT_SERIF_BOLD, 58)
    f_sub = load_font(FONT_SANS, 30, index=0)
    f_cta = load_font(FONT_SANS, 34, index=1)
    f_url = load_font(FONT_SANS, 28, index=0)
    f_sw = load_font(FONT_SANS, 22, index=0)

    draw_pill(draw, "FREE PRINTABLE PRACTICE PAGE", W // 2, 118, f_badge, bg_fill=(178, 86, 82), text_fill=(255, 255, 255), pad_x=30, pad_y=12)
    draw_centered_text(draw, "Alcohol Marker Blending", 168, f_h1, (64, 42, 36))
    draw_centered_text(draw, "Bold botanical outlines built for smooth 3-tone shading", 250, f_sub, (112, 86, 78))

    # Draw 5-dot Alcohol Marker Swatch Bar below paper card
    sw_y = 1495
    spacing = 178
    start_x = W // 2 - spacing * 2
    for idx_c, (name, rgb) in enumerate(palette):
        sx = start_x + idx_c * spacing
        r = 26
        draw.ellipse([sx - r, sw_y - r, sx + r, sw_y + r], fill=rgb, outline=(255, 255, 255), width=4)
        bb = draw.textbbox((0, 0), name, font=f_sw)
        draw.text((sx - (bb[2] - bb[0]) // 2, sw_y + 34), name, font=f_sw, fill=(92, 72, 66))

    draw_pill(draw, "Download 2 Free Botanical Samples", W // 2, 1620, f_cta, bg_fill=(178, 86, 82), text_fill=(255, 255, 255), pad_x=48, pad_y=20)
    draw_centered_text(draw, "tinyanimalworlds.com", 1698, f_url, (112, 86, 78))

    base_arr = np.array(base_img, dtype=np.uint8)
    mask_arr = (np.array(mask, dtype=np.float32) / 255.0)[..., None]
    f_tag = load_font(FONT_SANS, 24, index=1)

    def frame_gen():
        for i in range(TOTAL_FRAMES):
            t = i / FPS
            if t < 1.3:
                p = 0.0
            elif t < 9.3:
                p = ease_in_out((t - 1.3) / 8.0)
            else:
                p = 1.0

            # Smooth region-by-region coloring bloom (0.14 fade window per petal/leaf)
            alpha = np.clip((p - activation_map) / 0.14, 0.0, 1.0)[..., None]
            blended = before_rgb * (1.0 - alpha) + after_rgb * alpha
            card_cur = np.clip(blended, 0, 255).astype(np.uint8)

            zoom = 1.0 + 0.035 * ease_in_out(t / DURATION)
            if zoom > 1.0005:
                zw = int(card_w / zoom)
                zh = int(card_h / zoom)
                x0 = (card_w - zw) // 2
                y0 = (card_h - zh) // 2
                card_cur = cv2.resize(card_cur[y0:y0 + zh, x0:x0 + zw], (card_w, card_h), interpolation=cv2.INTER_LINEAR)

            frame = base_arr.copy()
            roi = frame[card_y:card_y + card_h, card_x:card_x + card_w].astype(np.float32)
            comp = roi * (1.0 - mask_arr) + card_cur.astype(np.float32) * mask_arr
            frame[card_y:card_y + card_h, card_x:card_x + card_w] = comp.astype(np.uint8)

            pil_f = Image.fromarray(frame, mode="RGB")
            d = ImageDraw.Draw(pil_f)
            if t < 1.3:
                lbl = "BOLD BOTANICAL LINE ART"
                col = (118, 92, 84)
            elif t < 9.3:
                lbl = "BLENDING 5-COLOR PALETTE"
                col = (178, 86, 82)
            else:
                lbl = "FREE PRINTABLE AT SITE"
                col = (82, 118, 86)
            draw_pill(d, lbl, card_x + card_w - 230, card_y + 48, f_tag, bg_fill=col, text_fill=(255, 255, 255), pad_x=22, pad_y=9)

            bar_x0, bar_x1 = card_x + 44, card_x + card_w - 44
            bar_y = card_y + card_h - 24
            d.rounded_rectangle([bar_x0, bar_y, bar_x1, bar_y + 8], radius=4, fill=(238, 228, 222))
            if p > 0.01:
                fill_x = int(bar_x0 + (bar_x1 - bar_x0) * p)
                d.rounded_rectangle([bar_x0, bar_y, max(bar_x0 + 8, fill_x), bar_y + 8], radius=4, fill=(178, 86, 82))

            yield np.array(pil_f, dtype=np.uint8)

    out_mp4 = OUT_DIR / "b0hb4xtqw1-alcohol-marker-botanical-demo.mp4"
    previews = encode_frames_to_mp4(frame_gen(), out_mp4)
    save_contact_sheet(previews, preview_dir / "video2_alcohol_marker_preview.png")
    print(f"Generated {out_mp4} ({out_mp4.stat().st_size / 1024:.1f} KB) | segmented regions: {len(regions)}")


if __name__ == "__main__":
    pdir = Path("/Users/yuanfeng/.gemini/antigravity/brain/f8326d75-6277-41d6-91d5-02adb550b925/scratch")
    generate_ink_tracing_video(pdir)
    generate_alcohol_marker_video(pdir)
