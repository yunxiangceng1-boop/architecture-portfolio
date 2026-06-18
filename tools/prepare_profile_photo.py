from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "个人资料" / "1.jpg"
OUTPUT = ROOT / "public" / "images" / "profile" / "yunxiang-ceng.jpg"


def main():
    with Image.open(SOURCE) as opened:
        image = ImageOps.exif_transpose(opened).convert("RGB")
        crop = image.crop(
            (
                round(image.width * 0.278),
                round(image.height * 0.255),
                round(image.width * 0.474),
                round(image.height * 0.625),
            )
        )
        crop.thumbnail((1200, 1600), Image.Resampling.LANCZOS)
        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        crop.save(OUTPUT, quality=92, optimize=True, progressive=True)


if __name__ == "__main__":
    main()
