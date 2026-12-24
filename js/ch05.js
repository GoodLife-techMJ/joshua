// 約書亞記第五章：三幕。埃及的羞辱 → 那地的出產 → 軍隊的元帥
import { Actor, R, age, bg, dustUp, enter, fade, glint, later, look, moonTo, people, petals, plant, play, presence, setMood, sunTo, tally, title, toMarker, tween, tweenEnv, vanish, wind } from './kit.js';
import { tell, tellAll } from './narrate.js';
import { faceEveryone, israelites, labelAt, showName, tremble, walkTo } from './troupe.js';
import { jerichoWall } from './cities.js';
import { CLEAR_NIGHT, EARLY, LATE_DAY, VALLEY_DAY, campfire, joshuaAt, plain, tents } from './camp.js';

// ═════════ 一　埃及的羞辱 ═════════
async function rolledAway() {
  // 高地上的諸王聽見消息
  plain(LATE_DAY, { hill: 1.8, grass: 220, sun: [-0.1, 0.18] }); setMood('dust'); new Actor('hilltown', 15, -8, { scale: 1.2, sink: 0.2 }); plant([[-6, -5.8, 'olive'], [28, -5.6, 'olive']]); const kings = people([['kingA', 9.4, -0.9, 'plum'], ['kingB', 11, -0.6, 'teal'], ['kingC', 12.6, -1, 'clay'], ['kingD', 14.2, -0.6, 'moss']], { sp: 2.2 }), runner = people([['youth', 23, -0.5, 'dim']], { sp: 4.4 })[0]; faceEveryone(kings, 'down');
  enter(-1, 2, -7, 28, 3.6); await title(1); await toMarker(6, 2, '走到諸王那裡', { color: '#ffd8a0' }); look(11.2, [6, 10, 8.4], { turn: 'side' }); await tell(1, { '聽見': () => { bg(walkTo(runner, 16, -0.6, true)); faceEveryone(kings, 'side'); play('step'); }, '水乾了': () => play('bigsplash'), '消化了': () => { faceEveryone(kings, 'glum'); tremble(kings, 0.05); play('low'); }, '不再有膽氣': () => bg(tweenEnv({ ...CLEAR_NIGHT }, 3)) }, { hold: 1.4 }); await fade(1, 1.3);
  // 營地：帳棚都關著，只有石刀
  plain(EARLY, { hill: 0.5, grass: 240, sun: [0.28, 0.12] }); setMood('hold'); tents([-7, -0.6, 6, 19.4, 26, 32.6]); plant([[-12, -5.8, 'palm'], [13, -6, 'palm', 1.1]]); const joshua = joshuaAt(11, -0.9), light = presence(12.6, -3, 0.46, 9), knife = new Actor('flint', 12.4, -0.5, { y: 1.5, scale: 1.4, shadow: false, sink: 0, birth: 0.001 }); joshua.face('up'); enter(2, 2, -7, 30, 3.4); look(11.4, [6, 10, 8.4], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
  await tellAll(2, 8, {
    2: { '耶和華吩咐': () => { bg(light.to(1.2, 1.4)); play('light'); }, '火石刀': () => { bg(knife.birth(0.8)); play('crack'); } }, 3: { '製造': () => { joshua.face('side'); play('crack'); play('thud'); } }, 4: { '起': () => { bg(vanish({ a: knife }, 0.8)); bg(light.to(0.3, 2)); }, '從埃及出來': () => play('low'), '死在曠野': () => { play('wind'); wind(40); } },
    5: { '沒有受過割禮': () => play('breath') }, 6: { '四十年': () => { tally('曠野', 0, 40, '年', 2.4); play('wind'); wind(40); }, '流奶與蜜之地': () => { age(); play('harp'); petals(16, 12, 14, ['#ffe2a0', '#fff6d8']); } }, 7: { '興起來': () => play('rise') }, 8: { '營中': () => { bg(tweenEnv({ ...CLEAR_NIGHT }, 2)); bg(sunTo(0.28, -0.1, 2, 0)); play('fire'); }, '痊癒': () => { bg(tweenEnv({ ...VALLEY_DAY, stars: 0 }, 2.4)); bg(sunTo(0.2, 0.3, 2.4, 1)); play('bird'); } },
  }, { last: 0.9 });
  const stones = [0, 1, 2].map(index => new Actor('riverstone', 14 + index * 0.8, 0.2 - index * 0.3, { scale: 1.3, birth: 0.001 })); stones.forEach(stone => bg(stone.birth(0.4)));
  await tell(9, { '埃及的羞辱': () => { bg(light.to(1.6, 1)); play('light'); }, '滾去了': () => { play('rumble'); stones.forEach((stone, index) => bg(tween(3.4, t => { stone.p.x = 14 + index * 0.8 + t * t * 13; stone.mesh.rotation.z = -t * 26; if (R() < 0.3) dustUp(stone.p.x, 1, 2); }, t => t))); }, '吉甲': () => { showName(labelAt('吉甲', 12.6, 4.4, -2), 3.4); play('harp'); } }, { hold: 2.4 }); await fade(1, 1.7);
}

// ═════════ 二　那地的出產 ═════════
async function produceOfTheLand() {
  plain(CLEAR_NIGHT, { hill: 0.4, grass: 260, sun: null }); setMood('night'); bg(moonTo(0.1, 0.34, 0.1, 1)); tents([-6, 1, 23, 30]); plant([[-11, -5.8, 'palm'], [17.4, -6, 'palm', 1.1]]); campfire(12, -1.4); const families = israelites(8, 7.6, { spacing: 1.2, z: -0.7, spread: 0.5 }); [9.6, 11, 13.4, 14.8].forEach(x => new Actor('bread', x, 0.4, { scale: 0.7 })); faceEveryone(families, 'down');
  enter(-2, 2, -8, 32, 3.4); await title(2); await toMarker(5.4, 2, '走到火旁邊', { color: '#ffb870' }); look(11.4, [6, 10, 8.4], { turn: 'side' }); await tell(10, { '正月十四日': () => play('chime'), '逾越節': () => { play('light'); faceEveryone(families, 'bow'); } }, { hold: 1.2 });
  bg(tweenEnv({ ...EARLY, stars: 0 }, 3)); bg(moonTo(0.6, -0.1, 3, 0)); bg(sunTo(0.24, 0.14, 3, 1)); const wheat = [3, 4, 5, 6.2, 16.4, 17.4, 18.4, 19.4, 20.4].map((x, index) => new Actor('wheat:' + (1 + index % 3), x, -2.6 - (index % 2) * 0.6, { scale: 0.86, birth: 0.001, sway: 0.05 })), manna = [8.6, 10.4, 12.2, 14, 15.8].map(x => new Actor('manna', x, 1, { shadow: false, scale: 0.8 }));
  await tellAll(11, 12, { 11: { '次日': () => { play('bird'); faceEveryone(families, 'down'); }, '那地的出產': () => { wheat.forEach((stalk, index) => later(index * 0.12, () => bg(stalk.birth(0.8)))); play('pop'); }, '無酵餅': () => play('chime') }, 12: { '嗎哪就止住了': () => { manna.forEach((patch, index) => later(index * 0.3, () => bg(vanish({ a: patch }, 1.4)))); play('breath'); }, '不再有嗎哪': () => play('low'), '迦南地的出產': () => { faceEveryone(families, 'side'); petals(18, 11, 14, ['#ffe2a0', '#ffd070']); play('harp'); } } }, { last: 2.6 }); await fade(1, 1.6);
}

// ═════════ 三　軍隊的元帥 ═════════
async function commanderOfTheArmy() {
  plain(CLEAR_NIGHT, { hill: 0.4, grass: 260, sun: null }); setMood('light'); bg(moonTo(-0.2, 0.36, 0.1, 1)); jerichoWall(27, { z: -11, cord: 'cord' }); plant([[-9, -5.8, 'palm'], [4, -6, 'palm', 1.1], [19, -5.6, 'palm']]); const joshua = joshuaAt(7.4, -0.8), light = presence(13.6, -2.6, 0.62, 12); joshua.face('side');
  enter(-2, 2, -8, 30, 3.4); await title(3); await toMarker(4.8, 2, '跟著約書亞走', { color: '#bcd0ff' }); look(9.8, [5.8, 9.8, 8.2], { turn: 'side' }); const sword = new Actor('blade', 13.6, -1.6, { y: 1.3, scale: 1.5, shadow: false, sink: 0, birth: 0.001 }), shoes = new Actor('sandals', 10.4, 0.3, { scale: 0.9, birth: 0.001 });
  // 元帥只用光和一把拔出來的刀表示，不畫面貌
  await tellAll(13, 15, {
    13: { '舉目觀看': () => joshua.face('up'), '有一個人': () => { bg(light.to(1.5, 1.6)); play('light'); joshua.face('side'); }, '拔出來的刀': () => { bg(sword.birth(0.7)); play('clang'); glint(13.6, 2.4, -1.4, '#fff4d0', 20); }, '到他那裡': () => { bg(walkTo(joshua, 11)); play('step'); }, '是幫助我們': () => play('breath') },
    14: { '不是的': () => { bg(light.to(2, 0.8)); play('rise'); }, '元帥': () => play('horn'), '俯伏': () => { joshua.face('bow'); play('low'); } },
    15: { '鞋脫下來': () => { bg(shoes.birth(0.6)); play('thud'); }, '是聖的': () => { bg(light.to(2.4, 1.4)); play('light'); play('harp'); }, '照著行了': () => { joshua.face('bow'); play('star'); } },
  }, { last: 3 }); await fade(1, 2);
}
export const SCENES = [rolledAway, produceOfTheLand, commanderOfTheArmy];
