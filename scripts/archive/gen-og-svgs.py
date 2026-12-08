import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OG_DIR = ROOT / 'public' / 'og'
OG_DIR.mkdir(parents=True, exist_ok=True)

articles_path = ROOT / 'src' / 'data' / 'articles.ts'
content = articles_path.read_text(encoding='utf-8')

# Parse articles
articles = []
seen = set()
for m in re.finditer(r"slug:\s*['\"]([^'\"]+)['\"]", content):
    slug = m.group(1)
    if slug in seen:
        continue
    seen.add(slug)
    endpos = m.end()
    ctx = content[endpos:endpos + 500]
    t_match = re.search(r"title:\s*['\"]([^'\"]+)['\"]", ctx)
    title = t_match.group(1) if t_match else slug
    d_match = re.search(r"description:\s*['\"]([^'\"]+?)['\"]", ctx)
    desc = d_match.group(1) if d_match else ''
    e_match = re.search(r"emoji:\s*['\"]([^'\"]+)['\"]", ctx)
    emoji = e_match.group(1) if e_match else '🥗'
    c_match = re.search(r"categoryName:\s*['\"]([^'\"]+)['\"]", ctx)
    cat = c_match.group(1) if c_match else 'Kiến thức'
    articles.append({'slug': slug, 'title': title, 'desc': desc, 'emoji': emoji, 'cat': cat})

print(f'Will generate {len(articles)} OG SVGs')

def esc(t):
    t = str(t or '')
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')

def wrap(text, max_chars):
    words = str(text or '').split(' ')
    lines = []
    line = ''
    for w in words:
        if (line + ' ' + w).strip():
            candidate = (line + ' ' + w).strip()
            if len(candidate) <= max_chars or not line:
                line = candidate
            else:
                lines.append(line)
                line = w
        else:
            line = w
    if line:
        lines.append(line)
    return lines

generated = 0
for a in articles:
    title_lines = wrap(a['title'], 28)[:3]
    desc_text = wrap(a['desc'], 54)[:2]
    short_desc = ' '.join(desc_text)
    font_size = 54 if len(title_lines) <= 2 else 46
    emoji_size = 64 if len(title_lines) <= 2 else 54

    cat_w = max(110, len(a['cat']) * 13 + 36)

    title_svg = ''
    for i, line in enumerate(title_lines):
        title_svg += f'    <text x="72" y="{276 + i * (font_size + 10)}" font-size="{font_size}" fill="#f8fafc" font-family="Be Vietnam Pro, system-ui, -apple-system, sans-serif" font-weight="700">{esc(line)}</text>\n'

    desc_y = 276 + len(title_lines) * (font_size + 10) + 28
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#064e3b"/>
      <stop offset="100%" stop-color="#065f46"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="32" y="32" width="1136" height="566" rx="16" fill="none" stroke="#10b981" stroke-opacity="0.28" stroke-width="2"/>
  <rect x="0" y="0" width="1200" height="8" fill="#10b981"/>
  <text x="72" y="132" font-size="{emoji_size}" font-family="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif">{esc(a['emoji'])}</text>
  <rect x="72" y="164" width="{cat_w}" height="36" rx="18" fill="#059669" fill-opacity="0.35" stroke="#34d399" stroke-opacity="0.45" stroke-width="1"/>
  <text x="90" y="188" font-size="18" fill="#ecfdf5" font-family="Be Vietnam Pro, system-ui, sans-serif" font-weight="600">{esc(a['cat'])}</text>
{title_svg}  <text x="72" y="{desc_y}" font-size="24" fill="#d1fae5" fill-opacity="0.88" font-family="Be Vietnam Pro, system-ui, sans-serif">{esc(short_desc)}</text>
  <rect x="72" y="528" width="1056" height="1" fill="#34d399" fill-opacity="0.25"/>
  <text x="72" y="566" font-size="26" fill="#ffffff" font-family="Be Vietnam Pro, system-ui, sans-serif" font-weight="700">🌿 Dinh dưỡng Việt</text>
  <text x="1128" y="566" font-size="18" fill="#a7f3d0" text-anchor="end" font-family="Be Vietnam Pro, system-ui, sans-serif">dinh-duong-viet.pages.dev</text>
</svg>'''

    fpath = OG_DIR / f"{a['slug']}.svg"
    fpath.write_text(svg, encoding='utf-8')
    generated += 1

print(f'Generated {generated} OG SVG files in {OG_DIR}')

# Create default fallback
default_svg = '''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#064e3b"/>
      <stop offset="100%" stop-color="#065f46"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="32" y="32" width="1136" height="566" rx="16" fill="none" stroke="#10b981" stroke-opacity="0.28" stroke-width="2"/>
  <rect x="0" y="0" width="1200" height="8" fill="#10b981"/>
  <text x="72" y="196" font-size="76" font-family="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif">🥗</text>
  <text x="72" y="312" font-size="62" fill="#ffffff" font-family="Be Vietnam Pro, system-ui, sans-serif" font-weight="700">Dinh dưỡng Việt</text>
  <text x="72" y="372" font-size="28" fill="#d1fae5" font-family="Be Vietnam Pro, system-ui, sans-serif">Tra cứu dinh dưỡng thực phẩm và món ăn Việt Nam</text>
  <rect x="72" y="528" width="1056" height="1" fill="#34d399" fill-opacity="0.25"/>
  <text x="1128" y="566" font-size="18" fill="#a7f3d0" text-anchor="end" font-family="Be Vietnam Pro, system-ui, sans-serif">dinh-duong-viet.pages.dev</text>
</svg>'''
(OG_DIR / 'default.svg').write_text(default_svg, encoding='utf-8')

print('Created default OG SVG')
