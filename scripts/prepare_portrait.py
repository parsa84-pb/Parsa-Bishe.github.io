from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

SRC = Path(r"D:\Isfahan 9 shahrivar 1404\20250831_190303.jpg")
OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "images"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def main() -> None:
    img = ImageOps.exif_transpose(Image.open(SRC)).convert("RGB")
    w, h = img.size

    # 4:5 vertical portrait crop: chest/waist-up while balancing Naqsh-e Jahan dome and arches
    top = int(0.24 * h)
    bottom = int(0.875 * h)
    crop_h = bottom - top
    crop_w = int(round(crop_h * 0.8))

    center_x = int(0.50 * w)
    left = max(0, min(w - crop_w, center_x - crop_w // 2))
    right = left + crop_w

    cropped = img.crop((left, top, right, bottom))

    # Subtle white-balance neutralization for warm night tungsten cast (stronger in lower 60%)
    cw, ch = cropped.size
    r, g, b = cropped.split()
    r_lut = [min(255, int(i * 0.945)) for i in range(256)]
    g_lut = [min(255, int(i * 0.985)) for i in range(256)]
    b_lut = [min(255, int(i * 1.065)) for i in range(256)]
    cooled = Image.merge("RGB", (r.point(r_lut), g.point(g_lut), b.point(b_lut)))

    # Smooth vertical gradient mask: preserve cool twilight sky at top, neutralize warm cast below
    mask = Image.new("L", (cw, ch))
    grad = []
    for y in range(ch):
        t = y / max(1, ch - 1)
        if t < 0.28:
            val = 40
        elif t < 0.55:
            val = int(40 + (t - 0.28) / 0.27 * 200)
        else:
            val = 240
        grad.extend([val] * cw)
    mask.putdata(grad)
    balanced = Image.composite(cooled, cropped, mask)

    # Mild contrast & crispness
    balanced = ImageEnhance.Contrast(balanced).enhance(1.04)
    balanced = ImageEnhance.Color(balanced).enhance(0.95)
    resized = balanced.resize((960, 1200), Image.Resampling.LANCZOS)
    sharpened = resized.filter(ImageFilter.UnsharpMask(radius=1.1, percent=45, threshold=4))

    webp_path = OUT_DIR / "portrait.webp"
    jpg_path = OUT_DIR / "portrait.jpg"
    sharpened.save(webp_path, "WEBP", quality=88, method=6)
    sharpened.save(jpg_path, "JPEG", quality=90, optimize=True)
    print(f"Saved {webp_path} ({webp_path.stat().st_size // 1024} KB) and {jpg_path} ({jpg_path.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
