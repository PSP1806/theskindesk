"""Builds the website into dist/. Guides and news are in content.py."""
import pathlib, shutil
from content import CHECKED, G, N, S
HERO = pathlib.Path('hero.svg').read_text().rstrip()
ICON = '''<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%23471220'/><circle cx='14' cy='13' r='7' fill='none' stroke='%23f3b697' stroke-width='3'/><path d='M19 18l6 8' stroke='%23f3b697' stroke-width='3' stroke-linecap='round'/></svg>">'''
ARROW = ' target="_blank" rel="noopener"'
def swatch(g): return f'<svg viewBox="0 0 44 44" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="44" height="44" fill="{g[3]}"/>{g[4]}</svg>'
def card(g, base): return f'<a class="guide" href="{base}{g[0]}.html">{swatch(g)}<h3>{g[1]}</h3><p>{g[2]}</p></a>'
def head(title, desc, root):
    return f'''<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#f3b697">
{ICON}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600;700&family=Young+Serif&display=swap">
<link rel="stylesheet" href="{root}style.css">
</head>
<body>
'''
def header(home): return f'''<header>
  <a class="logo" href="{home}#top">The Skin Desk</a>
  <nav aria-label="Main">
    <a href="{home}#guides">Guides</a>
    <a href="{home}#news">News</a>
    <a href="{home}#about">About</a>
  </nav>
</header>
'''
def footer(home): return f'''<footer>
  <a class="logo" href="{home}#top">The Skin Desk</a>
  <p>This website gives general information and does not replace advice from a doctor. For severe swelling, trouble breathing or a fast-spreading rash with fever, go to the nearest hospital or call 112.</p>
  <p>© 2026 The Skin Desk</p>
</footer>
'''
news = ''.join(f'<article><time datetime="{d}">{t}</time><div><h3>{h}</h3><p>{b}</p><p class="src">Source: {", ".join(f"""<a href="{u}"{ARROW}>{n}</a>""" for n, u in s)}</p></div></article>\n' for d, t, h, b, s in N)
HOME = f'''<main id="top">
<section class="hero">
  <div class="words">
    <h1>Your skin, your solution</h1>
    <p>Plain guides to common skin problems, and skin news that matters in India. Every page links to its sources.</p>
    <a class="btn" href="#guides">Read the guides</a>
  </div>
{HERO}
</section>

<a class="front" href="#news"><b>Latest news</b><span>{N[0][2]}</span></a>

<section class="band" id="guides">
  <h2>Guides for everyday skin</h2>
  <div class="guides">
{chr(10).join(card(g, 'guides/') for g in G)}
  </div>
</section>

<section class="band pack">
  <div>
    <h2>Before you buy a cream, turn the pack over</h2>
    <p class="lead">India’s drug regulator tells buyers to check for these. If any are missing, leave the cream on the shelf.</p>
    <a class="btn" href="guides/whitening-creams.html">What may be in a whitening cream</a>
  </div>
  <ul>
    <li>Manufacturer’s name and address</li>
    <li>Manufacturing licence number</li>
    <li>Batch number</li>
    <li>Manufacturing and expiry dates</li>
    <li>Import registration number, if made abroad</li>
  </ul>
</section>

<section class="band" id="news">
  <h2>Skin news</h2>
  <div class="news">
{news}  </div>
</section>

<section class="band about" id="about">
  <h2>About The Skin Desk</h2>
  <div>
    <p>The Skin Desk is a skin awareness and news website. It aims to help people recognise common problems, avoid harmful products and know when to see a doctor.</p>
    <p>Guides are written from the health organisations and studies listed at the end of each page. They have not been reviewed by a doctor. News items are short summaries that link to the original report.</p>
  </div>
</section>
</main>
'''
def article(i, home, base):
    g = G[i]; more = [G[(i+k) % len(G)] for k in (1,2,3)]
    src = ''.join(f'<li><a href="{S[k][1]}"{ARROW}>{S[k][0]}</a></li>' for k in g[6])
    return f'''<main id="top" class="page">
<div class="title">
  <div><a href="{home}#guides">All guides</a><h1>{g[1]}</h1><p>{g[2]}</p></div>
  {swatch(g)}
</div>
<article class="text">
{g[5].replace('<h2>', chr(10)+'<h2>')}
<h2>Sources</h2><ul class="src">{src}</ul>
<p class="src">Sources checked {CHECKED}. General information only, not reviewed by a doctor.</p>
</article>
<section class="band more"><h2>Read next</h2><div class="guides">
{chr(10).join(card(m, base) for m in more)}
</div></section>
</main>
'''
d = pathlib.Path('dist'); shutil.rmtree(d, ignore_errors=True); (d/'guides').mkdir(parents=True)
shutil.copy('style.css', d)
DESC = 'Skin awareness and news for India: plain guides to acne, eczema, ringworm, sunscreen and unsafe creams, with sources.'
(d/'index.html').write_text(head('The Skin Desk: skin awareness and news', DESC, '') + header('') + HOME + footer('') + '</body>\n</html>\n')
for i, g in enumerate(G):
    (d/'guides'/f'{g[0]}.html').write_text(head(f'{g[1]} | The Skin Desk', g[2], '../') + header('../index.html') + article(i, '../index.html', '') + footer('../index.html') + '</body>\n</html>\n')
