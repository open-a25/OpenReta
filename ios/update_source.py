#!/usr/bin/env python3
"""Trägt eine neu gebaute IPA in die SideStore-Quelle docs/sidestore.json ein.

Aufruf (im GitHub-Workflow): update_source.py <ipa> <tag> <version> <build> [notizen-datei]
Neue Versionen stehen oben, gleiche Versionsnummern werden ersetzt, höchstens 10 bleiben.
"""
import datetime
import hashlib
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'docs', 'sidestore.json')
REPO = os.environ.get('GITHUB_REPOSITORY', 'open-a25/OpenReta')

ipa, tag, version, build = sys.argv[1:5]
notes_file = sys.argv[5] if len(sys.argv) > 5 else ''

data = open(ipa, 'rb').read()
notes = ''
if notes_file and os.path.exists(notes_file):
    raw = open(notes_file, encoding='utf-8').read()
    lines = []
    for line in raw.splitlines():
        line = line.strip()
        # Überschrift, Prüfsumme und Hinweis gehören nicht in die Update-Notiz
        if not line or line.startswith('#') or line.lower().startswith('sha-256') or line.startswith('Hinweis:'):
            continue
        line = re.sub(r'[*`]', '', line).lstrip('- ').strip()
        if line:
            lines.append(line)
    notes = '\n'.join(lines)[:1500]

src = json.load(open(SRC, encoding='utf-8'))
app = src['apps'][0]
entry = {
    'version': version,
    'buildVersion': build,
    'date': datetime.date.today().isoformat(),
    'localizedDescription': notes or f'OpenReta {version}',
    'downloadURL': f'https://github.com/{REPO}/releases/download/{tag}/{os.path.basename(ipa)}',
    'size': len(data),
    'sha256': hashlib.sha256(data).hexdigest(),
    'minOSVersion': '17.0',
}
versions = [v for v in app.get('versions', []) if v.get('version') != version]
app['versions'] = [entry] + versions[:9]
json.dump(src, open(SRC, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'SideStore-Quelle: {version} ({len(data)} Bytes) eingetragen')
