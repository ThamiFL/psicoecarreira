"""
generate_placeholders.py
-----------------------------------------------------------------------
Gera imagens placeholder elegantes (gradientes na paleta da marca +
texto centralizado) para uso no lugar de fotos reais, que não podem
ser copiadas do site de referência por motivos de direitos autorais.
Em produção, basta substituir esses arquivos por fotos reais mantendo
os mesmos nomes/caminhos.
"""
from PIL import Image, ImageDraw, ImageFont
import os

PALETTE = {
    "accent": (47, 74, 69),
    "accent_dark": (30, 51, 47),
    "warm": (189, 122, 92),
    "paper": (243, 241, 236),
    "white": (250, 249, 246),
}

BASE = "public/images"
os.makedirs(f"{BASE}/gallery", exist_ok=True)
os.makedirs(f"{BASE}/blog", exist_ok=True)


def get_font(size):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def gradient(size, color_a, color_b, diagonal=True):
    w, h = size
    base = Image.new("RGB", (w, h), color_a)
    top = Image.new("RGB", (w, h), color_b)
    mask = Image.new("L", (w, h))
    mask_data = []
    for y in range(h):
        for x in range(w):
            t = ((x / w) + (y / h)) / 2 if diagonal else (y / h)
            mask_data.append(int(255 * t))
    mask.putdata(mask_data)
    base.paste(top, (0, 0), mask)
    return base


def make_image(path, size, label, color_a, color_b, text_color=(250, 249, 246)):
    img = gradient(size, color_a, color_b)
    draw = ImageDraw.Draw(img)

    # leve textura de "ruído" através de linhas finas para não ficar
    # um gradiente plano demais
    for i in range(0, size[0], 6):
        draw.line([(i, 0), (i, size[1])], fill=(255, 255, 255, 8))

    font_size = max(18, size[0] // 18)
    font = get_font(font_size)

    bbox = draw.textbbox((0, 0), label, font=font)
    text_w, text_h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(
        ((size[0] - text_w) / 2, (size[1] - text_h) / 2 - bbox[1]),
        label,
        font=font,
        fill=text_color,
    )
    img.save(path, quality=88)
    print("saved", path)


# Foto de perfil (Hero + Sobre) — retrato vertical
make_image(f"{BASE}/profile.jpg", (900, 1125), "Michele Gonçalves", PALETTE["accent"], PALETTE["accent_dark"])

# Galeria
gallery_labels = [
    ("palestra-saude-mental", "Palestra · Saúde Mental"),
    ("curso-recrutamento", "Curso · Recrutamento"),
    ("curso-lideranca", "Curso · Liderança"),
    ("evento-festival", "Evento · Festival"),
    ("workshop-lideranca", "Workshop · Liderança"),
    ("palestra-empreenda-mulher", "Palestra · Empreenda Mulher"),
    ("evento-enlife", "Evento · Instituto EnLife"),
    ("workshop-operacional", "Workshop · Operacional"),
]
colors = [PALETTE["accent"], PALETTE["warm"]]
for i, (filename, label) in enumerate(gallery_labels):
    c1 = colors[i % 2]
    c2 = PALETTE["accent_dark"] if i % 2 == 0 else PALETTE["accent"]
    make_image(f"{BASE}/gallery/{filename}.jpg", (800, 800), label, c1, c2)

# Blog
blog_labels = [
    ("post-1", "Autorresponsabilidade"),
    ("post-2", "5 Atitudes"),
    ("post-3", "Orientação Profissional"),
]
for i, (filename, label) in enumerate(blog_labels):
    c1 = colors[i % 2]
    c2 = PALETTE["accent_dark"]
    make_image(f"{BASE}/blog/{filename}.jpg", (900, 560), label, c1, c2)

print("Todas as imagens placeholder foram geradas.")
