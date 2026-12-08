"""Check demo migration completeness and assets under a nested Pages base path."""
import json
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
BASE = '/startup-taiwan-youth-awards/'
manifest = json.loads((ROOT / 'data/repository-migration.json').read_text())['repositories']
projects = json.loads((ROOT / 'data/projects.json').read_text())['projects']
public = [p for p in projects if p.get('prototypeRepo') and p.get('visibility') != 'hidden']
assert len(public) == len(manifest) == 40
assert {p['prototypeRepo'] for p in public} == {r['path'] for r in manifest}
assert not (ROOT / 'demos/startup-shared-fashion-platform').exists()
assert not list((ROOT / 'demos').rglob('.git'))

class Assets(HTMLParser):
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        url = attrs.get('src') or (attrs.get('href') if tag == 'link' else None)
        if not url or url.startswith(('data:', '//')):
            return
        parsed = urlsplit(url)
        if parsed.scheme or parsed.netloc:
            return
        path = unquote(parsed.path)
        if path.startswith('/'):
            assert path.startswith(BASE), f'Asset escapes Pages base: {url}'
            target = ROOT / path[len(BASE):]
        else:
            target = self.page.parent / path
        assert target.is_file(), f'Missing asset: {self.page.relative_to(ROOT)} -> {url}'

assets = 0
for page in [ROOT / 'index.html', *sorted((ROOT / 'demos').glob('*/index.html'))]:
    parser = Assets()
    parser.page = page
    parser.feed(page.read_text())
    assets += 1
for p in public:
    assert p['demoUrl'] == p['prototypeRepo'] + '/'
    assert p['githubRepo'].endswith('/tree/main/' + p['prototypeRepo'])
    for name in ['index.html', 'styles.css', 'app.js', 'README.md', 'SOURCE.md', 'docs/preview.png', 'docs/flow.png']:
        assert (ROOT / p['prototypeRepo'] / name).stat().st_size > 0
for js in [ROOT / 'assets/app.js', *sorted((ROOT / 'demos').glob('*/app.js'))]:
    subprocess.run(['node', '--check', str(js)], check=True, capture_output=True)
print(f'PASS: {len(public)} demo mappings, {assets} HTML asset sets, 41 JavaScript syntax checks; private demo excluded.')
