// GPL-3.0. Keep dictionary indexing and the Android search off the UI thread.
importScripts('engine.js');
let game;
// Unpacked dictionary sizes for the progress bar: the server sends the packed length only.
const sizes = {ru:1738741, en:713778};
async function load(lang) {
  async function bytes(name) {
    const res = await fetch(lang + '-' + name + '.bin');
    if (!res.ok) throw new Error('Missing dictionary');
    if (name !== 'lexicon' || !res.body) return new Int8Array(await res.arrayBuffer());
    const parts = [], reader = res.body.getReader();
    let length = 0;
    for (let part; !(part = await reader.read()).done;) {
      parts.push(part.value);
      length += part.value.length;
      postMessage({progress:Math.min(1, length / sizes[lang])});
    }
    const all = new Uint8Array(length);
    let at = 0;
    for (const part of parts) { all.set(part, at); at += part.length; }
    return new Int8Array(all.buffer);
  }
  const data = await Promise.all(['lexicon', 'certified'].map(bytes));
  return new engine.com.miklushov.wordwisp.engine.BrowserEngine(...data);
}
onmessage = async ({data: {id, lang, day, tier, word, found}}) => {
  try {
    game ??= load(lang);
    const api = await game;
    const value = word === undefined ? api.daily(day, tier) : api.classify(word, found);
    postMessage({id, value});
  } catch (error) {
    console.error(error);
    game = null;
    postMessage({id, error: true});
  }
};
