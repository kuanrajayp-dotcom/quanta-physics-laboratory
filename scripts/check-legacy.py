from html.parser import HTMLParser
from pathlib import Path
import subprocess
import tempfile

class Scripts(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.in_script = False
        self.parts = []
        self.scripts = []
    def handle_starttag(self, tag, attrs):
        if tag == 'script' and not dict(attrs).get('src'):
            self.in_script = True
            self.parts = []
    def handle_data(self, data):
        if self.in_script:
            self.parts.append(data)
    def handle_endtag(self, tag):
        if tag == 'script' and self.in_script:
            self.scripts.append(''.join(self.parts))
            self.in_script = False

root = Path(__file__).resolve().parents[1]
parser = Scripts()
parser.feed((root / 'legacy/index.html').read_text(encoding='utf-8'))
parser.close()
assert parser.scripts, 'Expected at least one inline script'
with tempfile.TemporaryDirectory() as directory:
    for i, script in enumerate(parser.scripts):
        path = Path(directory) / f'script-{i}.js'
        path.write_text(script, encoding='utf-8')
        subprocess.run(['node', '--check', str(path)], check=True)
print(f'JavaScript syntax checks passed ({len(parser.scripts)} inline scripts)')
