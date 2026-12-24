// 約書亞記第二章：四幕。兩個探子 → 房頂上 → 窗戶 → 山上三天
import { Actor, P, R, age, bg, carry, enter, fade, field, fire, glint, glow, lampA, lampB, lampV, later, look, moonTo, people, plant, play, presence, rig, room, setMood, tally, title, toMarker, tween, tweenEnv, vanish } from './kit.js';
import { tellAll } from './narrate.js';
import { faceEveryone, labelAt, nameTag, showName, skyHeight, tremble, vision, walkTo } from './troupe.js';
import { jerichoWall } from './cities.js';
import { CLEAR_NIGHT, DRY_DAY, LATE_DAY, joshuaAt, plain, tents } from './camp.js';

// 喇合的家在城牆上：房頂的場景
const rooftop = sky => { const roof = field({ ...sky }, { x0: -34, w: 90, hill: 0, n: 0, fl: 0, cr: 0, base: -2, sun: null, h: (x, z) => z < -3.4 ? -3 : z > 5 ? -3 : 0.75, cam: { pitch: 13, up: 2.6 } }); [-9, -2.2, 4.6, 11.4, 18.2, 25].forEach((x, index) => new Actor('jwall:' + (1 + index % 4), x, -3.5, { y: -4.9, sink: 0, shadow: false })); [[-12, 3], [-1, 2.6], [9, 3.2], [20, 2.7], [31, 3]].forEach(([x, scale]) => new Actor('town', x, -9, { y: -3.4, scale, sink: 0, shadow: false })); return roof; };

// ═════════ 一　兩個探子 ═════════
async function twoSpies() {
  plain(CLEAR_NIGHT, { sun: null, hill: 0.3, grass: 260 }); setMood('hold'); const wall = jerichoWall(17, { cord: 'lit', gate: 'open' }); plant([[-9, -4.6, 'palm'], [-3, -6, 'palm', 1.1], [4.4, -5, 'palm']]); [13.4, 20.6].forEach(x => { const torch = fire(x, -4.3, 2.4, 0.6, 1); glow(x, 3, -3, () => torch.k, { k: 14, dist: 9, l: x < 17 ? lampA : lampB }); });
  const spies = people([['spya', 0.6, -0.7, 'dim'], ['spyb', -0.6, -0.4, 'moss']], { sp: 2.6 }); faceEveryone(spies, 'side'); enter(-4, 1.9, -9, 42, 3.8); await title(1); await toMarker(-0.4, 1.9, '跟上兩個探子', { color: '#bcd0ff' }); look(3.6, [5.8, 9.8, 8.2], { turn: 'side' });
  await tellAll(1, 1, { 1: { '兩個人作探子': () => { showName(nameTag(spies[0], '探子'), 2.6); play('chime'); }, '於是二人去了': () => { spies.forEach((person, index) => bg(walkTo(person, 16.4 + index, -2.6 + index * 0.3))); play('step'); bg(rig.target.pan(16, 4)); }, '喇合的家裡': () => { play('creak'); spies.forEach((person, index) => later(index * 0.4, () => bg(vanish(person, 0.7)))); bg(rig.target.pan(wall.window.x - 4, 3)); } } }, { last: 1 });
  await fade(1, 1.2); room({ hemiI: 0.8 }, { door: 21, x1: 26, lampsAt: [5.4, 12.8] }); new Actor('throne', 9, -2.8, { scale: 1 }); const king = people([['king', 9, -1.7, 'plum']], { sp: 2 })[0], messenger = people([['guard', 14.8, -0.9, 'ochre']], { sp: 2.8 })[0], guards = people([['guard', 3.6, -1.4, 'clay'], ['guard', 4.8, -1, 'clay']], { sp: 3 }).map(person => { person.spear = carry('spear', person, 0.42, 0.2, { scale: 0.84, sink: 0 }); return person; }); messenger.face('side', true); faceEveryone(guards, 'side'); enter(1, 2.1, -6, 20, 3.6); look(9, [5.6, 9.4, 8], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
  await tellAll(2, 3, { 2: { '有人告訴': () => { bg(walkTo(messenger, 11.6, -0.9, true)); play('step'); showName(nameTag(king, '耶利哥王', 2.7), 3); }, '窺探此地': () => { king.face('side'); play('low'); } }, 3: { '打發人': () => { guards.forEach((person, index) => bg(walkTo(person, 17 + index))); play('step'); }, '交出來': () => play('thud') } }); await fade(1, 1.2);
  // 門口：女人回答；城門關了
  plain(CLEAR_NIGHT, { sun: null, hill: 0.3, grass: 200 }); const gate = jerichoWall(6, { cord: 'lit', gate: 'open', rahab: 13.4 }); plant([[-9, -4.6, 'palm'], [30, -4.6, 'palm']]); const rahab = people([['rahab', 18.4, -2.2, 'rose']], { sp: 2.4 })[0], chasers = people([['guard', 15.6, -1.2, 'clay'], ['guard', 14.4, -0.7, 'ochre'], ['guard', 13.2, -1.2, 'dim']], { sp: 3.4 }).map(person => { person.torch = carry('torch', person, 0.42, 0.7, { scale: 0.7, sink: 0 }); return person; }); rahab.face('side', true); faceEveryone(chasers, 'side'); glow(17, 3.4, 0, () => 1, { k: 20, dist: 14 }); enter(11, 2.3, -9, 26, 3.6); look(16.4, [5.6, 9.6, 8], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
  await tellAll(4, 7, {
    4: { '隱藏': () => { showName(nameTag(rahab, '喇合'), 3); play('breath'); }, '不知道': () => rahab.face('down') }, 5: { '關城門': () => play('creak'), '去追趕': () => { chasers.forEach((person, index) => bg(walkTo(person, -4 - index * 1.4, person.p.z, true))); play('step'); } },
    6: { '房頂': () => { rahab.face('up'); play('star'); } }, 7: { '約旦河的渡口': () => { bg(rig.target.pan(8, 3)); play('step'); }, '城門就關了': () => { gate.shut(); play('thud'); tween(0.6, t => { rig.shake = 0.12 * Math.sin(t * Math.PI); }).catch(() => { }); } },
  }); await fade(1, 1.4);
}

// ═════════ 二　房頂上 ═════════
async function onTheRoof() {
  rooftop(CLEAR_NIGHT); setMood('night'); bg(moonTo(0.3, 0.42, 0.1, 1)); [[2.6, -2.4], [4.6, -2.7], [14.6, -2.5], [17, -2.2]].forEach(([x, z]) => new Actor('flax', x, z, { scale: 0.86 })); const spies = people([['spya', 8.4, -1.4, 'dim'], ['spyb', 9.7, -1.1, 'moss']], { sp: 2.4 }), rahab = people([['rahab', 13.2, -1, 'rose']], { sp: 2.2 })[0]; faceEveryone(spies, 'side'); rahab.face('side', true); lampV(11.4, -2.6); glow(11.4, 3, 0, () => 1, { k: 18, dist: 13 });
  enter(1.6, 1.6, -4, 22, 3.4); await title(2); await toMarker(6.4, 1.6, '走過房頂', { color: '#ffd8a0' }); look(11, [5.8, 9.8, 8.4], { turn: 'side', up: [3.7, 3.1] }); const height = skyHeight(6.2, 5.2), walls = vision([['banner:p', -1.6, 0.9], ['banner:g', 1.8, 0.9]], 11, height, '#ffb0a0'); const light = presence(11.2, -3, 0.42, 6);
  await tellAll(8, 14, {
    8: { '上房頂': () => play('step') }, 9: { '把這地賜給你們': () => { bg(light.to(0.8, 2)); play('light'); }, '消化了': () => { rahab.face('glum'); play('low'); } },
    10: { '紅海的水乾了': () => { play('bigsplash'); stars11(); }, '西宏': () => { walls.forEach(shape => bg(shape.form(1))); play('clang'); }, '盡行毀滅': () => { walls.forEach(shape => bg(shape.fade(1.6))); play('low'); } },
    11: { '心就消化': () => tremble([rahab], 0.05), '上天下地': () => { rahab.face('up'); bg(light.to(1.5, 1.4)); play('harp'); play('star'); bg(tweenEnv({ ...CLEAR_NIGHT, stars: 1.7, hemiI: 1.15 }, 2)); } },
    12: { '指著耶和華向我起誓': () => { rahab.face('pray'); play('light'); }, '實在的證據': () => play('chime') }, 13: { '父母': () => play('breath') }, 14: { '二人對她說': () => faceEveryone(spies, 'side'), '替你們死': () => play('low'), '慈愛誠實': () => { rahab.face('side', true); glint(11.4, 2.2, -0.6, '#ffe2a0', 20); play('harp'); } },
  }, { last: 2.2 }); await fade(1, 1.6);
}
// 滿天的星往兩邊分開，像水分開
const stars11 = () => P().burst(60, (index, random) => ({ x: 11 + (random() - 0.5) * 2, y: 4 + random() * 5, z: -3, vx: (index % 2 ? 1 : -1) * (2 + random() * 2), vy: 0.2, drag: 1.2, life: 2.4, size: 0.09, color: index % 3 ? '#8cd0f0' : '#e8f8ff', bright: 1.5 }));

// ═════════ 三　窗戶 ═════════
async function theWindow() {
  plain(CLEAR_NIGHT, { sun: null, hill: 0.3, grass: 240 }); setMood('hold'); const wall = jerichoWall(0, { cord: 'lit', gate: 'shut' }), { window } = wall, x = window.x; bg(moonTo(-0.3, 0.4, 0.1, 1)); plant([[-9, -4.4, 'palm'], [26, -4.8, 'palm'], [31, -6, 'palm', 1.2]]); glow(x, 5.4, -3.4, () => 1, { k: 24, dist: 13 });
  const rahab = new Actor('human:rahab:down:rose', x, -4.95, { y: 5.72, scale: 0.8, sink: 0, shadow: false }), spies = people([['spya', x + 0.2, -3.6, 'dim'], ['spyb', x + 0.2, -3.6, 'moss']], { sp: 2.4 }); spies.forEach(person => { person.a.mesh.visible = false; });
  enter(x - 12, 2.1, -4, 32, 3.6); await title(3); await toMarker(x - 3.6, 2.1, '走到城牆下的窗戶', { color: '#ffd8a0' }); look(x + 1, [5.6, 9.6, 8.2], { turn: 'side', up: [4.4, 3.6] });
  // 繩子從窗戶垂下來，二人一個一個下來
  const lower = async index => { const person = spies[index], shape = new Actor('human:' + person.kind + ':up:' + person.garb, x + 0.2, -4.2, { y: 4.8, shadow: false, sink: 0 }); play('creak'); await tween(2.2, t => { shape.p.y = 4.8 - 4.05 * t; shape.mesh.rotation.z = Math.sin(t * 9) * 0.07; if (R() < 0.3) P().emit({ x: x + 0.2, y: shape.p.y + 1.8 + R() * 2, z: -4.1, vy: 0, life: 0.6, size: 0.05, color: '#d8b888', bright: 0.9 }); }, t => t); shape.remove(); person.a.mesh.visible = true; play('step'); await walkTo(person, x + 1.8 + index * 1.2, -1.2 + index * 0.4, true); };
  await tellAll(15, 21, {
    15: { '用繩子': () => { bg(lower(0)); later(2, () => bg(lower(1))); }, '城牆邊上': () => play('chime') }, 16: { '往山上去': () => play('breath'), '三天': () => play('chime') }, 17: { '二人對她說': () => faceEveryone(spies, 'up') },
    18: { '朱紅線繩': () => { showName(labelAt('朱紅線繩', x, 5.9, -4.6), 3.4); glint(x, 5, -4.2, '#ff6a60', 22); play('star'); }, '父母': () => play('chime') }, 19: { '街上去': () => play('low'), '流他血的罪': () => play('low') }, 20: { '洩漏': () => play('low') },
    21: { '打發他們去': () => { spies.forEach((person, index) => bg(walkTo(person, x + 16 + index))); play('step'); }, '朱紅線繩': () => { rahab.setArt('human:rahab:up:rose'); wall.house.setArt('jhouse:cord'); glint(x - 0.4, 4, -4.4, '#ff5a50', 30); play('light'); play('harp'); } },
  }, { last: 2.6 }); await fade(1, 1.7);
}

// ═════════ 四　山上三天 ═════════
async function threeDays() {
  const slope = (x, z) => 0.75 + Math.round(Math.max(0, Math.min(1, (x - 1) / 10)) * 2.2 * 4) / 4 + (z < -3.6 ? Math.min(3, (-3.6 - z) * 0.7) : 0); plain(DRY_DAY, { hill: 2, grass: 60, h: slope, sun: [0.1, 0.34] }); setMood('dust'); plant([[-6, -4.4, 'rock:1', 1], [5, -3.4, 'rock:1', 1.1], [20, -3.2, 'rock:1', 0.9], [25, -3.6, 'olive']]); new Actor('cave', 14.4, -3.4, { scale: 0.74 }); const spies = people([['spya', 13.6, -1.6, 'dim'], ['spyb', 15, -1.3, 'moss']], { sp: 2.4 }); faceEveryone(spies, 'down');
  enter(-4, 1.8, -9, 28, 3.6); await title(4); await toMarker(9.6, 1.6, '上山去找他們', { color: '#ffd8a0' }); look(13.6, [5.6, 9.6, 8.2], { turn: 'side' });
  await tellAll(22, 22, { 22: { '住了三天': () => { bg((async () => { for (let day = 0; day < 2; day++) { await tweenEnv({ ...CLEAR_NIGHT }, 1.1); await tweenEnv({ ...DRY_DAY, stars: 0 }, 1.1); } })()); tally('第', 1, 3, '天', 4.4); play('star'); }, '找他們': () => { age(); play('step'); }, '找不著': () => { faceEveryone(spies, 'side', true); play('breath'); } } }); age(); await fade(1, 1.2);
  plain(LATE_DAY, { hill: 0.8, grass: 160, sun: [-0.16, 0.14] }); tents([-5, 18, 25]); plant([[-10, -5.8, 'olive']]); const joshua = joshuaAt(11, -0.8), back = people([['spya', 3.6, -0.6, 'dim'], ['spyb', 2.4, -0.9, 'moss']], { sp: 2.6 }), light = presence(11.4, -3, 0.42, 7); joshua.face('side', true); enter(-1, 2.1, -7, 24, 3.4); look(7.6, [5.8, 9.8, 8.2], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
  await tellAll(23, 24, { 23: { '過了河': () => { back.forEach((person, index) => bg(walkTo(person, 9.4 - index * 1.2))); play('step'); }, '述說': () => play('chime') }, 24: { '交在我們手中': () => { bg(light.to(1, 1.6)); play('light'); joshua.face('up'); }, '末': () => play('harp') } }, { last: 2.6 }); await fade(1, 1.8);
}
export const SCENES = [twoSpies, onTheRoof, theWindow, threeDays];
