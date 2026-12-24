// 約書亞記第十三章：五幕。年紀老邁 → 已經得的 → 流便 → 迦得 → 河東瑪拿西
import { DUSK2, G, age, bg, carry, enter, fade, later, look, plant, play, presence, setMood, tally, title, toMarker } from './kit.js';
import { tell } from './narrate.js';
import { nameTag, showName } from './troupe.js';
import { MAP_DAY, MAP_EVENING, border, fillTribe, leadTo, nameTribe, openMap, readPlaces, spot, walkToPlace } from './land.js';
import { joshuaAt, plain, tents } from './camp.js';

// ═════════ 一　年紀老邁 ═════════
async function oldAndAdvanced() {
  plain(DUSK2, { hill: 0.4, grass: 240, sun: [-0.24, 0.07] }); setMood('rest'); tents([-6, 17.4, 25]); plant([[-11, -5.8, 'palm'], [12.6, -6, 'palm', 1.1]]); const joshua = joshuaAt(8.4, -0.7, { old: true }), light = presence(10, -3, 0.48, 9); joshua.staff = carry('staff', joshua, 0.42, 0.1, { scale: 0.8, sink: 0 }); joshua.face('up'); enter(-3, 2, -8, 26, 3.4); await title(1); await toMarker(4.6, 2, '走到約書亞旁邊', { color: '#ffc890' }); look(9, [5.8, 9.6, 8.2], { turn: 'side' });
  await tell(1, { '年紀老邁': () => { showName(nameTag(joshua, '約書亞'), 2.6); play('low'); }, '耶和華對他說': () => { bg(light.to(1.3, 1.4)); play('light'); }, '未得之地': () => { joshua.face('side'); play('rise'); } }, { hold: 1.6 }); await fade(1, 1.3);
  const map = openMap(MAP_EVENING, { from: '亞實基倫' }); await fade(0, 1.2); await readPlaces(map, 2, 5, { colour: '#c8b8e0', hold: 0.6, moves: { 亞弗: null }, cues: { 2: { '非利士人': () => { leadTo('亞實基倫'); play('low'); } }, 4: { '迦南人的全地': () => leadTo('泰爾') }, 5: { '黎巴嫩': () => leadTo('黎巴嫩平原') } } });
  await readPlaces(map, 6, 7, { last: 2.4, cues: { 6: { '趕出他們去': () => { play('light'); play('rise'); }, '拈鬮': () => play('chime') }, 7: { '九個支派': () => { leadTo('示羅'); ['猶大', '以法蓮', '瑪拿西', '便雅憫', '西緬', '西布倫', '以薩迦', '亞設', '拿弗他利', '但'].forEach((name, index) => later(index * 0.2, () => fillTribe(map, name, { lead: false, label: false, seconds: 1.6, quiet: index > 0 }))); } } } }); await fade(1, 1.6);
}
// ═════════ 二　已經得的 ═════════
async function alreadyGiven() {
  const map = openMap(MAP_DAY, { from: '伯‧耶西末' }); setMood('sky'); await title(2); await walkToPlace('希實本', '走到約旦河東', '#ffd8a0');
  await readPlaces(map, 8, 13, { seconds: 4.2, cues: { 8: { '迦得二支派': () => { fillTribe(map, '流便', { seconds: 1.6 }); later(1.4, () => fillTribe(map, '迦得', { seconds: 1.6 })); }, '瑪拿西那半支派': () => fillTribe(map, '瑪拿西（河東）', { seconds: 1.6 }) }, 11: { '巴珊全地': () => leadTo('哥蘭') } } });
  await readPlaces(map, 14, 14, { last: 2.4, cues: { 14: { '利未支派': () => { leadTo('示羅'); play('low'); }, '火祭': () => { map.glows.light(...spot(35.29, 32.055), '#ffb050', G.time, 3); play('fire'); play('light'); } } } }); await fade(1, 1.5);
}
// ═════════ 三　流便 ═════════
async function reuben() {
  const map = openMap(MAP_DAY, { from: '亞羅珥' }); setMood('land'); await title(3); await walkToPlace('底本', '走到流便的地', '#ff9a7a'); await readPlaces(map, 15, 20, { colour: '#ff9a7a', cues: { 15: { '流便支派': () => fillTribe(map, '流便') } } });
  await readPlaces(map, 21, 23, { colour: '#ff9a7a', last: 2, cues: { 21: { '擊殺': () => play('low') }, 22: { '巴蘭': () => play('low') }, 23: { '約旦河': () => { leadTo('伯‧耶西末'); play('splash'); }, '屬城的村莊': () => nameTribe(map, '流便') } } }); await fade(1, 1.4);
}
// ═════════ 四　迦得 ═════════
async function gad() {
  const map = openMap(MAP_DAY, { from: '希實本' }); setMood('land'); await title(4); await walkToPlace('雅謝', '走到迦得的地', '#c8d0dc'); await readPlaces(map, 24, 28, { colour: '#dfe6f0', last: 2, moves: { 底璧: null, 亞羅珥: null }, cues: { 24: { '迦得支派': () => fillTribe(map, '迦得') }, 27: { '基尼烈海的極邊': () => { border(map, ['疏割', [35.57, 32.5], '基尼烈海'], '#dfe6f0', 1.2); play('splash'); } }, 28: { '迦得人': () => nameTribe(map, '迦得') } } }); await fade(1, 1.4);
}
// ═════════ 五　河東瑪拿西 ═════════
async function halfManasseh() {
  const map = openMap(MAP_EVENING, { from: '瑪哈念' }); setMood('rest'); await title(5); await walkToPlace('以得來', '走到巴珊', '#ffb8d8'); await readPlaces(map, 29, 31, { colour: '#ffb8d8', cues: { 29: { '瑪拿西半支派': () => fillTribe(map, '瑪拿西（河東）') }, 30: { '六十個': () => { tally('城邑', 0, 60, '個', 1.6); play('chime'); } } } }); age();
  await readPlaces(map, 32, 33, { last: 3, cues: { 32: { '摩押平原': () => { leadTo('什亭'); play('chime'); } }, 33: { '利未支派': () => { leadTo('示羅'); play('breath'); }, '是他們的產業': () => { play('light'); play('harp'); map.glows.light(...spot(35.29, 32.055), '#ffe8b0', G.time, 4); } } } }); await fade(1, 1.8);
}
export const SCENES = [oldAndAdvanced, alreadyGiven, reuben, gad, halfManasseh];
