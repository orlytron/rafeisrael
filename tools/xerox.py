"""Photocopy any picture: black ink only, printed on the article's color.
Usage: python3 tools/xerox.py picture.png public/zine/name.webp [x0 y0 x1 y1]
Needs opencv-python-headless and numpy."""
import sys, cv2, numpy as np
W, H = 1080, 1421

def xerox(im, cell=11, seed=7):
    h, w = im.shape[:2]
    s = max(W / w, H / h)
    im = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_CUBIC)
    y, x = (im.shape[0] - H) // 2, (im.shape[1] - W) // 2
    im = cv2.GaussianBlur(im[y:y + H, x:x + W], (0, 0), max(0.6, s * .35))
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32)
    lo, hi = np.percentile(g, 2), np.percentile(g, 97)
    g = np.clip((g - lo) / max(hi - lo, 1), 0, 1)
    ink = g < .12
    g = np.clip(g * .86 + .2, 0, 1)
    yy, xx = np.mgrid[:H, :W].astype(np.float32)
    a, k = np.deg2rad(45), 2 * np.pi / cell
    u, v = (xx * np.cos(a) + yy * np.sin(a)) * k, (-xx * np.sin(a) + yy * np.cos(a)) * k
    screen = (np.cos(u) + np.cos(v)) / 4 + .5
    r = np.random.default_rng(seed)
    noise = cv2.GaussianBlur(r.normal(0, 1, (H, W)).astype(np.float32), (0, 0), 1.1)
    on = (g + noise * .10 < screen * .98) | ink
    on &= ~((noise > 1.02) & ~ink)               # toner that did not stick
    on |= noise < -1.42                           # specks on the glass
    alpha = cv2.GaussianBlur((on * 255).astype(np.uint8), (0, 0), .7)
    return np.dstack([np.full((H, W, 3), 13, np.uint8), alpha])

if __name__ == '__main__':
    im = cv2.imread(sys.argv[1])
    if len(sys.argv) > 3:
        x0, y0, x1, y1 = map(int, sys.argv[3:7]); im = im[y0:y1, x0:x1]
    cv2.imwrite(sys.argv[2], xerox(im), [cv2.IMWRITE_WEBP_QUALITY, 60])
