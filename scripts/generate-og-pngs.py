"""Generate 1200x630 Open Graph PNGs for Dinh dưỡng Việt."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

WIDTH = 1200
HEIGHT = 630

FONT_BOLD = r"C:\Windows\Fonts\segoeuib.ttf"
FONT_REG = r"C:\Windows\Fonts\segoeui.ttf"

CARDS = [
    {
        "out": "public/og-default.png",
        "badge": "TRA CỨU DINH DƯỠNG LÂM SÀNG",
        "title": "Dinh dưỡng Việt",
        "subtitle": "Tra cứu thực phẩm, món ăn Việt và hướng dẫn ăn uống theo bệnh lý.",
        "accent": (52, 211, 153),
        "bg_top": (4, 47, 36),
        "bg_bottom": (6, 95, 70),
    },
    {
        "out": "public/og/og-noi-tiet.png",
        "badge": "CHUYÊN KHOA NỘI TIẾT",
        "title": "Đái tháo đường & Rối loạn chuyển hóa",
        "subtitle": "Kiểm soát đường huyết, chỉ số GI/GL và khẩu phần cơm Việt khoa học.",
        "accent": (56, 189, 248),
        "bg_top": (6, 44, 58),
        "bg_bottom": (6, 78, 59),
    },
    {
        "out": "public/og/og-tim-mach.png",
        "badge": "CHUYÊN KHOA TIM MẠCH",
        "title": "Tăng huyết áp & Mỡ máu",
        "subtitle": "Chế độ ăn DASH giảm natri, chọn chất béo lành mạnh bảo vệ tim mạch.",
        "accent": (251, 113, 133),
        "bg_top": (55, 22, 38),
        "bg_bottom": (6, 78, 59),
    },
    {
        "out": "public/og/og-than.png",
        "badge": "CHUYÊN KHOA THẬN - TIẾT NIỆU",
        "title": "Bệnh thận mạn, Gout & Sỏi thận",
        "subtitle": "Cân bằng đạm, kali, phospho, natri và axit uric theo từng giai đoạn.",
        "accent": (251, 191, 36),
        "bg_top": (45, 38, 18),
        "bg_bottom": (6, 78, 59),
    },
    {
        "out": "public/og/og-tieu-hoa.png",
        "badge": "CHUYÊN KHOA TIÊU HÓA - GAN MẬT",
        "title": "Dạ dày, Trào ngược & Gan nhiễm mỡ",
        "subtitle": "Thực đơn dịu nhẹ niêm mạc, chất xơ hòa tan và phục hồi chức năng gan.",
        "accent": (74, 222, 128),
        "bg_top": (12, 48, 32),
        "bg_bottom": (6, 95, 70),
    },
    {
        "out": "public/og/og-ung-thu.png",
        "badge": "CHUYÊN KHOA UNG BƯỚU",
        "title": "Dinh dưỡng trong điều trị ung thư",
        "subtitle": "Duy trì cân nặng, đủ đạm, an toàn thực phẩm khi hóa trị và xạ trị.",
        "accent": (192, 132, 252),
        "bg_top": (42, 26, 62),
        "bg_bottom": (6, 78, 59),
    },
    {
        "out": "public/og/og-dung-tin-ngay.png",
        "badge": "KIỂM CHỨNG KHOA HỌC · ĐỪNG TIN NGAY",
        "title": "Giải mã hiểu lầm dinh dưỡng",
        "subtitle": "Đối chiếu tin đồn truyền miệng với khuyến cáo của WHO, ADA và Bộ Y tế.",
        "accent": (251, 146, 60),
        "bg_top": (58, 30, 16),
        "bg_bottom": (6, 78, 59),
    },
    {
        "out": "public/og/og-tong-quat.png",
        "badge": "KIẾN THỨC DINH DƯỠNG TỔNG QUÁT",
        "title": "Ăn lành mạnh chuẩn bữa cơm Việt",
        "subtitle": "Hướng dẫn thực hành cho gia đình, người cao tuổi, mẹ bầu và trẻ nhỏ.",
        "accent": (52, 211, 153),
        "bg_top": (4, 47, 36),
        "bg_bottom": (15, 76, 92),
    },
]


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        bbox = draw.textbbox((0, 0), candidate, font=font)
        if bbox[2] - bbox[0] <= max_width or not current:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def lerp_color(c1: tuple[int, int, int], c2: tuple[int, int, int], t: float) -> tuple[int, int, int]:
    return (
        int(c1[0] + (c2[0] - c1[0]) * t),
        int(c1[1] + (c2[1] - c1[1]) * t),
        int(c1[2] + (c2[2] - c1[2]) * t),
    )


def render_card(spec: dict) -> Path:
    img = Image.new("RGBA", (WIDTH, HEIGHT), (4, 47, 36, 255))
    draw = ImageDraw.Draw(img)

    # Vertical gradient background
    for y in range(HEIGHT):
        color = lerp_color(spec["bg_top"], spec["bg_bottom"], y / HEIGHT)
        draw.line([(0, y), (WIDTH, y)], fill=(*color, 255))

    # Subtle decorative geometric rings & dot matrix on the right
    overlay = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    odraw = ImageDraw.Draw(overlay)
    accent = spec["accent"]
    odraw.ellipse((860, -110, 1340, 370), fill=(*accent, 28))
    odraw.ellipse((930, 220, 1290, 580), outline=(*accent, 55), width=3)
    odraw.ellipse((780, 310, 1180, 710), fill=(255, 255, 255, 14))
    for gx in range(880, 1140, 28):
        for gy in range(70, 260, 28):
            odraw.ellipse((gx, gy, gx + 4, gy + 4), fill=(255, 255, 255, 36))
    img = Image.alpha_composite(img, overlay)
    draw = ImageDraw.Draw(img)

    # Left accent bar
    draw.rectangle((64, 68, 72, 562), fill=(*accent, 255))

    font_badge = ImageFont.truetype(FONT_BOLD, 21)
    font_title = ImageFont.truetype(FONT_BOLD, 56)
    font_sub = ImageFont.truetype(FONT_REG, 29)
    font_foot_b = ImageFont.truetype(FONT_BOLD, 24)
    font_foot_r = ImageFont.truetype(FONT_REG, 22)

    # Badge pill (composite translucent fill, then draw crisp border & text)
    badge_text = spec["badge"]
    bb = draw.textbbox((0, 0), badge_text, font=font_badge)
    bw = bb[2] - bb[0]
    bh = bb[3] - bb[1]
    px, py = 104, 72
    badge_box = (px, py, px + bw + 36, py + bh + 24)
    badge_overlay = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    bdraw = ImageDraw.Draw(badge_overlay)
    bdraw.rounded_rectangle(
        badge_box,
        radius=24,
        fill=(*accent, 38),
        outline=(*accent, 190),
        width=2,
    )
    img = Image.alpha_composite(img, badge_overlay)
    draw = ImageDraw.Draw(img)
    draw.text((px + 18, py + 9), badge_text, font=font_badge, fill=(*accent, 255))

    # Title
    title_lines = wrap_text(draw, spec["title"], font_title, 960)
    ty = 164
    for line in title_lines[:2]:
        draw.text((104, ty), line, font=font_title, fill=(248, 250, 252, 255))
        ty += 72

    # Subtitle
    sub_lines = wrap_text(draw, spec["subtitle"], font_sub, 940)
    sy = ty + 22
    for line in sub_lines[:2]:
        draw.text((104, sy), line, font=font_sub, fill=(209, 250, 229, 255))
        sy += 42

    # Footer divider + brand + domain
    draw.line([(104, 496), (1120, 496)], fill=(255, 255, 255, 48), width=2)
    draw.text((104, 518), "Dinh dưỡng Việt", font=font_foot_b, fill=(255, 255, 255, 255))
    draw.text(
        (316, 520),
        "·  Bảng thành phần thực phẩm VN 2007 & USDA",
        font=font_foot_r,
        fill=(167, 243, 208, 220),
    )

    domain_text = "dinh-duong-viet.pages.dev"
    db = draw.textbbox((0, 0), domain_text, font=font_foot_r)
    draw.text(
        (1120 - (db[2] - db[0]), 520),
        domain_text,
        font=font_foot_r,
        fill=(*accent, 255),
    )

    out_path = Path(spec["out"])
    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(out_path, format="PNG", optimize=True)
    return out_path


def main() -> None:
    for spec in CARDS:
        out_path = render_card(spec)
        size_kb = out_path.stat().st_size / 1024
        print(f"{spec['out']}: {size_kb:.1f} KB")


if __name__ == "__main__":
    main()
