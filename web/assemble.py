"""Baut die Web-App aus den Teilen in web/ nach assets/www (für Android) und docs/ (GitHub Pages)."""
import json, os, shutil
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W=ROOT+'/web'; A=ROOT+'/assets/www'; V=ROOT+'/vendor'
shutil.rmtree(A, ignore_errors=True); os.makedirs(A+'/lib'); os.makedirs(A+'/fonts')
data=open(W+'/data.json').read()
js='{\n'+open(W+'/p1_core.js').read().replace('__DATA__', data)+'\n'+open(W+'/shared.js').read()+'\n'+open(W+'/p2_views.js').read()+'\n'+open(W+'/p3_sheets.js').read()+'\n'+open(W+'/p5_extra.js').read()+'\n'+open(W+'/p6_run.js').read()+'\n'+open(W+'/p7_ai.js').read()+'\n'+open(W+'/p8_guide.js').read()+'\n'+open(W+'/p9_checkin.js').read()+'\n'+open(W+'/p10_calendar.js').read()+'\n'+open(W+'/p11_report.js').read()+'\n'+open(W+'/p12_people.js').read()+'\n'+open(W+'/p4_main.js').read()+'\n}\n'
open(A+'/app.js','w').write(js)
import subprocess, glob as _g
I=ROOT+'/i18n'
langs=['de']
open(A+'/app.de.js','w').write(js.replace("'__LANG__'","'de'"))
for f in sorted(_g.glob(I+'/dict/*.json')):
    lg=os.path.basename(f)[:-5]
    fb=[I+'/dict/en.json'] if lg in ('ar','zh','ru') and os.path.exists(I+'/dict/en.json') else ([I+'/dict/fr.json'] if lg=='ary' else [])
    subprocess.run(['node',I+'/build.js',A+'/app.js',lg,f,A+f'/app.{lg}.js']+fb,check=True,capture_output=True)
    langs.append(lg)
os.remove(A+'/app.js')
html=open(W+'/head.html').read().replace('__SHARED_CSS__', open(W+'/shared.css').read()).replace('__LANGLIST__', json.dumps(langs))
open(A+'/index.html','w').write(html)
for f in ('lucide.min.js', 'zxing.min.js', 'jspdf.min.js'): shutil.copy(f'{V}/{f}', f'{A}/lib/{f}')
for w in (600,700,800,900): shutil.copy(f'{V}/fonts/nunito-{w}.woff2', f'{A}/fonts/nunito-{w}.woff2')
for f in os.listdir(W+'/pwa'): shutil.copy(f'{W}/pwa/{f}', f'{A}/{f}')
import re as _re
_v=_re.search(r"APP_VERSION = '([0-9.]+)'", open(W+'/p11_report.js').read()).group(1)
json.dump({'v': _v}, open(A+'/version.json','w'))
print('assembled', len(js))
# Kopie für GitHub Pages
D=ROOT+'/docs'
shutil.rmtree(D, ignore_errors=True); shutil.copytree(A, D); open(D+'/.nojekyll','w').close()
