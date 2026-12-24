// 耶利哥的城牆：一段一段站在路的後面，會塌陷；喇合的家那一段留著
import { Actor, G, P, R, bg, dustUp, later, onUpdate, play, rig, tween } from './kit.js';

// centre 是城門的位置。wall.fall() 塌陷；wall.rahab 是喇合家那一段（window 是窗戶的位置）
export function jerichoWall(centre, { z = -5.2, rahab = 13.4, cord = 'cord', gate = 'shut', fallen = false, spread = 4 } = {}) {
  const pieces = [], add = (name, x, depth = z, options = {}) => { const piece = new Actor(name, x, depth, { sink: 0.2, ...options }); piece.homeX = x; pieces.push(piece); return piece; };
  const door = add('jgate:' + gate, centre, z + 0.2); for (let i = 1; i <= spread; i++) { [-1, 1].forEach(side => { const x = centre + side * (3.9 + i * 6.8 - 3.2); add('jwall:' + (1 + (i + (side > 0 ? 2 : 0)) % 4), x); if (i % 2 === 1 && Math.abs(x + side * 3.4 - centre - rahab) > 2.6) add('jtower:' + (1 + i % 3), x + side * 3.4, z + 0.3); }); }
  const house = new Actor('jhouse:' + cord, centre + rahab, z + 0.1, { sink: 0.2 }), rubble = pieces.filter(piece => piece.name.startsWith('jwall') || piece.name.startsWith('jgate')).map((piece, index) => { const heap = new Actor('rubble:' + (1 + index % 4), piece.homeX, z + 0.5, { birth: fallen ? 1 : 0.001 }); heap.mesh.visible = fallen; return heap; }); if (fallen) pieces.forEach(piece => { piece.mesh.visible = false; });
  const wall = { pieces, door, house, rubble, window: { x: centre + rahab, y: 6.6, z: z + 0.4 } };
  wall.open = () => door.setArt('jgate:open'); wall.shut = () => { door.setArt('jgate:shut'); play('thud'); };
  // 塌陷：從號角那一邊開始，一段接一段往下沉
  wall.fall = (seconds = 4) => { play('rumble'); play('thunder'); bg(tween(seconds + 1.5, t => { rig.shake = 0.55 * Math.sin(Math.min(1, t * 1.1) * Math.PI); }));
    pieces.forEach((piece, index) => { const delay = Math.abs(piece.homeX - centre) * 0.05 + R() * 0.3; later(delay, () => { play('crack'); bg(tween(seconds * 0.6, t => { piece.mesh.position.y = 0.75 - t * t * (piece.h + 0.4); piece.mesh.position.x = piece.homeX + Math.sin(t * 40 + index) * 0.07 * (1 - t); if (R() < 0.5) P().emit({ x: piece.homeX + (R() - 0.5) * 7, y: 0.8 + R() * 3 * (1 - t), z: piece.p.z + 0.8, vx: (R() - 0.5) * 2, vy: 1 + R() * 1.6, g: 1.4, life: 2.4, size: 0.14 + R() * 0.1, color: ['#c8a888', '#a88868', '#e0c8a4'][index % 3], bright: 0.85, solid: 0.7 }); }, t => t).then(() => { piece.mesh.visible = false; })); }); });
    rubble.forEach((heap, index) => later(seconds * 0.35 + index * 0.12, () => { heap.mesh.visible = true; bg(heap.birth(0.8)); dustUp(heap.p.x, 6, 26); })); return tween(seconds + 1, () => { }); };
  return wall;
}
// 城裡升起的煙：遠遠的，不靠近看
export const smoke = (x, y, z, { strength = 1, wide = 2, pale = false } = {}) => { const plume = { k: strength }; onUpdate(dt => { if (R() < dt * 26 * plume.k) P().emit({ x: x + (R() - 0.5) * wide, y: y + R() * 0.6, z, vx: 0.4 + R() * 0.5 + Math.sin(G.time * 0.4) * 0.2, vy: 1.1 + R() * 0.8, life: 5, size: 0.2 + R() * 0.16, color: pale ? ['#d8d0c8', '#efe8dc', '#c8c0ba'][Math.floor(R() * 3)] : R() < 0.12 ? '#e88850' : ['#4c4448', '#6a6064', '#584e54'][Math.floor(R() * 3)], bright: pale ? 0.85 : 0.62, solid: 0.8, sw: 0.5 }); }); return plume; };
