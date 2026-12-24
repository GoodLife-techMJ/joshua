// 營地和抬約櫃的隊伍
import { Actor, DAY, DUSK2, G, NIGHT2, carry, clamp, env, field, fire, glow, groundAt, onUpdate, people, play, refs, tween, until } from './kit.js';
import { faceEveryone } from './troupe.js';



// ── 天色 ──
export const VALLEY_DAY = { ...DAY, top: '#4a94d4', mid: '#cfe0c8', bot: '#fff0c0', fog: '#dce0bc' };
export const DRY_DAY = { ...DAY, top: '#5290c8', mid: '#e4cca0', bot: '#ffe2ac', fog: '#dcc49c' };
export const EARLY = { ...DAY, top: '#5878c0', mid: '#f0b8a0', bot: '#ffe0a8', fog: '#e8c4b0', key: '#ffd8a8', hemiI: 1.15, keyI: 1.7 };
export const LATE_DAY = { ...DAY, top: '#4878b4', mid: '#e8b48c', bot: '#ffcc8c', fog: '#dcb090', key: '#ffcc90', hemiI: 1.15, keyI: 1.8 };
export const SMOKY = { ...DUSK2, top: '#2c2840', mid: '#7c5058', bot: '#d88858', fog: '#8c6468', hemiI: 0.95, keyI: 1 };
export const CLEAR_NIGHT = { ...NIGHT2, stars: 1.1, hemiI: 1, keyI: 1 };

// 平地的場景：大部分的幕都從這裡開始
export const plain = (sky, { hill = 1.4, grass = 260, sun = [0.12, 0.32], width = 120, ...options } = {}) => { const ground = field({ ...sky }, { x0: -34, w: width, hill, n: grass, fl: 0.1, cr: 0.02, sun, ...options }); hideSunAtNight(); return ground; };
// 天黑到看得見星星的時候，日頭自己收起來；天亮再出來
function hideSunAtNight() { let wanted = 0, shown = -1; onUpdate(() => { const { sunOn } = refs.sky.u; if (sunOn.value !== shown) wanted = sunOn.value; shown = wanted * clamp((0.9 - env.stars) * 4, 0, 1); sunOn.value = shown; }); }
// 一排帳棚：positions 是 x；前後錯開
export const tents = (positions, { z = -4.6, scale = 0.94 } = {}) => positions.map((x, index) => new Actor('tent:' + (1 + index % 3), x, z - (index % 2) * 0.9, { scale }));
export function campfire(x, z = -1.8, strength = 1) { const flame = fire(x, z, groundAt(x, z) + 0.1, 0.9, strength); new Actor('ash', x, z, { shadow: false, sink: 0.1 }); glow(x, 2.4, z + 1.2, () => flame.k, { k: 20, dist: 13 }); return flame; }

export const joshuaAt = (x, z = -0.8, options = {}) => people([[options.old ? 'joshuaold' : 'joshua', x, z, options.garb || (options.old ? 'clay' : 'clay')]], { sp: 2.4, ...options })[0];
export const soldiers = (count, startX, { spacing = 1.05, z = -0.6, spread = 1.2, speed = 2.4, armed = true } = {}) => people(Array.from({ length: count }, (_, index) => [['man', 'youth', 'dan', 'gad', 'asher', 'man'][index % 6], startX + index * spacing, z - (index * 0.618 % 1) * spread, ['ochre', 'moss', 'clay', 'sky', 'teal', 'dim'][index % 6]]), { sp: speed }).map(person => { if (armed) person.spear = carry('spear', person, 0.42, 0.25, { scale: 0.84, sink: 0 }); return person; });
export const priests = (count, startX, { spacing = 1, z = -0.8, spread = 0.7, speed = 2.2, horns = false } = {}) => people(Array.from({ length: count }, (_, index) => [index % 2 ? 'priestb' : 'priest', startX + index * spacing, z - (index % 2) * spread, 'linen']), { sp: speed }).map(person => { if (horns) { person.horn = carry('shofar', person, 0.42, 1.02, { scale: 0.62, sink: 0 }); } return person; });

// ── 抬約櫃的祭司：四個人、兩根槓，整組一起走 ──
// ark.p 是約櫃的位置；ark.go(x) 走過去；ark.walking 一直往前走
export function arkBearers(x, z = -0.9, { speed = 1.5, faceLeft = false } = {}) {
  const group = { p: { x, z }, to: null, speed, faceLeft, lift: 0 }, ark = new Actor('covenantark', x, z, { shadow: true, sink: 0, scale: 0.92 }), offsets = [[-2.1, -0.34], [-2.1, 0.3], [2.1, -0.34], [2.1, 0.3]];
  const bearers = people(offsets.map(([dx, dz], index) => [index % 2 ? 'priestb' : 'priest', x + dx, z + dz, 'linen']), { sp: speed }); faceEveryone(bearers, 'side', faceLeft); group.bearers = bearers; group.ark = ark;
  onUpdate(dt => {
    const moving = group.to !== null; if (moving) { const gap = group.to - group.p.x, step = group.speed * dt; if (Math.abs(gap) <= step) { group.p.x = group.to; group.to = null; } else { group.p.x += Math.sign(gap) * step; group.faceLeft = gap < 0; } }
    bearers.forEach((bearer, index) => { const [dx, dz] = offsets[index]; bearer.to = null; bearer.p.x = group.p.x + dx; bearer.p.z = group.p.z + dz; bearer.look(group.pose || 'side', group.faceLeft); bearer.a.anim = moving; });
    const height = Math.max(0, bearers.reduce((sum, bearer) => sum + bearer.p.y, 0) / 4); ark.p.set(group.p.x, height + 0.74 + (moving ? Math.abs(Math.sin(G.time * 6.2)) * 0.03 : 0), group.p.z + 0.02);
  });
  group.go = target => { group.to = target; return until(() => group.to === null); }; group.stop = () => { group.to = null; }; return group;
}
// 羊角一起吹起來
export function blow(players, { loud = false } = {}) { play('horn'); players.forEach((player, index) => { const { horn } = player; if (!horn) return; const base = 1.02; tween(loud ? 3 : 1.8, t => { horn.dy = base + 0.34 * Math.sin(Math.min(1, t * 2.4) * Math.PI / 2) * (1 - Math.max(0, t - 0.8) * 5); }).catch(() => { }); }); }
export const meetingTent = (x, z = -6, scale = 1.1) => new Actor('meeting', x, z, { scale, sink: 0.1 });
export const eleazarAt = (x, z = -0.8) => people([['eleazar', x, z, 'fine']], { sp: 2 })[0];
// 罐子在 x；draw() 拿出一個鬮
export function lotJar(x, z = 0.2) { const jar = new Actor('lots', x, z, { scale: 1.1 }); jar.draw = (colour = '#ffe2a0') => { play('pop'); play('chime'); const lot = new Actor('lot', x, z + 0.06, { y: jar.p.y + 1, scale: 1.4, shadow: false, sink: 0, edge: colour }); tween(1.6, t => { lot.p.y = jar.p.y + 1 + Math.sin(Math.min(1, t * 1.3) * Math.PI / 2) * 1.4; lot.u.uBirth.value = Math.max(0.001, t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3); if (t === 1) lot.remove(); }, t => t).catch(() => { }); return lot; }; return jar; }
export const TRIBE_HEADS = [['reubenm', 'ochre'], ['simeon', 'clay'], ['judah', 'plum'], ['dan', 'moss'], ['naph', 'rose'], ['gad', 'ash'], ['asher', 'sun'], ['issa', 'teal'], ['zebu', 'wool'], ['ephraim', 'sky'], ['manasseh', 'clay'], ['benjamin', 'ochre']];
export const heads = (count, startX, { spacing = 1, z = -0.6, spread = 1, speed = 2.2, from = 0 } = {}) => people(Array.from({ length: count }, (_, index) => { const [kind, garb] = TRIBE_HEADS[(index + from) % 12]; return [kind, startX + index * spacing, z - (index % 2) * spread * 0.6, garb]; }), { sp: speed });
