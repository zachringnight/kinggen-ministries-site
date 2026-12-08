/** Delay for the Nth sibling in a staggered group, capped so long lists never lag. Server-safe. */
export function stagger(index: number, step = 70, cap = 400): number {
  return Math.min(index * step, cap);
}
