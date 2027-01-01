/**
 * Deterministic shuffle for task items. The order depends only on the items, so the
 * server and the client render the same list: `Math.random()` in an initial state
 * caused a hydration mismatch in every room with a timeline task.
 *
 * Never returns the input order (when another one exists), because the input is the
 * correct answer and the task would start solved.
 */
export function seededShuffle(items: string[]): string[] {
  // FNV-1a over the items → 32-bit seed
  let seed = 0x811c9dc5;
  for (const ch of items.join('\u0000')) {
    seed = Math.imul(seed ^ ch.codePointAt(0)!, 0x01000193) >>> 0;
  }
  // mulberry32
  const next = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  const unchanged = result.every((item, i) => item === items[i]);
  return unchanged && result.length > 1 ? [...result.slice(1), result[0]] : result;
}
