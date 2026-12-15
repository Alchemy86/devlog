// The files the browser walker is given, read from a base URL with an
// index.json beside it (`pw-graphics web-maths`) or from a folder the visitor
// picks. The page carries no code that draws or packs a Pokemon: every species
// is drawn from `maths.store` by the walker's own WebAssembly
// (`software/pw-pet-wasm/src/maths.rs`, the code the board's dex store is made
// with). A folder of your own holds a store written by `pw-graphics web`
// (`dex.store`, local real art) or `pw-graphics web-maths` (`maths.store`):
//
//   maths.store                         every species' shapes and keyframes
//   maths.cries                         their cries, a store of its own (optional)
//   dex.store                           or a prebuilt dex store (local only)
//   room/room.bin                       pet mode's room (optional)
//   park/world.bin                      the open world's trees and buildings (optional)
//   team.txt                            dex numbers to walk with, one a line
//                                       (optional; else the first six)

/// Every file of a folder, from either an <input webkitdirectory> file list
/// or a base URL with an index.json beside it. Answers path -> () => Blob.
export async function folderFromFiles(files) {
  const map = new Map();
  for (const f of files) {
    const p = (f.webkitRelativePath || f.name).split('/');
    const at = p.indexOf('pokemon') >= 0 ? p.indexOf('pokemon') : p.indexOf('room') >= 0 ? p.indexOf('room') : p.indexOf('park') >= 0 ? p.indexOf('park') : p.length - 1;
    map.set(p.slice(at).join('/'), async () => f);
  }
  return map;
}

const le32 = (b, at) => (b[at] | (b[at + 1] << 8) | (b[at + 2] << 16) | (b[at + 3] << 24)) >>> 0;

/// One maths store (or cries store) at a URL, read with HTTP range requests: its index once, then only the
/// records asked for, those lying close together in one request. A server that answers a range with the whole
/// file is used as it is. `read(dexes)` answers dex -> the record's bytes.
export function mathsReader(url) {
  let whole = null, head = null;
  const get = async (start, end) => {
    if (whole) return whole.subarray(start, end);
    const r = await fetch(url, { headers: { range: `bytes=${start}-${end - 1}` } });
    if (r.status !== 206 && r.status !== 200) throw new Error(`${url}: ${r.status}`);
    const b = new Uint8Array(await r.arrayBuffer());
    if (r.status === 200) { whole = b; return b.subarray(start, end); }
    return b;
  };
  const index = () => head ??= (async () => {
    let b = await get(0, 4096);
    const first = b[8] | (b[9] << 8), count = b[10] | (b[11] << 8), need = 16 + 8 * count;
    if (b.length < need) b = await get(0, need);
    const entries = b.subarray(0, need), dexes = new Set();
    for (let i = 0; i < count; i++) if (le32(entries, 16 + 8 * i + 4) > 0) dexes.add(first + i);
    return { bytes: entries, first, count, dexes };
  })();
  const read = async dexes => {
    const h = await index();
    const want = [];
    for (const dex of new Set(dexes)) {
      const i = dex - h.first;
      if (i < 0 || i >= h.count) continue;
      const off = le32(h.bytes, 16 + 8 * i), len = le32(h.bytes, 16 + 8 * i + 4);
      if (len > 0) want.push({ dex, off, len });
    }
    want.sort((a, b) => a.off - b.off);
    const out = new Map();
    const groups = [];
    for (let at = 0; at < want.length;) {
      let to = at + 1;
      const start = want[at].off;
      while (to < want.length && want[to].off - (want[to - 1].off + want[to - 1].len) <= 2048 && want[to].off + want[to].len - start <= 256 * 1024) to++;
      groups.push({ start, end: want[to - 1].off + want[to - 1].len, items: want.slice(at, to) });
      at = to;
    }
    await Promise.all(groups.map(async g => {
      const body = await get(g.start, g.end);
      for (const r of g.items) out.set(r.dex, body.subarray(r.off - g.start, r.off - g.start + r.len));
    }));
    return out;
  };
  return { index, read };
}

export async function folderFromUrl(base, over = {}) {
  const res = await fetch(`${base}/index.json?v=23bd9c486-1797329712`);
  if (!res.ok) throw new Error(`${base}/index.json: ${res.status}`);
  const index = await res.json();
  const map = new Map();
  for (const entry of index.pokemon || []) {
    const dir = typeof entry === 'string' ? entry : entry.dir;
    for (const n of typeof entry === 'string' ? [] : entry.files) {
      map.set(`pokemon/${dir}/${n}`, async () => {
        const r = await fetch(`${base}/pokemon/${dir}/${n}`);
        if (!r.ok) throw new Error('missing');
        return r.blob();
      });
    }
  }
  if (index.store) map.set('dex.store', async () => (await fetch(`${base}/dex.store?v=23bd9c486-1797329712`)).blob());
  // `maths` is true for a store beside the index, or the URL of one (the portal's /wasm/maths.store, kept once).
  if (index.maths) {
    const url = over.maths || (typeof index.maths === 'string' ? new URL(index.maths, `${base}/`).href : `${base}/maths.store?v=23bd9c486-1797329712`);
    map.set('maths.store', async () => (await fetch(url)).blob());
    // The cries are a store of their own beside it (`maths.cries`), read only for the species a page plays.
    const criesUrl = over.cries || (typeof index.mathsCries === 'string' ? new URL(index.mathsCries, `${base}/`).href : `${base}/maths.cries?v=23bd9c486-1797329712`);
    map.mathsFeed = { store: mathsReader(url), cries: mathsReader(criesUrl) };
  }
  // `surf` is true for the Surfing rider's maths creatures beside the index, or their URL (the portal's /wasm/surf.strip).
  if (index.surf) {
    const url = typeof index.surf === 'string' ? new URL(index.surf, `${base}/`).href : `${base}/surf.strip`;
    map.set('surf.strip', async () => (await fetch(url)).blob());
  }
  if (index.room) map.set('room/room.bin', async () => (await fetch(`${base}/room/room.bin?v=23bd9c486-1797329712`)).blob());
  // `world` is true for a file beside the index, or the URL of one (the portal's /park/world.bin, kept once).
  if (index.world) {
    const url = over.world || (typeof index.world === 'string' ? new URL(index.world, `${base}/`).href : `${base}/park/world.bin?v=23bd9c486-1797329712`);
    map.set('park/world.bin', async () => (await fetch(url)).blob());
  }
  if (index.team) map.set('team.txt', async () => new Blob([index.team.join('\n')]));
  return map;
}

/// What a folder holds: species by dex, with names, from the index's listing.
export function species(folder) {
  const out = new Map();
  for (const path of folder.keys()) {
    const m = path.match(/^pokemon\/0*(\d+)(?:-([^/]+))?\/([^/]+)$/);
    if (!m) continue;
    const dex = Number(m[1]);
    if (!dex || dex > 65535) continue;
    const s = out.get(dex) || { dex, name: (m[2] || '').toUpperCase().slice(0, 15), files: new Map() };
    s.files.set(m[3], folder.get(path));
    out.set(dex, s);
  }
  return out;
}
