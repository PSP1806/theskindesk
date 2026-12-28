"""Builds The Skin Desk site into dist/ (GitHub Actions runs: python3 build.py).
Guides and news live in content.py; the home page layout in index.tpl.html."""
import sys, pathlib, shutil, html
src = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(__file__).resolve().parent
out = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else src / 'dist'
sys.path.insert(0, str(src))
from content import CHECKED, G, N, S

LABEL = {'news': 'Skin news', 'review': 'Read the label', 'ingredient': 'Skin basics', 'myth': 'Skin myth'}
EXT = ' target="_blank" rel="noopener"'

def card(i, g, base):
    return (f'<a class="guide g-{g[3]}" href="{base}{g[0]}.html"><span class="label">Desk guide {i+1:02d} · {LABEL[g[3]]}</span>'
            f'<h3>{g[1]}</h3><p>{g[2]}</p><span class="more">Read the guide →</span></a>')

news = ''.join(
    f'<article><time datetime="{d}">{t}</time><div><h3>{h}</h3><p>{b}</p>'
    f'<p class="src">Source: {", ".join(f"""<a href="{u}"{EXT}>{n}</a>""" for n, u in s)}</p></div></article>\n'
    for d, t, h, b, s in N)

BLOCK = f'''<section class="guides-band" id="guides">
  <div class="wrap">
    <p class="label">Desk guides</p>
    <h2>Plain guides to everyday skin.</h2>
    <p class="intro">Each guide names its sources at the end. Short, clear, and written to help you decide when to see a doctor.</p>
    <div class="guides">
{chr(10).join(card(i, g, 'guides/') for i, g in enumerate(G))}
    </div>
  </div>
</section>

<section class="pack">
  <div class="wrap pack-grid">
    <div>
      <p class="label">Read the label</p>
      <h2>Before you buy a cream, turn the pack <em>over.</em></h2>
      <p class="intro">India’s drug regulator tells buyers to check for these. If any are missing, leave the cream on the shelf.</p>
      <a class="btn" href="guides/whitening-creams.html">What may be in a whitening cream</a>
    </div>
    <ul class="checks big-checks">
      <li>Manufacturer’s name and address</li>
      <li>Manufacturing licence number</li>
      <li>Batch number</li>
      <li>Manufacturing and expiry dates</li>
      <li>Import registration number, if made abroad</li>
    </ul>
  </div>
</section>

<section class="news-band" id="news">
  <div class="wrap">
    <p class="label">Skin news</p>
    <h2>The desk brief.</h2>
    <div class="news">
{news}    </div>
  </div>
</section>
'''

def head(title, desc, root):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{html.escape(desc)}">
<meta name="theme-color" content="#F2EDE1">
<link rel="icon" href="{root}img/favicon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..800;1,6..96,400..700&family=JetBrains+Mono:wght@400;500;700&display=swap">
<link rel="stylesheet" href="{root}style.css">
</head>
<body>
'''

def masthead(home, root):
    return f'''<header class="masthead">
  <div class="wrap mast">
    <a class="brand" href="{home}" aria-label="The Skin Desk, home"><img src="{root}img/logo.png" alt="The Skin Desk" width="66" height="70"></a>
    <span class="rule" aria-hidden="true"></span>
    <ul class="cats" aria-label="What we cover"><li>Science</li><li>News</li><li>Ingredients</li><li>Trends</li></ul>
    <nav class="nav" aria-label="Main"><a href="{home}#guides">Guides</a><a href="{home}#news">News</a><a href="{home}#series">The series</a><a href="{home}#desk">About</a></nav>
  </div>
</header>
'''

FOOT = '''<footer class="foot">
  <div class="wrap foot-grid">
    <p class="sig"><b>THE SKIN DESK</b><span>/your daily dose of skin intelligence.</span></p>
    <p class="fine">General information only, not medical advice. For severe swelling, trouble breathing or a fast-spreading rash with fever, go to the nearest hospital or call 112.</p>
    <p class="fine">© 2026 The Skin Desk</p>
  </div>
</footer>
</body>
</html>
'''

def article(i):
    g = G[i]; more = [(k % len(G), G[k % len(G)]) for k in (i+1, i+2, i+3)]
    srcs = ''.join(f'<li><a href="{S[k][1]}"{EXT}>{S[k][0]}</a></li>' for k in g[5])
    return f'''<main id="main" class="page">
<section class="page-head g-{g[3]}">
  <div class="wrap narrow">
    <a class="back" href="../index.html#guides">← All guides</a>
    <p class="label">Desk guide {i+1:02d} · {LABEL[g[3]]}</p>
    <h1>{g[1]}</h1>
    <p class="lede">{g[2]}</p>
  </div>
</section>
<article class="wrap narrow text">
{g[4].replace('<h2>', chr(10)+'<h2>')}
<h2>Sources</h2><ul class="srcs">{srcs}</ul>
<p class="note">Sources checked {CHECKED}. General information only, not reviewed by a doctor.</p>
</article>
<section class="guides-band readnext">
  <div class="wrap"><p class="label">Read next</p><div class="guides">
{chr(10).join(card(k, m, '') for k, m in more)}
  </div></div>
</section>
</main>
'''

shutil.rmtree(out, ignore_errors=True)
out.mkdir(parents=True)
shutil.copy(src / 'style.css', out)
shutil.copytree(src / 'img', out / 'img')
(out / 'guides').mkdir(exist_ok=True)
tpl = (src / 'index.tpl.html').read_text()
(out / 'index.html').write_text(tpl.replace('<!--GUIDES-NEWS-->', BLOCK))
for i, g in enumerate(G):
    (out / 'guides' / f'{g[0]}.html').write_text(
        head(f'{g[1]} | The Skin Desk', g[2], '../') + masthead('../index.html', '../') + article(i) + FOOT)
print('built', len(G), 'guides')
