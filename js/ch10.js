// 約書亞記第十章：五幕。五個王 → 終夜上去 → 日頭和月亮 → 瑪基大洞 → 南方的城（地圖）
import { Actor, DUSK2, P, P2, R, bg, dustUp, enter, fade, later, look, moonTo, onUpdate, people, plant, play, presence, rig, setMood, sunTo, title, toMarker, tween, tweenEnv, until, vanish } from './kit.js';
import { tell, tellAll } from './narrate.js';
import { faceEveryone, labelAt, nameTag, shiftEveryone, showName, tremble, walkTo } from './troupe.js';
import { MAP_EVENING, border, fillTribe, leadTo, openMap, readPlaces, walkToPlace } from './land.js';
import { CLEAR_NIGHT, DRY_DAY, LATE_DAY, SMOKY, VALLEY_DAY, campfire, joshuaAt, plain, soldiers, tents } from './camp.js';
import { DIM } from './stagecraft.js';

const FIVE = [['kingA', 'plum'], ['kingB', 'teal'], ['kingC', 'clay'], ['kingD', 'moss'], ['king', 'rose']], CITIES = ['耶路撒冷', '希伯崙', '耶末', '拉吉', '伊磯倫'];

// ═════════ 一　五個王 ═════════
async function fiveKings() {
  plain(LATE_DAY, { hill: 1.2, grass: 220, sun: [-0.14, 0.18] }); setMood('city'); new Actor('hilltown', 11, -7, { scale: 1.3, sink: 0.2 }); plant([[-8, -5.6, 'olive'], [24, -5.6, 'olive']]); const kings = people(FIVE.map(([kind, garb], index) => [kind, index ? 24 + index * 1.4 : 9, -0.7 + (index % 2) * 0.3, garb]), { sp: 3 }), runner = people([['youth', 11, -0.4, 'dim']], { sp: 4.4 })[0]; faceEveryone(kings, 'side', true); kings[0].face('glum'); runner.face('side', true);
  enter(-3, 2, -8, 36, 3.6); await title(1); await toMarker(4.6, 2, '走到耶路撒冷王那裡', { color: '#ffd8a0' }); look(10, [6, 10, 8.4], { turn: 'side' });
  await tellAll(1, 5, { 1: { '亞多尼‧洗德': () => { showName(nameTag(kings[0], '亞多尼‧洗德', 2.7), 3.4); play('low'); }, '立了和約': () => play('chime') }, 2: { '甚懼怕': () => { tremble([kings[0]], 0.06); play('low'); }, '大城': () => play('rise') }, 3: { '打發人': () => { kings[0].face('side'); bg(walkTo(runner, 40)); play('step'); } }, 4: { '攻打基遍': () => play('clang') }, 5: { '五個亞摩利王': () => { kings.slice(1).forEach((king, index) => bg(walkTo(king, 11 + index * 1.4, king.p.z, true))); play('step'); }, '耶路撒冷王': () => CITIES.forEach((city, index) => later(index * 0.9, () => { showName(nameTag(kings[index], city, 2.7), 1.6); play('star'); })), '安營': () => { faceEveryone(kings, 'side'); play('horn'); } } }, { last: 1.8 }); await fade(1, 1.5);
}

// ═════════ 二　終夜上去 ═════════
async function allNight() {
  plain(CLEAR_NIGHT, { hill: 0.4, grass: 240, sun: null }); setMood('night'); tents([-6, 24, 31]); plant([[-11, -5.8, 'palm'], [19, -6, 'palm', 1.1]]); campfire(6.4, -2.4); const joshua = joshuaAt(10.6, -0.8), messengers = people([['gibeona', 1, -0.5, 'dim'], ['gibeonb', -0.2, -0.9, 'ash']], { sp: 3.4 }), army = soldiers(7, 12.4, { spacing: 1, z: -0.5, spread: 1.3, speed: 2.8 }), light = presence(12, -3, 0.46, 9); joshua.face('side', true); faceEveryone(army, 'side', true); enter(-3, 2, -8, 32, 3.4); await title(2); await toMarker(4, 2, '走到約書亞的帳棚', { color: '#ffd8a0' }); look(9.6, [6, 10, 8.4], { turn: 'side' });
  await tellAll(6, 8, { 6: { '打發人': () => { messengers.forEach((person, index) => bg(walkTo(person, 9 - index * 1.2))); play('step'); }, '袖手不顧': () => faceEveryone(messengers, 'bow') }, 7: { '從吉甲上去': () => { joshua.face('side'); army.forEach(person => { person.spear.dy = 0.6; }); play('horn'); } }, 8: { '不要怕他們': () => { bg(light.to(1.4, 1)); play('light'); joshua.face('up'); } } }, { last: 0.8 }); await fade(1, 1.1);
  // 夜裡往山上走
  const climb = (x, z) => 0.75 + Math.round(Math.max(0, Math.min(1, (x + 2) / 26)) * 3.6 * 4) / 4 + (z < -6 ? Math.min(2, (-6 - z) * 0.3) : 0); plain(CLEAR_NIGHT, { hill: 1.4, grass: 120, h: climb, sun: null }); bg(moonTo(0.2, 0.36, 0.1, 1)); plant([[-7, -5, 'rock:1', 0.9], [9, -5, 'rock:1', 1], [27, -5.2, 'olive']]); const climbers = soldiers(9, -6, { spacing: 1.05, z: -0.5, spread: 1.2, speed: 1.6 }), leader = joshuaAt(4.4, -0.4, { sp: 1.6 }); climbers.forEach(person => bg(walkTo(person, person.p.x + 24))); bg(walkTo(leader, 29)); enter(-4, 1.8, -8, 30, 2.6); await fade(0, 1.2); let arrived = false; bg(tell(9, { '終夜': () => play('step'), '猛然臨到': () => play('rumble') }, { hold: 1 }).then(() => { arrived = true; })); await toMarker(12, 1.8, '連夜往上走', { color: '#bcd0ff' }); await until(() => arrived); await fade(1, 1.1);
  // 清早：伯‧和崙的坡路，天上降下冰雹
  const down = (x, z) => 0.75 + Math.round(Math.max(0, Math.min(1, (24 - x) / 26)) * 3 * 4) / 4 + (z < -6 ? Math.min(2, (-6 - z) * 0.3) : 0); plain({ ...DIM, top: '#2c3450', mid: '#646c84', bot: '#a8a4a8', fog: '#7c8498', hemiI: 0.95, keyI: 0.9 }, { hill: 1.4, grass: 120, h: down, sun: null }); setMood('dust'); plant([[-7, -5, 'rock:1', 0.9], [14, -5, 'rock:1', 1], [30, -5.2, 'olive']]); enter(1, 1.8, -8, 30, 3.4); look(6.6, [6.4, 10.6, 9], { d: 0.1, turn: 'side' }); await fade(0, 1);
  const fleeing = people(['guard', 'man', 'youth', 'guard', 'man', 'youth'].map((kind, index) => [kind, 5 + index * 1.3, -1.8 - (index % 2) * 0.7, ['ash', 'dim', 'plum'][index % 3]]), { sp: 3 });
  let storm = 0; onUpdate(dt => { for (let n = 0; n < 3; n++) if (R() < dt * 26 * storm) { const x = rig.x + 3 + R() * 14; P().emit({ x, y: 11, z: -7 + R() * 4, vx: -0.8, vy: -11 - R() * 4, life: 1, size: 0.14 + R() * 0.12, color: '#e8f4ff', bright: 1.1, solid: 0.9 }); } if (storm > 0 && R() < dt * 0.6) play('thunder'); });
  await tellAll(10, 11, { 10: { '潰亂': () => { fleeing.forEach((person, index) => later(1 + index * 0.2, () => bg(walkTo(person, 26 + index * 1.2)))); dustUp(12, 12, 60); play('rumble'); play('horn'); }, '上坡路': () => { showName(labelAt('伯‧和崙', 7, 6.6, -4), 3.4); play('step'); } }, 11: { '大冰雹': () => { bg(tween(1.6, t => { storm = t; })); play('thunder'); bg(rig.target.pan(9, 3)); }, '還多': () => { bg(tween(2.4, t => { storm = 1 - t; })); } } }, { last: 1.8 }); await fade(1, 1.5);
}

// ═════════ 三　日頭和月亮 ═════════
async function sunAndMoon() {
  plain({ ...LATE_DAY, stars: 0 }, { hill: 1.6, grass: 280, sun: [-0.3, 0.2] }); setMood('sky'); bg(moonTo(P2() ? 0.2 : 0.4, 0.14, 0.1, 1)); plant([[-8, -5.6, 'olive'], [26, -5.6, 'olive']]); const joshua = joshuaAt(9, -0.8), army = soldiers(8, 11, { spacing: 1.05, z: -0.5, spread: 1.4 }), light = presence(9.4, -3, 0.5, 9); joshua.face('up'); faceEveryone(army, 'side', true); enter(-3, 2, -8, 28, 3.4); await title(3); await toMarker(5, 2, '走到約書亞旁邊', { color: '#ffe2a0' }); look(9.4, P2() ? [6.6, 11, 9.2] : [6.6, 12, 9.6], { turn: 'up', up: [5, 4.2] });
  bg(sunTo(-0.42, 0.06, 7, 1)); // 日頭往西斜
  await tellAll(12, 15, {
    12: { '禱告耶和華': () => { joshua.face('pray'); bg(light.to(1.2, 1.4)); play('light'); }, '日頭啊': () => { play('horn'); showName(labelAt('基遍', P2() ? 5 : -1, 4.6, -5), 4); }, '停在基遍': () => { bg(sunTo(P2() ? -0.12 : -0.17, P2() ? 0.19 : 0.17, 2.6, 1)); play('rise'); }, '月亮啊': () => play('star'), '亞雅崙谷': () => { showName(labelAt('亞雅崙谷', P2() ? 13.6 : 19, 4.6, -5), 4); bg(moonTo(P2() ? 0.12 : 0.24, P2() ? 0.2 : 0.16, 2.4, 1)); } },
    13: { '日頭停留': () => { faceEveryone(army, 'up'); bg(tweenEnv({ ...VALLEY_DAY, top: '#3c78c0' }, 2.4)); play('light'); }, '雅煞珥書': () => play('chime'), '天當中停住': () => { bg(sunTo(P2() ? -0.08 : -0.1, P2() ? 0.21 : 0.19, 3, 1)); play('rise'); }, '一日之久': () => { play('harp'); } },
    14: { '沒有像這日': () => { bg(light.to(1.8, 1.4)); play('light'); }, '為以色列爭戰': () => { army.forEach(person => { person.spear.dy = 0.7; }); play('clang'); } }, 15: { '回到吉甲': () => { shiftEveryone([joshua, ...army], 5); play('step'); bg(sunTo(-0.44, -0.04, 4, 0)); bg(tweenEnv({ ...DUSK2 }, 4)); } },
  }, { last: 2.6 }); await fade(1, 1.8);
}

// ═════════ 四　瑪基大洞 ═════════
async function caveOfMakkedah() {
  const rise = (x, z) => 0.75 + (z < -3.4 && x > 6 ? Math.min(3, (-3.4 - z) * 0.7) : 0); plain(DRY_DAY, { hill: 1.6, grass: 140, h: rise, sun: [-0.1, 0.32] }); setMood('hold'); const x = 14.6; new Actor('cave', x, -3.2, { scale: 0.86 }); plant([[-7, -5.6, 'olive'], [2, -5.6, 'rock:1', 0.9], [25, -3.6, 'rock:1', 1]]); const kings = people(FIVE.map(([kind, garb], index) => [kind, 2 + index * 1.1, -1 + (index % 2) * 0.4, garb]), { sp: 3.6 }), joshua = joshuaAt(5.6, -0.6), captains = soldiers(4, 18.4, { spacing: 1.05, z: -0.5, spread: 0.9 }); joshua.a.mesh.visible = false; faceEveryone(captains, 'side', true); const boulders = [-1.4, 0, 1.4].map((dx, index) => new Actor('heap:1', x + 12, -2.3 + index * 0.1, { scale: 1.6 })); boulders.forEach(stone => { stone.mesh.visible = false; });
  enter(-3, 2, -8, 30, 3.4); await title(4); kings.forEach((king, index) => later(index * 0.2, () => bg(walkTo(king, x - 0.6 + index * 0.3, -2.6)))); await toMarker(5, 2, '往山洞走', { color: '#ffd8a0' }); look(12.4, [6, 10, 8.6], { turn: 'side' });
  const rollIn = () => boulders.forEach((stone, index) => { stone.mesh.visible = true; const from = x + 8 + index, to = x - 1.4 + index * 1.4; bg(tween(1.6, t => { stone.p.x = from + (to - from) * t; stone.mesh.rotation.z = (1 - t) * 6; })); }), rollOut = () => boulders.forEach((stone, index) => { const from = stone.p.x; bg(tween(1.4, t => { stone.p.x = from + t * (6 + index); stone.mesh.rotation.z = -t * 6; }).then(() => { stone.mesh.visible = false; })); });
  await tellAll(16, 21, { 16: { '藏在': () => { kings.forEach(king => bg(vanish(king, 0.8))); play('low'); showName(labelAt('瑪基大洞', x, 6, -2.6), 3.4); } }, 17: { '有人告訴': () => { joshua.a.mesh.visible = true; bg(joshua.a.birth(0.6)); joshua.face('side'); play('step'); } }, 18: { '大石頭': () => { rollIn(); play('rumble'); play('thud'); } }, 19: { '不可耽延': () => play('horn') }, 20: { '堅固的城': () => play('low') }, 21: { '安然': () => play('breath') } }, { hold: 0.8, last: 1 });
  await tellAll(22, 25, { 22: { '打開洞口': () => { rollOut(); play('rumble'); } }, 23: { '帶出來': () => { kings.forEach((king, index) => later(index * 0.25, () => { king.a.mesh.visible = true; king.p.x = x; king.p.z = -2.4; bg(king.a.birth(0.4)); bg(walkTo(king, 9.4 + index * 1.1, -0.6, true)); })); play('step'); }, '耶路撒冷王': () => faceEveryone(kings, 'glum') }, 24: { '軍長': () => { captains.forEach((person, index) => bg(walkTo(person, 15.2 + index * 0.9, person.p.z, true))); play('step'); }, '頸項上': () => { faceEveryone(kings, 'bow'); play('low'); } }, 25: { '不要懼怕': () => play('light'), '剛強壯膽': () => { captains.forEach(person => { person.spear.dy = 0.7; }); joshua.face('side'); play('rise'); } } }, { hold: 0.8, last: 1 });
  // 刑罰不畫：天黑下來，洞口再堵上
  await tellAll(26, 27, { 26: { '起': () => { kings.forEach(king => bg(vanish(king, 2.4))); bg(tweenEnv({ ...SMOKY }, 3)); bg(sunTo(-0.3, 0.02, 3)); play('low'); } }, 27: { '日頭要落': () => { bg(tweenEnv({ ...CLEAR_NIGHT }, 4)); bg(sunTo(-0.36, -0.1, 3, 0)); play('wind'); }, '大石頭': () => { rollIn(); play('rumble'); play('thud'); } } }, { last: 2.4 }); await fade(1, 1.7);
}

// ═════════ 五　南方的城（地圖） ═════════
async function citiesOfTheSouth() {
  const map = openMap(MAP_EVENING, { from: '亞西加' }); setMood('sky'); await title(5); await walkToPlace('瑪基大', '走到瑪基大', '#ffd8a0'); const from = { route: null }, trail = name => { if (from.route && from.route !== name) border(map, [from.route, name], '#ffb870', 1.4); from.route = name; };
  await readPlaces(map, 28, 39, { colour: '#ffb870', hold: 0.5, last: 0.8, except: ['耶利哥'], onCity: trail });
  await readPlaces(map, 40, 43, { hold: 0.7, last: 2.6, seconds: 5, cues: { 40: { '山地': () => { leadTo('希伯崙'); fillTribe(map, '猶大', { label: false, lead: false }); } }, 42: { '為以色列爭戰': () => play('light') }, 43: { '吉甲': () => play('harp') } } }); await fade(1, 1.8);
}
export const SCENES = [fiveKings, allNight, sunAndMoon, caveOfMakkedah, citiesOfTheSouth];
