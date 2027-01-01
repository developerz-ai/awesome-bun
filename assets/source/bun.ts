// A steamed bun with a pleated, twisted top, on a round bamboo steamer base. Z up, metres (scaled up: 1 unit = 10 cm).
import { defineAsset, hex, lathe, merge, sweep, type Mesh, type Vec3 } from '@developerz.ai/ts23d';
const dough = hex('#f6e7cf'), fold = hex('#ecd3b0'), blush = hex('#f2b8a0'), bamboo = hex('#c98f4e'), dark = hex('#8a5a2b');
const TAU = Math.PI * 2;
/** Radius of the bun at height t (0 bottom, 1 top). */
const R = (t: number) => 1.02 * Math.pow(Math.sin(Math.PI * Math.min(0.5 + 0.5 * t, 0.985)), 0.62) * (t < 0.3 ? 0.8 + 0.2 * Math.sin((t / 0.3) * Math.PI / 2) : 1);
const Z0 = 0.34, H = 1.16;
export const bao = defineAsset({
  name: 'bao', kind: 'prop', budget: { triangles: [60000, 30000, 12000] },
  build(ctx) {
    const seg = [96, 48, 24][ctx.lod]!;
    const ring = (z0: number, z1: number, r0: number, r1: number, color: any) => lathe({ profile: [[r0, z0], [r1, z0], [r1, z1], [r0, z1], [r0, z0]] as any, segments: seg, color, at: [0, 0, 0] });
    ctx.part('steamer', merge([ring(0, 0.3, 1.16, 1.3, bamboo), ring(0.05, 0.1, 1.29, 1.335, dark), ring(0.2, 0.25, 1.29, 1.335, dark), lathe({ profile: [[0, 0.2], [1.17, 0.2], [1.17, 0.27], [0, 0.27]] as any, segments: seg, color: dark, at: [0, 0, 0] })]));
    const n = [40, 20, 10][ctx.lod]!;
    const prof = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [i === n ? 0 : Math.max(0.02, R(t)), Z0 - 0.08 + H * t]; });
    ctx.part('bun', lathe({ profile: [[0, Z0 - 0.08], ...prof] as any, segments: seg, color: dough, at: [0, 0, 0] }));
    const pleats: Mesh[] = [], K = 14, steps = [22, 12, 6][ctx.lod]!;
    for (let k = 0; k < K; k++) { const a0 = (k / K) * TAU; const path: Vec3[] = []; for (let s = 0; s <= steps; s++) { const u = s / steps, t = 0.42 + 0.56 * u, a = a0 + 1.15 * u * u, r = Math.max(0.05, R(t)) - 0.012; path.push([Math.cos(a) * r, Math.sin(a) * r, Z0 - 0.08 + H * t]); } pleats.push(sweep({ section: { radius: 0.062, segments: [10, 8, 6][ctx.lod]! }, path, scale: path.map((_, s) => 0.04 + 1.15 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.02 + (s / steps) * 0.8)), 0.8)), color: k % 7 === 0 ? blush : fold } as any)); }
    ctx.part('pleats', merge(pleats));
    ctx.part('knot', lathe({ profile: [[0, Z0 + H - 0.2], [0.17, Z0 + H - 0.16], [0.2, Z0 + H - 0.09], [0.13, Z0 + H - 0.02], [0.05, Z0 + H + 0.05], [0, Z0 + H + 0.06]] as any, segments: seg, color: fold, at: [0, 0, 0] }));
  },
});
