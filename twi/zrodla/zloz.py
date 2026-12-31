#!/usr/bin/env python3
"""Składa wersje produkcyjne landingu TWI z podglądów v5 A i B. Użycie: /usr/bin/python3 twi/zrodla/zloz.py  → twi/ (to wgrywamy na serwer)"""
import os, re, shutil
Z = os.path.dirname(os.path.abspath(__file__)); T = os.path.dirname(Z); R = os.path.dirname(T); P = os.path.join(R, 'podglad/nowy-rok-2027')
URL = 'https://5plus.edu.pl/twoja-wlasna-inteligencja/'; V = '3112b'
CK = '''<div class="ck-tlo" id="ckTlo" hidden></div>
<div class="cookies" id="cookies" role="dialog" aria-live="polite" aria-label="Zgoda na pliki cookies" hidden>
  <p class="ck-h">To znowu ciastka</p>
  <p><a href="https://5plus.edu.pl/wp-content/uploads/2026/01/Polityka-prywatnosci-Piec-Plus.pdf">Polityka prywatności</a></p>
  <div class="btns"><button type="button" class="yes" data-consent="all">Akceptuję wszystkie</button><button type="button" data-consent="necessary">Tylko niezbędne</button></div>
</div>
<script src="wspolne.js?v=%s"></script>
''' % V
CSS = '''.cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:100;max-width:560px;margin:0 auto;background:#fff;color:#1F2336;border-radius:16px;padding:18px 20px;font-size:.95rem;line-height:1.45}
.cookies p{margin:0 0 14px}.cookies .ck-h{font-weight:900;font-size:1.25rem;margin:0 0 6px}.cookies a{color:#124429;font-weight:700}
.cookies .btns{display:flex;gap:10px;flex-wrap:wrap}.cookies button{flex:1 1 130px;font:700 .95rem 'Lato',system-ui,sans-serif;padding:12px 14px;border-radius:12px;border:2px solid #124429;background:#fff;color:#124429;cursor:pointer}.cookies button.yes{background:#124429;color:#F3ECDF}
.ck-tlo{position:fixed;inset:0;z-index:99;background:rgba(6,17,29,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);touch-action:none}
.cookies[hidden],.ck-tlo[hidden]{display:none}html.ck-open,html.ck-open body{overflow:hidden}
#cookieSettings{font:inherit;color:inherit;background:none;border:0;padding:0;text-decoration:underline;cursor:pointer}
'''
for v, plik in (('a', 'v5-a-immersyjna.html'), ('b', 'v5-b-minimalna.html')):
    s = open(os.path.join(P, plik), encoding='utf8').read()
    s = re.sub(r'<!--.*?-->\n?', '', s, flags=re.S)
    s = s.replace('<meta name="robots" content="noindex,nofollow">\n', '')
    s = re.sub(r'<title>.*?</title>', f'''<title>Twoja Własna Inteligencja | Fundacja Pięć Plus</title>
<meta name="description" content="Czytaj więcej i w pełnym skupieniu. Wyzwanie 21 dni, Szybkie czytanie i Pogotowie koncentracji.">
<link rel="canonical" href="{URL}">
<meta property="og:type" content="website"><meta property="og:url" content="{URL}"><meta property="og:locale" content="pl_PL">
<meta property="og:title" content="Twoja Własna Inteligencja"><meta property="og:description" content="Czytaj więcej i w pełnym skupieniu.">
<meta property="og:image" content="{URL}assets/og-twi.jpg">''', s, count=1)
    s = re.sub(r"<script>document\.addEventListener\('DOMContentLoaded',\(\)=>\{const q=location\.search.*?</script>\n?", '', s, flags=re.S)
    s = s.replace('https://kursy.piecplus.pl/s/pakiet-twi-2027.html', 'https://kursy.piecplus.pl/s/szybkieczytanieonline2025.html')
    for src in sorted(set(re.findall(r'(?:\.\./\.\./)?assets/[\w./-]+\.(?:webp|png|jpg)', s))):
        if src.endswith('og-twi.jpg'): continue
        cel = src.replace('../../', ''); shutil.copy2(os.path.join(P, src), (os.makedirs(os.path.dirname(os.path.join(T, cel)), exist_ok=True), os.path.join(T, cel))[1])
    s = s.replace('../../assets/', 'assets/')
    s = s.replace('Polityka prywatności</a>', 'Polityka prywatności</a> <button type="button" id="cookieSettings">Ustawienia cookies</button>', 1)
    i = s.rindex('</style>'); s = s[:i] + CSS + s[i:]
    i = s.rindex('</body>'); s = s[:i] + CK + s[i:]
    assert 'piecplus.pl/s/pakiet' not in s and '../' not in s and s.count('data-cta=') >= 1
    open(os.path.join(T, f'wersja-{v}.html'), 'w', encoding='utf8').write(s); print(v, len(s))
for f in ('index.php', 'licz.php', 'wspolne.js'): shutil.copy2(os.path.join(Z, f), os.path.join(T, f))
