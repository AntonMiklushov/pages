// GPL-3.0. Keep dictionary indexing and the Android search off the UI thread.
importScripts('engine.js');
let game;
async function load(lang) {
  async function bytes(name) {
    const res = await fetch(lang + '-' + name + '.bin');
    if (!res.ok) throw new Error('Missing dictionary');
    return new Int8Array(await res.arrayBuffer());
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
