// The files the browser walker is given, read from a base URL with an
// index.json beside it (`pw-graphics web-maths`) or from a folder the visitor
// picks. The page carries no code that draws or packs a Pokemon: every species
// is drawn from `maths.store` by the walker's own WebAssembly
// (`software/pw-pet-wasm/src/maths.rs`, the code the board's dex store is made
// with). A folder of your own holds a store written by `pw-graphics web`
// (`dex.store`, local real art) or `pw-graphics web-maths` (`maths.store`):
//
//   maths.store                         every species' shapes and keyframes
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

export async function folderFromUrl(base) {
  const res = await fetch(`${base}/index.json?v=831f42919-1796767379`);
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
  if (index.store) map.set('dex.store', async () => (await fetch(`${base}/dex.store?v=831f42919-1796767379`)).blob());
  // `maths` is true for a store beside the index, or the URL of one (the portal's /wasm/maths.store, kept once).
  if (index.maths) {
    const url = typeof index.maths === 'string' ? new URL(index.maths, `${base}/`).href : `${base}/maths.store?v=831f42919-1796767379`;
    map.set('maths.store', async () => (await fetch(url)).blob());
  }
  if (index.room) map.set('room/room.bin', async () => (await fetch(`${base}/room/room.bin?v=831f42919-1796767379`)).blob());
  if (index.world) map.set('park/world.bin', async () => (await fetch(`${base}/park/world.bin?v=831f42919-1796767379`)).blob());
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
