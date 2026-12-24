// 應許之地的立體地圖：旅人走在上面，念到哪一座城，就走到那裡，城裡亮起燈來
// 經緯度是真的；海岸、湖、河、山脈都照位置放，高低是誇張過的
import { Actor, G, Glows, P, P2, S, T, age, begin, bg, groundAt, input, later, lerp, makeCloud, makeTerrain, makeWater, me, onUpdate, play, rig, shared, snapCamera, spawn, stage, talk, toMarker, vnoise } from './kit.js';
import { isMerged, tellAll } from './narrate.js';
import { LANDSCAPE, PLACES, TRIBES } from './gazetteer.js';
import { place } from './world.js';
import { refl } from './engine.js';
import { newCanvas, rng } from './art.js';
import { distanceToSegment, mapPeaks, mapRivers } from './atlas.js';



import { placeNamed } from './places.js';


export const spot = (lon, lat) => [(lon - 35.25) * 24, (32 - lat) * 27]; // 經緯度 → 地圖上的位置
const X0 = -33, Z0 = -46, W = 66, D = 88;
const COAST = [[33, 30.2], [33, 31.1], [33.8, 31.08], [34.2, 31.3], [34.42, 31.55], [34.58, 31.8], [34.72, 32.05], [34.83, 32.4], [34.91, 32.64], [34.94, 32.83], [35.04, 32.83], [35.07, 32.95], [35.1, 33.1], [35.18, 33.29], [35.28, 33.42], [35.35, 33.58], [35.42, 33.75], [33, 33.8]];
const SALT_SEA = [[35.45, 31.75], [35.56, 31.76], [35.58, 31.5], [35.53, 31.28], [35.52, 31.1], [35.42, 31.1], [35.42, 31.35], [35.46, 31.5]], GALILEE = [[35.5, 32.84], [35.53, 32.9], [35.6, 32.93], [35.67, 32.88], [35.67, 32.78], [35.62, 32.69], [35.56, 32.7], [35.52, 32.76]];
const JORDAN = [[[35.63, 33.27], [35.61, 33.08], [35.62, 32.9]], [[35.57, 32.71], [35.54, 32.5], [35.57, 32.3], [35.53, 32.1], [35.55, 31.95], [35.54, 31.76]], [[35.9, 32.18], [35.75, 32.12], [35.55, 32.1]], [[35.95, 31.47], [35.75, 31.46], [35.57, 31.46]]].map(line => line.map(point => spot(...point)));
const RIDGES = [[[35.28, 32.34], [35.24, 31.95], 1.0, 2.6], [[35.24, 31.95], [35.1, 31.4], 1.15, 2.4], [[35, 32.74], [35.12, 32.58], 0.8, 1], [[35.4, 32.98], [35.36, 33.1], 1.2, 2.6], [[35.76, 32.4], [35.78, 31.95], 1.1, 2], [[35.78, 31.8], [35.76, 31.1], 0.95, 2], [[35.86, 33.42], [35.9, 33.46], 3, 1.8], [[35.62, 33.5], [35.75, 33.7], 1.8, 1.6], [[36, 33], [36, 32.85], 0.7, 1.8], [[34.95, 30.95], [34.75, 30.7], 0.9, 1.8]].map(([a, b, height, width]) => [spot(...a), spot(...b), height, width]);
let WATER; // 先把海和湖畫成一張圖，再逐格取樣
function waterMask() {
  if (WATER) return WATER; const S6 = 6, canvas = newCanvas(W * S6, D * S6), pen = canvas.getContext('2d', { willReadFrequently: true }); pen.fillStyle = '#fff'; pen.fillRect(0, 0, W * S6, D * S6); pen.fillStyle = '#000';
  for (const shape of [COAST, SALT_SEA, GALILEE]) { pen.beginPath(); shape.forEach((point, index) => { const [x, z] = spot(...point); pen[index ? 'lineTo' : 'moveTo']((x - X0) * S6, (z - Z0) * S6); }); pen.fill(); }
  const data = pen.getImageData(0, 0, W * S6, D * S6).data; WATER = new Float32Array(W * D); for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) { let sum = 0; for (let b = 1; b < S6; b += 2) for (let a = 1; a < S6; a += 2) sum += data[((j * S6 + b) * W * S6 + i * S6 + a) * 4]; WATER[j * W + i] = sum / (255 * 9); } return WATER;
}
const nearRiver = (x, z) => { let best = 99; for (const line of JORDAN) for (let i = 0; i < line.length - 1; i++) best = Math.min(best, distanceToSegment(x, z, line[i], line[i + 1])); return best; };
const height = (x, z) => { const i = Math.floor(x - X0), j = Math.floor(z - Z0); if (i < 0 || j < 0 || i >= W || j >= D || waterMask()[j * W + i] < 0.5) return -2; let rise = 0; for (const [a, b, top, width] of RIDGES) { const away = distanceToSegment(x, z, a, b); rise = Math.max(rise, top * 1.55 * Math.exp(-away * away / (width * width)) * (0.72 + vnoise(x * 0.5, z * 0.5) * 0.5)); } if (nearRiver(x, z) < 1.2) rise = 0; return (z > 15 ? 0.5 : 0.75) + (rise > 0.2 ? rise : 0); };

export const MAP_DAY = { top: '#3f86cc', mid: '#9cc8dc', bot: '#f4ecc8', fog: '#d4dcc4', deep: '#1c5c94', shallow: '#5cb8c8', hemi: '#fff4e0', ground: '#7a7458', key: '#fff0c8', hemiI: 1.25, keyI: 2.1, bloom: 0.5, vig: 0.45, stars: 0, rays: 0 };
export const MAP_EVENING = { ...MAP_DAY, top: '#34407c', mid: '#a8788c', bot: '#ffb884', fog: '#b08c88', deep: '#1c3468', shallow: '#7878a8', hemi: '#ffdcc8', key: '#ffb880', hemiI: 1.02, keyI: 1.5, bloom: 0.62 };
export const MAP_NIGHT = { ...MAP_DAY, top: '#0e1640', mid: '#22306c', bot: '#54588c', fog: '#2c3a70', deep: '#081a3c', shallow: '#28508c', hemi: '#a4b4f0', key: '#b4c4ff', hemiI: 0.95, keyI: 1.1, bloom: 0.75 };

// 搭起地圖。from 是旅人站的地方（地名或經緯度）
export function openMap(sky = MAP_DAY, { from = '示羅', half, pitch = 39 } = {}) {
  begin({ ...sky, refl: 0, foam: 0.4, fogN: 90, fogF: 420, dof: 0.1 }, { pitch, up: 0.3, half: half ?? (P2() ? 5.6 : 9.2), dist: 21 }, true); place.cur = placeNamed('landmap');
  const terrain = makeTerrain({ x0: X0, w: W, z0: Z0, d: D, h: height, green: 0, sandTo: 0.62 }); for (let x = X0; x < X0 + W; x += 1.5) for (let z = Z0; z < Z0 + D; z += 1.5) { const dry = (z > 12 ? (z - 12) * 0.05 : 0) + (x > 2 && x < 6 && z > 2 ? 0.7 : 0) + (x > 20 ? 0.3 : 0); terrain.paint(x, z, 2.2, 0.55 + vnoise(x * 0.3 + 2, z * 0.3) * 0.75 - dry + (nearRiver(x, z) < 1.6 ? 0.5 : 0)); }
  const water = makeWater({ heightTex: terrain.htex, hBox: terrain.hBox, size: 640, z: 0 }); water.u.foam.value = 0.4; refl.on = false; mapRivers(JORDAN); mapPeaks(RIDGES.map(([a, b, top, width]) => [a, b, Math.max(1, top * 1.2), width]), 0.84);
  const random = rng(37); for (let i = 0; i < 64; i++) { const x = X0 + 6 + random() * (W - 10), z = Z0 + 4 + random() * (D - 24), y = groundAt(x, z); if (y < 0.7 || y > 1.4 || nearRiver(x, z) < 1 || [[1.6, 0], [-1.6, 0], [0, 1.6], [0, -1.6]].some(([dx, dz]) => groundAt(x + dx, z + dz) < 0.1)) continue; new Actor(`tree:${['olive', 'fig', 'pomegranate', 'olive', 'palm'][i % 5]}:${1 + i % 6}`, x, z, { scale: 0.32, shadow: false }); }
  for (let i = 0; i < 26; i++) { const q = i < 9 ? [lerp(X0 + 20, X0 + W, i / 8), Z0 - random() * 2] : i < 18 ? [X0 + W + random() * 2, lerp(Z0, Z0 + D, (i - 9) / 8)] : [lerp(X0, X0 + W, (i - 18) / 7), Z0 + D + random() * 2], cloud = makeCloud(1 + i % 4, q[0], 1.6 + random(), q[1], 1 + random() * 0.5, 0.94), x = cloud.position.x; onUpdate(() => { cloud.position.x = x + Math.sin(G.time * 0.14 + i) * 0.8; }); }
  const map = { glows: new Glows(3600), lit: new Map(), terrain, skipped: new Set() }, [x, z] = where(from); spawn(x, z + 0.8, { bounds: [X0 + 3, X0 + W - 3, Z0 + 5, Z0 + D - 5] }); me.free = true; me.speed = 7.2; rig.shiftX = 0; snapCamera(); return map;
}
const where = target => spot(...(typeof target === 'string' ? PLACES[target] : target));
// 請旅人自己走到一個地方
export async function walkToPlace(target, text, colour = '#ffe2a0') { const [x, z] = where(target); input.lock = false; me.auto = null; await toMarker(x, z + 0.5, text, { color: colour, r: 1.5 }); input.lock = true; }
// 帶旅人過去（念名單的時候）
export function leadTo(target, offset = 0.95) { const [x, z] = where(target); me.auto = { x, z: z + offset }; return [x, z]; }

// 一座城：亮燈、名牌、小小的房子
export function lightCity(map, name, { colour = '#ffe2a0', art = 'town', seconds = 3.6, at = PLACES[name], lead = true, tag = true, quiet = false } = {}) {
  if (!at) return; const key = name + at.join(), [x, z] = spot(...at); if (lead) leadTo(at); if (map.lit.has(key)) { if (tag) showTag(map.lit.get(key), seconds); if (!quiet) play('star'); return; }
  const y = Math.max(0.05, groundAt(x, z)); map.glows.light(x, z + 0.1, colour, G.time, 1.15); if (art && !LANDSCAPE.has(name)) { const house = new Actor(art, x, z - 0.05, { scale: 0.62, birth: 0.001, shadow: false, edge: colour }); bg(house.birth(0.7)); }
  if (!quiet) play('star'); P().burst(8, (index, random) => ({ x, y: y + 0.3, z, vx: (random() - 0.5) * 2, vy: 1 + random() * 1.4, vz: (random() - 0.5) * 1.4, drag: 1.5, life: 1, size: 0.06, color: colour, bright: 1.5 }));
  const label = talk(name, position => position.set(x, y + 1.35, z)); label.e.style.borderColor = colour; label.e.style.fontSize = '15px'; map.lit.set(key, label); if (tag) showTag(label, seconds);
}
function showTag(label, seconds) { label.on = true; const id = label.turn = (label.turn || 0) + 1; later(seconds, () => { if (label.turn === id) label.on = false; }); }
// 境界：從上一個點走到下一個點的一串光
export function border(map, points, colour, seconds = 1.6) { const spots = points.map(where); for (let i = 0; i < spots.length - 1; i++) map.glows.path(spots[i], spots[i + 1], colour, G.time + i * seconds, seconds, { bend: 0.03, step: 0.42 }); }
// 一格一格的顏色鋪在地上：邊上的格子比較濃，看得出界線
const TILE = 0.5;
function mosaic(tiles, colour) {
  const position = [], corner = [], start = [], rim = [], index = [], half = TILE / 2; tiles.forEach(([x, z, delay, edge], n) => { const y = groundAt(x, z) + 0.06; for (const [a, b] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) { position.push(x + a * half, y, z + b * half); corner.push(a, b); start.push(G.time + delay); rim.push(edge); } index.push(n * 4, n * 4 + 1, n * 4 + 2, n * 4, n * 4 + 2, n * 4 + 3); });
  const geometry = new T.BufferGeometry(); [['position', position, 3], ['corner', corner, 2], ['start', start, 1], ['rim', rim, 1]].forEach(([name, values, size]) => geometry.setAttribute(name, new T.Float32BufferAttribute(values, size))); geometry.setIndex(index);
  const material = new T.ShaderMaterial({ uniforms: { uTime: shared.uTime, colour: { value: new T.Color(colour) } }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, vertexShader: 'attribute vec2 corner;attribute float start,rim;uniform float uTime;varying vec2 q;varying float age,edge;void main(){q=corner;edge=rim;age=uTime-start;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 q;varying float age,edge;uniform vec3 colour;void main(){if(age<0.)discard;float grow=clamp(age*3.,0.,1.);if(max(abs(q.x),abs(q.y))>grow*.94)discard;float flash=exp(-age*2.4);gl_FragColor=vec4(mix(colour*.92,vec3(1.),flash*.7),mix(.40,.86,edge)+flash*.3);}' });
  material.uniforms.uTime = shared.uTime; const mesh = new T.Mesh(geometry, material); mesh.renderOrder = 0.6; mesh.frustumCulled = false; stage.add(mesh);
}
// 一個支派的地：一格一格亮起來
export function fillTribe(map, name, { seconds = 3, lead = true, label = true, quiet = false } = {}) {
  const { colour, heart, edge } = TRIBES[name], shape = edge.map(point => spot(...point)), centre = spot(...heart), xs = shape.map(p => p[0]), zs = shape.map(p => p[1]); if (!quiet) play('rise');
  const inside = (x, z) => { let odd = false; for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) { const [ax, az] = shape[i], [bx, bz] = shape[j]; if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) odd = !odd; } return odd; };
  const tiles = []; for (let x = Math.floor(Math.min(...xs)) + TILE / 2; x < Math.max(...xs); x += TILE) for (let z = Math.floor(Math.min(...zs)) + TILE / 2; z < Math.max(...zs); z += TILE) { if (!inside(x, z) || groundAt(x, z) < 0.1) continue; const rim = [[TILE, 0], [-TILE, 0], [0, TILE], [0, -TILE]].some(([dx, dz]) => !inside(x + dx, z + dz)); tiles.push([x, z, Math.hypot(x - centre[0], z - centre[1]) / 13 * seconds, rim ? 1 : 0]); } mosaic(tiles, colour);
  if (lead) leadTo(heart); if (label) nameTribe(map, name);
}
export function nameTribe(map, name, seconds = 5) { const { colour, heart } = TRIBES[name], [x, z] = spot(...heart), label = talk(name.replace(/（.*）/, ''), position => position.set(x, groundAt(x, z) + 1.9, z)); Object.assign(label.e.style, { borderColor: colour, fontSize: '21px', padding: '3px 14px' }); showTag(label, seconds); return label; }

// ── 念一段有地名的經文：自動認出地名，念到就亮 ──
const NAMES = Object.keys(PLACES).sort((a, b) => b.length - a.length);
function placesIn(verse, except) { // 由左到右，每個位置先試最長的名字
  const found = []; for (let index = 0; index < verse.length;) { const name = NAMES.find(item => verse.startsWith(item, index)); if (name) { const outside = verse[index + name.length] === '‧' || verse[index - 1] === '‧'; if (!except.has(name) && !outside && !found.some(item => item.name === name)) found.push({ name, index }); index += name.length; } else index++; } return found;
}
// options.border：把念到的地方依次連成境界；moves：同名的城在別的地方 { 夏瑣: [經, 緯] 或 null 不標 }；cues：另外加的動作
export function readPlaces(map, from, to, { colour = '#ffe2a0', art = 'town', border: draw = false, moves = {}, cues = {}, hold = 0.7, last = 1.6, seconds = 3.6, except = [], onCity } = {}) {
  let previous = null; const skip = new Set([...except, ...Object.keys(moves).filter(name => moves[name] === null)]);
  return tellAll(from, to, {}, { hold, last, every: number => {
    if (isMerged(number)) return {}; const verse = S.ch.verses[number - 1].replaceAll('|', '').replaceAll('\u3000', ''), actions = {}, queue = {};
    placesIn(verse, skip).forEach(({ name, index }) => { (queue[phraseStart(number, index)] ||= []).push(name); });
    Object.values(queue).forEach(names => { actions['#' + phraseStart(number, S.ch.verses[number - 1].replaceAll('|', '').replaceAll('\u3000', '').indexOf(names[0]))] = () => names.forEach((name, order) => later(order * 0.75, () => { const at = moves[name] || PLACES[name]; lightCity(map, name, { colour, art: typeof art === 'function' ? art(name) : art, at, seconds }); if (draw && previous) border(map, [previous, at], colour, 1.1); previous = at; onCity?.(name, number); })); });
    return joinCues(actions, cues[number]);
  } });
}
function phraseStart(number, position) { let start = 0; for (const phrase of S.ch.verses[number - 1].split('|')) { const length = phrase.replaceAll('\u3000', '').length; if (position < start + length) return start; start += length; } return start; }
const joinCues = (first, second = {}) => { const out = { ...first }; for (const [clue, action] of Object.entries(second)) { const earlier = out[clue]; out[clue] = earlier ? () => { earlier(); return action(); } : action; } return out; };
// 拈鬮：天上出現罐子，掉出一個鬮來
export function castLot(map, name, order) { play('chime'); const { heart } = TRIBES[name], [x, z] = spot(...heart); P().burst(26, (index, random) => ({ x, y: 4.6 - index * 0.13, z, vx: (random() - 0.5) * 0.5, vy: -1.2, vz: 0, life: 1.2, size: 0.1, color: TRIBES[name].colour, bright: 1.6 })); if (order) age('第', order, '鬮'); }
