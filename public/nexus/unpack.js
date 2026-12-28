// Reads vayu.json and mini.json, written by scripts/pack.mjs. The data is text in a JSON file, because some hosts do not
// serve model files to every visitor. Gives each part as plain positions, normals and an index, 1 = 100 mm.
export async function unpack(answer, progress = () => {}) {
  answer = await answer; if (!answer.ok) throw new Error(`${answer.url}: ${answer.status}`);
  const reader = answer.body.getReader(), pieces = []; let got = 0;
  for (let r; !(r = await reader.read()).done;) { pieces.push(r.value); progress(got += r.value.length); }
  const { parts, data } = JSON.parse(await new Blob(pieces).text());
  const packed = new Blob([Uint8Array.from(atob(data), (c) => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip')), b = new Uint8Array(await new Response(packed).arrayBuffer());
  const V = parts.reduce((s, p) => s + p[1] * 3, 0), I = parts.reduce((s, p) => s + p[2], 0), hi = V, n = 2 * V, ilo = 3 * V, ihi = ilo + I;
  let v = 0, i = 0;
  return parts.map(([name, count, length]) => {
    const position = new Float32Array(count * 3), normal = new Float32Array(count * 3), index = new Uint16Array(length);
    for (let d = 0; d < 3; d++) for (let k = 0, at = 0, turn = 0; k < count; k++, v++) { const z = b[v] | b[hi + v] << 8; at = (at + ((z >>> 1) ^ -(z & 1))) << 16 >> 16; position[k * 3 + d] = at * 0.0005; turn = (turn + b[n + v]) << 24 >> 24; normal[k * 3 + d] = turn / 127; }
    for (let k = 0, top = 0; k < length; k++, i++) { const at = top - (b[ilo + i] | b[ihi + i] << 8); index[k] = at; if (at === top) top++; }
    return { name, position, normal, index };
  });
}
