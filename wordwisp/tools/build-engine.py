"""Rebuild the browser engine using Wordwisp v0.7.2 and Kotlin/JS 2.2.20.

python3 build-engine.py /path/to/Wordwisp /path/to/kotlin-stdlib-js-2.2.20.klib
Set KOTLINC_JS if kotlinc-js isn't on PATH. Only read an unmodified v0.7.2 checkout.
"""
from pathlib import Path
import tempfile, sys, os, shutil, subprocess

game, stdlib = map(Path, sys.argv[1:])
here = Path(__file__).resolve().parent
out = here.parent / 'assets/daily'
src = game / 'engine/src/main/kotlin/com/miklushov/wordwisp/engine'
assets = game / 'app/src/main/assets'

def between(text, start, end):
    return text[text.index(start):text.index(end, text.index(start))]

def browser_source(name):
    s = (src / (name + '.kt')).read_text()
    if name == 'Api':
        # Keep the actual Engine.daily, excluding unrelated modes that require java.math.
        s = (s[:s.index('data class ShapeError')] + between(s, 'private const val DAILY_SALT', '    private val blooms')
             + between(s, '    /** The Daily', '    /** Whether the dictionary') + '}\n')
    if name == 'Assets':
        s = (s[:s.index('import java')] + between(s, 'internal fun DataInputStream.ascii', 'private fun DataOutputStream.')
             + between(s, 'internal data class CertifiedTier', '/** Build-time'))
        s = s.replace('ByteArrayInputStream(asset)', 'asset').replace('.toString(Charsets.US_ASCII)', '.decodeToString()')
    if name == 'Generator':
        s = s.replace(between(s, 'internal fun probe(', 'private fun obviousCoverage'), '')
    return s.replace('import java.io.DataInputStream', '').replace('java.lang.Long.remainderUnsigned', 'unsignedMod')

with tempfile.TemporaryDirectory() as tmp:
    build = Path(tmp)
    for name in ['Api','Assets','BonusForms','Generator','Grid','Lexicon','Rng','Search']:
        (build / (name + '.kt')).write_text(browser_source(name))
    compiler = [os.getenv('KOTLINC_JS', 'kotlinc-js'), '-libraries', str(stdlib), '-ir-output-name', 'engine']
    subprocess.run([*compiler, '-Xir-produce-klib-file', '-ir-output-dir', tmp,
                    *build.glob('*.kt'), here/'Browser.kt'], check=True)
    subprocess.run([*compiler, '-Xir-produce-js', '-Xir-dce', '-Xir-minimized-member-names',
                    '-Xinclude='+str(build/'engine.klib'), '-ir-output-dir', build/'js'], check=True)
    dest = out / 'engine.js'
    dest.write_text('// Wordwisp v0.7.2 · Kotlin/JS · GPL-3.0 · see NOTICES.txt and ../../tools/build-engine.py\n'
                    + (build/'js/engine.js').read_text())
for lang, folder in [('ru',assets/'ru'),('en',assets)]:
    for name in ['lexicon','certified','definitions']:
        shutil.copyfile(folder/(name+'.bin'), out/(lang+'-'+name+'.bin'))
