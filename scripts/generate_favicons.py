"""
Generates the MAHMUD brand favicon set from scratch, at high resolution,
then downsamples for crisp small sizes.

Design: dark charcoal rounded-square background, cyan angle brackets,
white "M" centered between them — recognizable down to 16x16.

Run: python3 scripts/generate_favicons.py
Outputs into public/: favicon.svg, favicon.ico, favicon-32x32.png,
favicon-16x16.png, apple-touch-icon.png
"""
import os
from PIL import Image, ImageDraw, ImageFont

BG = (11, 15, 20, 255)        # #0B0F14
CYAN = (0, 217, 255, 255)     # #00D9FF
WHITE = (245, 247, 250, 255)  # #F5F7FA

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public")
FONT_PATH = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

SIZE = 512  # master render size


def rounded_square(size, radius_ratio=0.22):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    radius = int(size * radius_ratio)
    draw.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=BG)
    return img, draw


def draw_mark(size):
    img, draw = rounded_square(size)

    # Letter M: bold, centered
    m_font_size = int(size * 0.46)
    m_font = ImageFont.truetype(FONT_PATH, m_font_size)
    m_text = "M"
    bbox = draw.textbbox((0, 0), m_text, font=m_font)
    m_w, m_h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    m_x = size / 2 - m_w / 2 - bbox[0]
    m_y = size / 2 - m_h / 2 - bbox[1]
    draw.text((m_x, m_y), m_text, font=m_font, fill=WHITE)

    # Angle brackets: drawn as simple chevron strokes so they stay sharp
    stroke = max(2, int(size * 0.045))
    bracket_h = size * 0.30
    cy = size / 2
    left_x = size * 0.14
    right_x = size * 0.86

    # left bracket "<"
    draw.line(
        [(left_x + bracket_h * 0.5, cy - bracket_h / 2), (left_x, cy), (left_x + bracket_h * 0.5, cy + bracket_h / 2)],
        fill=CYAN, width=stroke, joint="curve",
    )
    # right bracket ">"
    draw.line(
        [(right_x - bracket_h * 0.5, cy - bracket_h / 2), (right_x, cy), (right_x - bracket_h * 0.5, cy + bracket_h / 2)],
        fill=CYAN, width=stroke, joint="curve",
    )

    return img


def draw_simple_mark(size):
    """A reduced-detail variant for very small sizes (16px): brackets + M only, heavier strokes."""
    img, draw = rounded_square(size, radius_ratio=0.2)

    m_font_size = int(size * 0.46)
    m_font = ImageFont.truetype(FONT_PATH, m_font_size)
    m_text = "M"
    bbox = draw.textbbox((0, 0), m_text, font=m_font)
    m_w, m_h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    m_x = size / 2 - m_w / 2 - bbox[0]
    m_y = size / 2 - m_h / 2 - bbox[1] - size * 0.01
    draw.text((m_x, m_y), m_text, font=m_font, fill=WHITE)

    stroke = max(1, round(size * 0.075))
    bracket_h = size * 0.4
    cy = size / 2
    left_x = size * 0.10
    right_x = size * 0.90
    draw.line(
        [(left_x + bracket_h * 0.4, cy - bracket_h / 2), (left_x, cy), (left_x + bracket_h * 0.4, cy + bracket_h / 2)],
        fill=CYAN, width=stroke, joint="curve",
    )
    draw.line(
        [(right_x - bracket_h * 0.4, cy - bracket_h / 2), (right_x, cy), (right_x - bracket_h * 0.4, cy + bracket_h / 2)],
        fill=CYAN, width=stroke, joint="curve",
    )
    return img


def main():
    os.makedirs(OUT_DIR, exist_ok=True)

    master = draw_mark(SIZE)

    # apple-touch-icon (180x180), standard png (32x32) downsampled from master for smooth detail
    master.resize((180, 180), Image.LANCZOS).save(os.path.join(OUT_DIR, "apple-touch-icon.png"))
    master.resize((32, 32), Image.LANCZOS).save(os.path.join(OUT_DIR, "favicon-32x32.png"))

    # 16x16 uses the simplified mark, rendered directly at a larger size then downsampled
    small_master = draw_simple_mark(256)
    small_master.resize((16, 16), Image.LANCZOS).save(os.path.join(OUT_DIR, "favicon-16x16.png"))

    # favicon.ico with multiple embedded sizes
    icon_sizes = [16, 32, 48, 64]
    ico_frames = []
    for s in icon_sizes:
        src = small_master if s <= 32 else master
        ico_frames.append(src.resize((s, s), Image.LANCZOS))
    ico_frames[0].save(
        os.path.join(OUT_DIR, "favicon.ico"),
        format="ICO",
        sizes=[(s, s) for s in icon_sizes],
        append_images=ico_frames[1:],
    )

    print("Favicon assets written to", os.path.abspath(OUT_DIR))


if __name__ == "__main__":
    main()
