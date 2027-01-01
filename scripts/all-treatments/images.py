# Cuts the square tiles (ct-*.webp) and a few focused crops for scripts/all-treatments/photos.mjs from photos already in uploads.
# Usage (from the site folder): python3 scripts/all-treatments/images.py
from PIL import Image, ImageChops, ImageFilter
U = "public/wp-content/uploads/"; N = U + "2026/12/"
def op(f): return Image.open(U + f + ".webp").convert("RGB")
def save(im, name, q=82): im.save(N + name + ".webp", "WEBP", quality=q, method=6)
def box(im, cx, cy, s, ar=1.0):  # s = crop width as a share of the picture's width
    w, h = im.size; cw = w * s; ch = cw / ar
    if ch > h: ch = h; cw = h * ar
    x = min(max(cx * w - cw / 2, 0), w - cw); y = min(max(cy * h - ch / 2, 0), h - ch)
    return im.crop((int(x), int(y), int(x + cw), int(y + ch)))
# focused crops, 4:3
for name, f, cx, cy, s in [
    ("sagging-jawline-indian-woman", "2026/12/wrinkles-ageing-skin-indian-woman", .50, .62, .50),
    ("crepey-neck-lines-indian-woman", "2026/12/wrinkles-ageing-skin-indian-woman", .44, .78, .46),
    ("frowning-indian-woman-frown-lines", "2026/12/postpartum-hair-fall-indian-mother", .50, .28, .50),
]:
    im = box(op(f), cx, cy, s, 4 / 3).resize((1000, 750), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 50, 2)); save(im, name)
# 3:2 crops without the printed logo / with the person in frame
save(op("2026/07/707-skin-care").crop((0, 92, 1080, 812)), "smiling-indian-woman-glowing-skin", 86)
A = "public/ad-assets/glp1-trivandrum/"
for name, f, y in [("indian-mother-daughter-active-at-home", "glp-family", 20), ("indian-mother-daughter-healthy-life", "glp-health", 40), ("indian-woman-walking-confidently", "glp-move", 30)]:
    save(Image.open(A + f + ".webp").convert("RGB").crop((0, y, 720, y + 480)), name, 86)
save(Image.open(A + "glp-photo.webp").convert("RGB").crop((0, 120, 720, 600)), "indian-women-friends-enjoying-photo", 86)
save(op("2026/07/560-Bridal-Skincare-1").crop((110, 20, 1070, 740)), "indian-bride-glowing-skin", 86)
save(box(op("2026/08/obesity-before-scaled-1"), .5, .30, 1, 4 / 3).resize((1200, 900), Image.LANCZOS), "indian-woman-starting-weight-plan", 84)
# woman with a measuring tape, cut-out photo placed on warm cream
g = Image.open(A + "glp-hero.webp").convert("RGB").crop((0, 0, 1065, 1000)); c = Image.new("RGB", (1500, 1000), (254, 254, 254)); c.paste(g, (435, 0))
save(ImageChops.multiply(c, Image.new("RGB", c.size, "#f5ecdf")), "confident-fit-indian-woman-measuring-waist", 86)
# tiles
T = {
 "hxsag": ("2026/12/hifu-for-sagging-cheeks-jowls-indian-woman", .5, .5, 1),
 "hxjaw": ("2026/12/hifu-for-double-chin-jawline-indian-woman", .5, .5, 1),
 "hxlines": ("2026/12/hifu-skin-tightening-fine-lines-indian-skin", .5, .5, 1),
 "hxbrows": ("2026/12/hifu-brow-lift-tired-eyes-indian-woman", .5, .5, 1),
 "hxneck": ("2026/12/hifu-neck-tightening-neck-lines-indian-skin", .5, .5, 1),
 "hxprevent": ("2026/12/hifu-treatment-firm-skin-indian-woman", .5, .5, 1),
 "bxforehead": ("2026/12/botox-for-forehead-lines-indian-woman", .5, .5, 1),
 "bxfrown": ("2026/12/botox-for-frown-lines-indian-man", .5, .5, 1),
 "bxeyes": ("2026/12/botox-for-crows-feet-indian-skin", .5, .5, 1),
 "bxjaw": ("2026/12/jaw-slimming-botox-indian-woman", .5, .5, 1),
 "bxsweat": ("2026/12/botox-for-excessive-sweating-underarm", .5, .5, 1),
 "bxprevent": ("2026/12/baby-botox-indian-woman-smooth-skin", .5, .5, 1),
 "lines": ("2026/12/fine-lines-crows-feet-indian-skin", .5, .5, 1), "wrinkles": ("2026/12/wrinkles-ageing-skin-indian-woman", .45, .42, .62),
 "jaw": ("2026/12/sagging-jawline-indian-woman", .5, .45, .75), "neck": ("2026/12/crepey-neck-lines-indian-woman", .5, .5, .75),
 "frown": ("2026/12/frowning-indian-woman-frown-lines", .5, .45, .75), "crepey": ("2026/12/crepey-under-eye-skin-fine-lines", .5, .5, 1),
 "dark": ("2026/07/654-Dark-Circles1", .45, .45, .65), "scars": ("2026/12/acne-scars-pitted-indian-man", .45, .5, 1),
 "acne": ("2026/12/acne-pimples-marks-indian-skin", .55, .45, .6), "pores": ("2026/12/open-pores-blackheads-indian-skin", .5, .5, 1),
 "melasma": ("2026/12/melasma-pigmentation-indian-skin", .55, .42, .55), "dull": ("2026/12/dull-tanned-skin-indian-woman", .42, .42, .6),
 "freckles": ("2026/12/dark-spots-freckles-indian-woman", .5, .4, .6), "tan": ("2026/12/sun-tan-indian-man-arm-face", .55, .45, .7),
 "lips": ("2026/12/dark-lips-pigmentation-indian-woman", .5, .5, .6), "stretch": ("2026/07/147-9", .5, .45, .8),
 "texture": ("2026/07/233-5", .5, .5, .9), "pcos": ("2026/12/unwanted-facial-hair-upper-lip-chin-woman", .5, .4, .62),
 "consult": ("2026/12/dermatologist-consultation-kerala-clinic", .5, .45, .8), "desk": ("2026/08/about-hero", .78, .55, .42),
 "young": ("2026/12/smiling-indian-woman-glowing-skin", .38, .5, .7), "man": ("2026/12/confident-indian-man-thick-hair", .5, .4, .5),
 "bride": ("2026/12/indian-bride-glowing-skin", .5, .4, .8), "drip": ("2026/07/466-iv-drip-tvm-1", .42, .5, .75),
 "family": ("2026/12/indian-mother-daughter-active-at-home", .65, .5, .7), "health": ("2026/12/indian-mother-daughter-healthy-life", .6, .5, .7),
 "move": ("2026/12/indian-woman-walking-confidently", .36, .4, .66), "friends": ("2026/12/indian-women-friends-enjoying-photo", .55, .5, .7),
 "belly": ("2026/12/belly-fat-weight-concern-indian-woman", .55, .5, .8), "active": ("2026/08/obesity-weight-management-hero", .72, .45, .5),
 "tape": ("2026/12/confident-fit-indian-woman-measuring-waist", .66, .45, .55),
 "start": ("2026/12/indian-woman-starting-weight-plan", .5, .5, 1), "portrait": ("2026/08/anti-aging-hero", .62, .45, .6),
 "cmslim": ("2026/11/cm-slim-machine", .5, .5, 1), "hifu": ("2026/11/ultraformer-iii-machine", .5, .5, 1),
 "laser": ("2026/11/gentlemax-pro-machine", .5, .5, 1),
}
for k, (f, cx, cy, s) in T.items():
    src = Image.open(U + f + ".webp"); 
    if k in ("cmslim", "hifu", "laser"):  # machines: whole machine on white
        src = src.convert("RGBA"); bg = Image.new("RGBA", (max(src.size),) * 2, "#ffffff"); bg.alpha_composite(src, ((bg.width - src.width) // 2, (bg.height - src.height) // 2)); im = bg.convert("RGB")
    else: im = box(src.convert("RGB"), cx, cy, s)
    save(im.resize((320, 320), Image.LANCZOS), "ct-" + k, 78)
# light 640x427 versions for the treatment cards on the hub pages
for k, (f, cx) in {
 "peel": ("2026/12/chemical-peel-treatment-indian-woman", .6), "hydra": ("2026/12/original-hydrafacial-elite-treatment-indian-woman", .6), "pen": ("2026/12/microneedling-dermapen-4-indian-woman", .6),
 "co2": ("2026/12/co2-fractional-laser-treatment-indian-woman", .6), "pico": ("2026/12/pico-450-laser-treatment-indian-woman", .6), "exoskin": ("2026/12/exosome-skin-treatment-indian-woman", .6), "mnrf": ("2026/07/256-r", .5),
 "exoscalp": ("2026/12/exosome-solution-scalp-parting", .5), "part": ("2026/12/widening-hair-part-indian-woman", .5), "manhair": ("2026/12/confident-indian-man-thick-hair", .5), "longhair": ("2026/12/confident-indian-woman-thick-glossy-hair", .5),
 "hifuhero": ("2026/12/hifu-treatment-in-trivandrum-indian-woman-defined-jawline", .7),
 "botoxhero": ("2026/12/botox-treatment-in-trivandrum-confident-indian-woman", .62),
 "lounge": ("2026/12/calm-confident-indian-woman-smooth-skin", .7), "glossy": ("2026/12/confident-indian-woman-thick-glossy-hair", .5), "portrait": ("2026/08/anti-aging-hero", .7), "lift": ("2026/08/skin-hero-1", .8), "young": ("2026/12/smiling-indian-woman-glowing-skin", .5),
 "drip": ("2026/07/466-iv-drip-tvm-1", .5), "active": ("2026/08/obesity-weight-management-hero", .8), "tape": ("2026/12/confident-fit-indian-woman-measuring-waist", .7), "desk": ("2026/08/about-hero", .78), "health": ("2026/12/indian-mother-daughter-healthy-life", .5),
 "friends": ("2026/12/indian-women-friends-enjoying-photo", .5), "family": ("2026/12/indian-mother-daughter-active-at-home", .5), "start": ("2026/12/indian-woman-starting-weight-plan", .5), "hair": ("2026/08/hair-treatments-hero", .6),
}.items():
    s = .72 if cx not in (.5,) else 1
    save(box(op(f), cx, .42, s, 1.5).resize((640, 427), Image.LANCZOS), "card-" + k, 78)
