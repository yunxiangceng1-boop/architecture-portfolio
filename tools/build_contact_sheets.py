from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / ".image-review"
EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
THUMB_SIZE = (420, 280)


def load_font(size: int):
    candidates = [
        Path("C:/Windows/Fonts/msyh.ttc"),
        Path("C:/Windows/Fonts/arial.ttf"),
    ]
    for candidate in candidates:
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size)
    return ImageFont.load_default()


def main():
    Image.MAX_IMAGE_PIXELS = None
    OUTPUT.mkdir(exist_ok=True)
    font = load_font(20)
    small_font = load_font(15)

    project_dirs = [
        path
        for path in ROOT.iterdir()
        if path.is_dir() and not path.name.startswith(".") and path.name not in {"tools", "src", "public"}
    ]

    for project_dir in sorted(project_dirs, key=lambda item: item.name.casefold()):
        images = [
            path
            for path in project_dir.iterdir()
            if path.is_file() and path.suffix.lower() in EXTENSIONS
        ]
        if not images:
            continue

        columns = 3
        cell_w, cell_h = 460, 350
        rows = (len(images) + columns - 1) // columns
        sheet = Image.new("RGB", (columns * cell_w, rows * cell_h + 64), "white")
        draw = ImageDraw.Draw(sheet)
        draw.text((18, 14), project_dir.name, fill="black", font=font)

        for index, image_path in enumerate(sorted(images, key=lambda item: item.name.casefold())):
            x = (index % columns) * cell_w
            y = (index // columns) * cell_h + 64
            try:
                with Image.open(image_path) as source:
                    source.thumbnail(THUMB_SIZE)
                    thumb = ImageOps.contain(source.convert("RGB"), THUMB_SIZE, Image.Resampling.LANCZOS)
                    px = x + (cell_w - thumb.width) // 2
                    py = y + 8 + (THUMB_SIZE[1] - thumb.height) // 2
                    sheet.paste(thumb, (px, py))
                    label = f"{image_path.name}  ·  {source.width}×{source.height}"
            except Exception as error:
                label = f"{image_path.name}  ·  ERROR: {error}"

            draw.rectangle((x, y, x + cell_w - 1, y + cell_h - 1), outline="#D7D7D2", width=1)
            draw.text((x + 12, y + 300), label, fill="#222222", font=small_font)

        output_name = f"{project_dir.name}.jpg".replace("/", "-").replace("\\", "-")
        sheet.save(OUTPUT / output_name, quality=90)

    selected_output = OUTPUT / "selected"
    selected_output.mkdir(exist_ok=True)
    selected_root = ROOT / "public" / "images" / "projects"
    if selected_root.exists():
        for project_dir in sorted(selected_root.iterdir(), key=lambda item: item.name):
            images = sorted((project_dir / "selected").glob("*.jpg"))
            if not images:
                continue
            columns = 3
            cell_w, cell_h = 460, 350
            rows = (len(images) + columns - 1) // columns
            sheet = Image.new("RGB", (columns * cell_w, rows * cell_h + 64), "white")
            draw = ImageDraw.Draw(sheet)
            draw.text((18, 14), project_dir.name, fill="black", font=font)
            for index, image_path in enumerate(images):
                x = (index % columns) * cell_w
                y = (index // columns) * cell_h + 64
                with Image.open(image_path) as source:
                    source.thumbnail(THUMB_SIZE)
                    thumb = ImageOps.contain(source.convert("RGB"), THUMB_SIZE, Image.Resampling.LANCZOS)
                    px = x + (cell_w - thumb.width) // 2
                    py = y + 8 + (THUMB_SIZE[1] - thumb.height) // 2
                    sheet.paste(thumb, (px, py))
                    label = f"{image_path.name}  ·  {source.width}×{source.height}"
                draw.rectangle((x, y, x + cell_w - 1, y + cell_h - 1), outline="#D7D7D2", width=1)
                draw.text((x + 12, y + 300), label, fill="#222222", font=small_font)
            sheet.save(selected_output / f"{project_dir.name}.jpg", quality=90)


if __name__ == "__main__":
    main()
