from pathlib import Path
import json
import re
import shutil

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "images" / "projects"
MANIFEST = ROOT / "src" / "data" / "generated-projects.json"
Image.MAX_IMAGE_PIXELS = None


PROJECTS = [
    {
        "slug": "vertical-canyon",
        "source": "1垂直峡谷——高层综合体设计",
        "title": "Vertical Canyon",
        "titleCn": "垂直峡谷——高层综合体设计",
        "type": "Architecture",
        "location": "China",
        "tags": ["Architecture", "Visualization", "Research"],
        "renders": {"111", "2", "3", "4", "nk2", "室内1", "室内2", "室内3", "室内4"},
        "trimHomeWhitespace": True,
    },
    {
        "slug": "folding-up",
        "source": "folding up 城中村背景下的康乐纺织村改造设计",
        "title": "Folding Up",
        "titleCn": "城中村背景下的康乐纺织村改造设计",
        "type": "Urban Renewal",
        "location": "Guangzhou, China",
        "tags": ["Architecture", "Urban Design", "Research"],
        "renders": {"111", "1"},
        "exclude": {"1"},
        "containCover": True,
    },
    {
        "slug": "hidden-with-the-tide",
        "source": "Hidden with the Tide 随潮隐筑”白洋淀鸻鹬驿站地景建筑协同设计",
        "title": "Hidden with the Tide",
        "titleCn": "随潮隐筑——白洋淀鸻鹬驿站地景建筑协同设计",
        "type": "Architecture / Landscape",
        "location": "Baiyangdian, China",
        "tags": ["Architecture", "Research", "Cultural Tourism"],
        "renders": {"111", "22", "dsxx", "www"},
    },
    {
        "slug": "air-ground-cultural-complex",
        "source": "TOD导向下的地空复合文化科技综合体",
        "title": "Air–Ground Cultural Complex",
        "titleCn": "TOD 导向下的地空复合文化科技综合体",
        "type": "Architecture / Urban Design",
        "location": "China",
        "tags": ["Architecture", "Urban Design", "Mobility"],
        "renders": {"111", "21312", "ddwc", "ss", "sssss", "到底是谁", "都2我"},
    },
    {
        "slug": "stone-gaps",
        "source": "Tracking Traces Through Stone Gaps 南京石头城博物馆入口设计",
        "title": "Tracking Traces Through Stone Gaps",
        "titleCn": "南京石头城博物馆入口设计",
        "type": "Architecture / Cultural",
        "location": "Nanjing, China",
        "tags": ["Architecture", "Research", "Cultural Tourism"],
        "renders": {"111", "a"},
    },
    {
        "slug": "waterfront-habitat",
        "source": "Waterfront Habitat",
        "title": "Waterfront Habitat",
        "titleCn": "滨水栖居单元研究",
        "type": "Architecture / Cultural Tourism",
        "location": "China",
        "tags": ["Architecture", "Visualization", "Cultural Tourism"],
        "renders": {"111", "1", "2"},
    },
    {
        "slug": "old-house-renewal",
        "source": "乡垣未改 故梁新筑——老屋改造",
        "title": "Old Beams, New Dwelling",
        "titleCn": "乡垣未改，故梁新筑——老屋改造",
        "type": "Architecture / Renewal",
        "location": "China",
        "tags": ["Architecture", "Research", "Urban Renewal"],
        "renders": {"111", "ddddd", "dsadwss", "dssws", "dwsadw"},
    },
    {
        "slug": "zhujiang-evtol-hub",
        "source": "多式联运视角下珠江新城eVTOL-TOD综合交通枢纽规划设计",
        "title": "Zhujiang New Town eVTOL Hub",
        "titleCn": "多式联运视角下珠江新城 eVTOL-TOD 综合交通枢纽",
        "type": "Urban Design / Mobility",
        "location": "Guangzhou, China",
        "tags": ["Urban Design", "Mobility", "Architecture"],
        "renders": {"111", "1", "11(1)", "3", "4", "内1", "内2", "内3"},
        "trimCoverWhitespace": True,
    },
    {
        "slug": "qingheli-community",
        "source": "居艺共生·青禾里居住区规划",
        "title": "Qingheli Community",
        "titleCn": "居艺共生·青禾里居住区规划",
        "type": "Urban Design / Housing",
        "location": "China",
        "tags": ["Urban Design", "Architecture", "Visualization"],
        "renders": {"111", "222", "aaa", "dsadw", "dwww"},
    },
    {
        "slug": "theatre-workshop",
        "source": "戏剧工坊设计",
        "title": "Theatre Workshop",
        "titleCn": "戏剧工坊设计",
        "type": "Architecture / Cultural",
        "location": "China",
        "tags": ["Architecture", "Cultural Tourism", "Visualization"],
        "renders": {"111", "sdawdsassdw"},
    },
    {
        "slug": "fubao-peninsula-hotel",
        "source": "昆明福保半岛度假酒店设计",
        "title": "Fubao Peninsula Resort Hotel",
        "titleCn": "昆明福保半岛度假酒店设计",
        "type": "Architecture / Hospitality",
        "location": "Kunming, China",
        "tags": ["Architecture", "Cultural Tourism", "Visualization"],
        "renders": {"111", "a", "ddd", "ddw", "dsa", "dsw", "dw"},
    },
    {
        "slug": "green-shadow-memorial",
        "source": "绿影铜韵长忆园功勋教师纪念园及小型校园综合体设计",
        "title": "Green Shadow Memorial Garden",
        "titleCn": "绿影铜韵长忆园——功勋教师纪念园及校园综合体",
        "type": "Landscape / Architecture",
        "location": "China",
        "tags": ["Architecture", "Urban Design", "Research"],
        "renders": {"111"},
    },
    {
        "slug": "reading-the-fields",
        "source": "读田识景Reading the Fields-基于乡村振兴背景下的叙事性图书馆设计",
        "title": "Reading the Fields",
        "titleCn": "读田识景——乡村振兴背景下的叙事性图书馆",
        "type": "Architecture / Cultural",
        "location": "China",
        "tags": ["Architecture", "Research", "Cultural Tourism"],
        "renders": {"111", "dd", "dddd", "dddss", "海报2"},
    },
    {
        "slug": "elderly-dining-garden",
        "source": "适老食坊·绿廊耘心耕趣助餐坊设计",
        "title": "Elderly Dining Garden",
        "titleCn": "适老食坊·绿廊耘心——耕趣助餐坊",
        "type": "Architecture / Community",
        "location": "China",
        "tags": ["Architecture", "Research", "Urban Renewal"],
        "renders": {"111", "ddddd", "dddssss", "ddss", "dwwww", "ssss"},
    },
]

EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}

PROJECT_ORDER = [
    "vertical-canyon",
    "zhujiang-evtol-hub",
    "reading-the-fields",
    "qingheli-community",
    "stone-gaps",
    "fubao-peninsula-hotel",
    "hidden-with-the-tide",
    "folding-up",
    "air-ground-cultural-complex",
    "old-house-renewal",
    "theatre-workshop",
    "green-shadow-memorial",
    "elderly-dining-garden",
]


def natural_key(path: Path):
    parts = re.split(r"(\d+)", path.stem.casefold())
    return [int(part) if part.isdigit() else part for part in parts]


def add_analysis_margin(image: Image.Image) -> Image.Image:
    margin_x = max(80, round(image.width * 0.08))
    margin_y = max(80, round(image.height * 0.08))
    canvas = Image.new(
        "RGB",
        (image.width + margin_x * 2, image.height + margin_y * 2),
        "#ffffff",
    )
    canvas.paste(image, (margin_x, margin_y))
    return canvas


def export(source: Path, output: Path, analysis: bool):
    with Image.open(source) as opened:
        opened.draft("RGB", (3200, 3200))
        image = ImageOps.exif_transpose(opened).convert("RGB")
        image.thumbnail((3200, 3200), Image.Resampling.LANCZOS)
        if analysis:
            image = add_analysis_margin(image)
        output.parent.mkdir(parents=True, exist_ok=True)
        image.save(output, quality=90, optimize=True, progressive=True)


def needs_light_number(source: Path) -> bool:
    with Image.open(source) as opened:
        opened.draft("L", (600, 600))
        image = ImageOps.exif_transpose(opened).convert("L")
        region = image.crop((0, 0, max(1, image.width // 3), max(1, image.height // 3)))
        region.thumbnail((160, 160))
        mean_luminance = sum(region.getdata()) / max(1, region.width * region.height)
        return mean_luminance < 112


def export_trimmed_cover(source: Path, output: Path):
    with Image.open(source) as opened:
        opened.draft("RGB", (3200, 3200))
        image = ImageOps.exif_transpose(opened).convert("RGB")
        grayscale = image.convert("L")
        mask = grayscale.point(lambda value: 255 if value < 242 else 0)
        bbox = mask.getbbox()
        if bbox:
            left, top, right, bottom = bbox
            pad_x = round(image.width * 0.005)
            pad_y = round(image.height * 0.005)
            image = image.crop(
                (
                    max(0, left - pad_x),
                    max(0, top - pad_y),
                    min(image.width, right + pad_x),
                    min(image.height, bottom + pad_y),
                )
            )
        image.thumbnail((3200, 3200), Image.Resampling.LANCZOS)
        output.parent.mkdir(parents=True, exist_ok=True)
        image.save(output, quality=90, optimize=True, progressive=True)


def main():
    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    OUTPUT.mkdir(parents=True)
    manifest = []

    project_lookup = {project["slug"]: project for project in PROJECTS}
    ordered_projects = [project_lookup[slug] for slug in PROJECT_ORDER]

    for index, project in enumerate(ordered_projects, start=1):
        source_dir = ROOT / project["source"]
        source_files = [
            item
            for item in source_dir.iterdir()
            if item.is_file()
            and item.suffix.lower() in EXTENSIONS
            and item.stem not in project.get("exclude", set())
        ]
        cover_stem = "111" if any(item.stem == "111" for item in source_files) else project.get("coverFallback")
        ordered = sorted(
            source_files,
            key=lambda item: (0 if item.stem == cover_stem else 1, natural_key(item)),
        )
        images = []
        for image_index, source in enumerate(ordered, start=1):
            is_render = source.stem in project["renders"]
            filename = f"{image_index:02d}-{'render' if is_render else 'analysis'}.jpg"
            destination = OUTPUT / project["slug"] / filename
            export(source, destination, not is_render)
            images.append(
                {
                    "src": f"/images/projects/{project['slug']}/{filename}",
                    "originalName": source.name,
                    "title": "Hero Image" if image_index == 1 else ("Rendering" if is_render else "Project Drawing"),
                    "category": "hero" if image_index == 1 else ("rendering" if is_render else "analysis"),
                    "isHero": image_index == 1,
                    "hasMargin": not is_render,
                }
            )

        cover_src = images[0]["src"]
        if project.get("trimCoverWhitespace", False):
            cover_output = OUTPUT / project["slug"] / "cover-trimmed.jpg"
            export_trimmed_cover(ordered[0], cover_output)
            cover_src = f"/images/projects/{project['slug']}/cover-trimmed.jpg"

        home_cover_src = cover_src
        if project.get("trimHomeWhitespace", False):
            home_cover_output = OUTPUT / project["slug"] / "home-cover-trimmed.jpg"
            export_trimmed_cover(ordered[0], home_cover_output)
            home_cover_src = f"/images/projects/{project['slug']}/home-cover-trimmed.jpg"

        manifest.append(
            {
                "id": project["slug"],
                "number": f"{index:02d}",
                "title": project["title"],
                "titleCn": project["titleCn"],
                "year": "2024–2026",
                "location": project["location"],
                "type": project["type"],
                "tags": project["tags"],
                "cover": cover_src,
                "homeCover": home_cover_src,
                "containCover": project.get("containCover", False),
                "lightCoverNumber": needs_light_number(ordered[0]),
                "images": images,
            }
        )
        print(f"{project['slug']}: {len(images)} images; cover={ordered[0].name}")

    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
