"""Build the web wheel using the Android v0.7.4 geometry and Kotlin/JS 2.2.20.

Usage and toolchain as in build-engine.py. No Compose or Android runtime is shipped.
"""
from pathlib import Path
import tempfile, sys, os, subprocess

game, stdlib = map(Path, sys.argv[1:])
here = Path(__file__).resolve().parent
wheel = (game/'app/src/main/kotlin/com/miklushov/wordwisp/ui/Wheel.kt').read_text()
# Only the drawing target differs. Preserve the cubic profiles and the rolling
# ball algorithm which fills concave joins and small gaps between strokes.
source = (here/'Ink.kt').read_text() + '\n'
for line in wheel.splitlines():
    if line.startswith(('private const val fingerCapRadius =', 'internal fun wheelDiscRadius(')):
        source += line + '\n'
source += wheel[wheel.index('private fun Path.tailShape'):]
with tempfile.TemporaryDirectory() as tmp:
    build = Path(tmp)
    (build/'Wheel.kt').write_text(source)
    compiler = [os.getenv('KOTLINC_JS', 'kotlinc-js'), '-libraries', str(stdlib), '-ir-output-name', 'ink']
    subprocess.run([*compiler, '-Xir-produce-klib-file', '-ir-output-dir', tmp,
                    build/'Wheel.kt'], check=True)
    subprocess.run([*compiler, '-Xir-produce-js', '-Xir-dce', '-Xir-minimized-member-names',
                    '-Xinclude='+str(build/'ink.klib'), '-ir-output-dir', build/'js'], check=True)
    (here.parent/'assets/ink.js').write_text(
        '// Wordwisp v0.7.4 · Kotlin/JS · GPL-3.0 · see daily/NOTICES.txt and ../tools/build-ink.py\n'
        + (build/'js/ink.js').read_text())
