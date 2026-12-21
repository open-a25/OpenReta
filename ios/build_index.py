"""Packt die Web-App in eine einzige index.html für die iPhone-Hülle."""
import base64, re, sys
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(ROOT, 'docs')
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'ios', 'RetaTracker', 'RetaTracker', 'index.html')
html = open(A + '/index.html', encoding='utf-8').read()
for w in (600, 700, 800, 900):
    b64 = base64.b64encode(open(f'{A}/fonts/nunito-{w}.woff2', 'rb').read()).decode()
    html = html.replace(f'url(fonts/nunito-{w}.woff2)', f'url(data:font/woff2;base64,{b64})')
def inline(src):
    code = open(A + '/' + src, encoding='utf-8').read().replace('</script', '<\\/script')
    return '<script>\n' + code + '\n</script>'
for src in ('lib/lucide.min.js', 'lib/zxing.min.js', 'lib/jspdf.min.js'):
    tag = f'<script src="{src}"></script>'
    assert tag in html, src
    html = html.replace(tag, inline(src))
# Sprachpakete als inaktive Skripte einbetten, der Lader startet das passende
import glob, os, re as _re
packs = ''
for f in sorted(glob.glob(A + '/app.*.js')):
    lg = os.path.basename(f)[4:-3]
    packs += f'<script type="text/x-openreta" id="app-{lg}">\n' + open(f, encoding='utf-8').read().replace('</script', '<\\/script') + '\n</script>\n'
m = re.search(r"document\.write\('<script src=\"app\.'\+L\+.*?<\\/script>'\)", html)
assert m, 'loader'
html = html[:m.start()] + "window.__LANG=L" + html[m.end():]
BOOT = packs + '<script>(function(){var s=document.createElement("script");s.textContent=document.getElementById("app-"+window.__LANG).textContent;document.body.appendChild(s)})()</script>\n'
i = html.rfind('</body>')
html = html[:i] + BOOT + html[i:] if i >= 0 else html + BOOT
assert 'fonts/nunito' not in html and 'src="lib/' not in html
open(out, 'w', encoding='utf-8').write(html)
print('ios index.html', len(html))
