// 開場畫面：天剛亮的耶利哥。點一下，角聲響起，城牆塌陷，後面的地方露出來；章節清單出現時，書名移到上方
import { tweenEnv, T, rig, camera, view, tween, wait, bg, onUpdate, lerp, flash, lampA, abortAll, NOISE } from './engine.js';
import { stage, shared, GLYPH, makeTerrain, place } from './world.js';
import { newCanvas } from './art.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P, VOID, begin, plant, skyline, sunTo } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { jerichoWall } from './cities.js';
import { priests, blow } from './camp.js';
import { placeNamed } from './places.js';

const TITLE = BOOK.name, { uTime } = shared, BOUNDS = [-9, 9, -3, 4];
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: 0, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ── 書名的格子：每一格知道自己上下左右有沒有鄰居 ──
function cells({ gap = 1.7, vertical = false } = {}) {
  const gs = [...TITLE].map(c => GLYPH[c]), W = 11, H = 11, m = gs.length - 1, out = [];
  gs.forEach((g, n) => { const ox = vertical ? 0 : (n - m / 2) * (W + gap), oy = vertical ? (m / 2 - n) * (H + gap) : 0, has = (i, j) => g[j]?.[i] === '#';
    g.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') out.push({ n, i, j, x: ox + i - (W - 1) / 2, y: oy + (H - 1) / 2 - j, l: has(i - 1, j), r: has(i + 1, j), u: has(i, j - 1), d: has(i, j + 1), dr: has(i + 1, j + 1) && !has(i + 1, j) && !has(i, j + 1), dl: has(i - 1, j + 1) && !has(i - 1, j) && !has(i, j + 1) }); })); });
  const count = gs.length, span = (size) => size * count + gap * (count - 1); out.w = vertical ? W : span(W); out.h = vertical ? span(H) : H; return out;
}
// ═════════ 天剛亮的耶利哥 ═════════
const TEXEL = 7; // 書名每一格畫成幾個像素
function titleTexture() { // 每一格是一塊發亮的方磚；紅 = 有磚，綠 = 磚的明暗，藍 = 從左到右亮起來的次序
  const grid = cells({ gap: 1.6 }), pad = 3, w = Math.ceil((grid.w + pad * 2) * TEXEL), h = Math.ceil((grid.h + pad * 2) * TEXEL), canvas = newCanvas(w, h), pen = canvas.getContext('2d');
  for (const cell of grid) { const x = Math.round((cell.x + grid.w / 2 + pad) * TEXEL - TEXEL / 2), y = Math.round((grid.h / 2 - cell.y + pad) * TEXEL - TEXEL / 2), order = Math.round((cell.x + grid.w / 2) / grid.w * 200 + 20);
    for (let j = 0; j < TEXEL; j++) for (let i = 0; i < TEXEL; i++) { const edge = j === 0 || i === 0 ? 255 : j === TEXEL - 1 || i === TEXEL - 1 ? 96 : 176; pen.fillStyle = `rgb(255,${edge},${order})`; pen.fillRect(x + i, y + j, 1, 1); } }
  const texture = new T.CanvasTexture(canvas); texture.magFilter = texture.minFilter = T.NearestFilter; texture.generateMipmaps = false; return { texture, w, h };
}
let titleArt;
const DAYBREAK = { ...VOID, chaos: 0, top: '#1c2a66', mid: '#7c5c94', bot: '#ffb078', fog: '#a87c88', hemi: '#d4c4ec', ground: '#4a3c4c', key: '#ffc490', hemiI: 0.95, keyI: 1.5, bloom: 0.6, vig: 0.5, dof: 0.12, refl: 0, spark: 0.4, rays: 0.1, stars: 0.6, fogN: 30, fogF: 130, glow: '#ffd9a0', keyX: -7, keyY: 8, keyZ: 7 };
const MORNING = { top: '#4c84c8', mid: '#f0c09c', bot: '#ffe6a8', fog: '#ecccac', hemi: '#fff0dc', key: '#ffe0a8', hemiI: 1.25, keyI: 2.1, stars: 0 };
export function openingScene() {
  start(); const tall = view.portrait; titleArt ||= titleTexture();
  begin(DAYBREAK, { pitch: 7 }); place.cur = placeNamed('jericho'); setMood('hold');
  const terrain = makeTerrain({ x0: -30, w: 60, z0: -26, d: 50, h: () => 0.75, green: 0 }); for (let x = -30; x < 30; x += 1.6) for (let z = -25; z < 23; z += 1.6) terrain.paint(x, z, 2.4, z > -4 ? 0.3 + R() * 0.35 : 0.6 + R() * 0.4);
  skyline(6, true, 0.8); plant([[-13, -4.4, 'palm'], [14.6, -4, 'palm'], [-17, -9, 'palm', 1.2], [19, -10, 'palm', 1.2]]);
  const wall = jerichoWall(-1.2, { z: -7, rahab: tall ? 5.2 : 10.4 }), horns = priests(tall ? 4 : 6, tall ? -3.6 : -6.8, { spacing: 1.15, z: -0.6, horns: true }); horns.forEach(person => person.face('up'));
  spawn(tall ? 2.4 : 2.6, 1, { bounds: BOUNDS }); face('up'); input.lock = true; cam({ half: tall ? 5.6 : 10.4, dist: 9, pitch: 8, up: tall ? 4.6 : 2.9 });
  // 書名：擺在城牆上面的天空，大小和高度跟著畫面算
  const width = 13, height = width * titleArt.h / titleArt.w, depth = -15, uniforms = { map: { value: titleArt.texture }, uTime, lit: { value: 0 }, day: { value: 0 }, texels: { value: new T.Vector2(titleArt.w, titleArt.h) } };
  const title = new T.Mesh(new T.PlaneGeometry(width, height), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform sampler2D map;uniform float uTime,lit,day;uniform vec2 texels;${NOISE}
    void main(){vec2 cell=(floor(vUv*texels)+.5)/texels;vec4 brick=texture2D(map,cell);if(brick.a<.5){float rim=0.;for(int i=0;i<8;i++){float a=float(i)*.785;rim=max(rim,texture2D(map,cell+vec2(cos(a),sin(a))*3.2/texels).a);}if(rim<.5||lit<.95)discard;gl_FragColor=vec4(.10,.05,.09,.86);return;}
    float turn=clamp(lit*1.5-brick.b*.62,0.,1.);if(turn<=0.)discard;float grain=vn(floor(cell*texels/7.)*1.7+3.);vec3 stone=mix(vec3(.86,.62,.42),vec3(1.,.93,.76),clamp(cell.y*.9+(grain-.5)*.7,0.,1.));float gleam=smoothstep(.12,0.,abs(fract(cell.x*.5+cell.y*.12-uTime*.05)-.5));vec3 c=stone*(.60+brick.g*.60)*(1.+day*.10);c+=vec3(1.,.85,.55)*(gleam*.16+(1.-turn)*1.2);gl_FragColor=vec4(c,turn);}` }));
  const top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, battlement = spot(Math.max(...wall.pieces.filter(piece => piece.name.startsWith('jwall')).map(piece => piece.mesh.position.y + piece.h)), -7).py, sky = (battlement - top - 14) * 17 / 14; // 扁的畫面城牆上方的天空不高，書名照天空的高度縮小（圖上下各留 3 格，字占 17 格裡的 11 格）
  const want = tall ? view.w * 0.86 : Math.min(view.w * 0.46, sky * width / height), scale = want / (spot(11, depth).u * width), goalY = top + (tall ? view.h * 0.15 : height * want / width / 2 + 10); title.position.set(0, 11, depth); title.scale.setScalar(scale); title.renderOrder = 6; stage.add(title);
  for (let i = 0; i < 30; i++) { const now = spot(title.position.y, depth); title.position.y += (now.py - goalY) / now.u; }
  onUpdate(dt => { lampA.position.set(wall.window.x, 5.6, -4.6); lampA.color.set('#ffb060'); lampA.distance = 9; lampA.intensity = 16 * uniforms.lit.value; if (R() < dt * 4) P().emit({ x: (R() - 0.5) * 14, y: 0.9, z: -4 + R() * 4, vy: 0.3, life: 4, size: 0.045, color: '#ffd8a0', bright: 1.2, sw: 0.4 }); });
  dawn(1.4); bg((async () => { await wait(0.8); play('light'); await tween(2.2, t => uniforms.lit.value = t, t => t); })());
  let opened = false;
  const wallsFall = () => { if (opened) return; opened = true; blow(horns, { loud: true }); bg(wall.fall(3)); bg(tweenEnv(MORNING, 3.4)); bg(sunTo(view.portrait ? 0.16 : -0.02, view.portrait ? 0.04 : 0.02, 3.4, 1)); bg(tween(3, t => { uniforms.day.value = t; })); };
  return { wallsFall, enter: () => {
    if (uniforms.lit.value < 1) bg(tween(0.6, t => uniforms.lit.value = Math.max(uniforms.lit.value, t)));
    wallsFall(); return dock({ y: title.position.y, z: depth, w: width * scale, h: height * scale * (tall ? 1.5 : 2.6) }, 1.8);
  } };
}
