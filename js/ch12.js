// 約書亞記第十二章：三幕，都在地圖上。河東的二王 → 約旦河西 → 諸王的名單
import { S, age, fade, later, play, setMood, title } from './kit.js';
import { MAP_DAY, MAP_EVENING, border, fillTribe, leadTo, openMap, readPlaces, walkToPlace } from './land.js';

// ═════════ 一　河東的二王 ═════════
async function eastOfTheJordan() {
  const map = openMap(MAP_DAY, { from: '伯‧耶西末' }); setMood('sky'); await title(1); await walkToPlace('希實本', '走到約旦河東的希實本', '#ffb0a0');
  await readPlaces(map, 1, 3, { colour: '#ff9a7a', seconds: 4.4, cues: { 1: { '亞嫩谷': () => { leadTo([35.78, 31.47]); border(map, [[35.78, 31.47], [35.8, 31.9], [35.78, 32.4], [35.84, 33.2]], '#ff9a7a', 1.3); } }, 2: { '希實本': () => play('low') } } });
  await readPlaces(map, 4, 5, { colour: '#ffb8d8', seconds: 4.4, cues: { 5: { '巴珊全地': () => leadTo('哥蘭') } } });
  await readPlaces(map, 6, 6, { last: 2.4, cues: { 6: { '賜給流便人': () => { fillTribe(map, '流便', { seconds: 1.6 }); later(1.6, () => fillTribe(map, '迦得', { seconds: 1.6 })); }, '瑪拿西半支派': () => fillTribe(map, '瑪拿西（河東）', { seconds: 1.6 }) } } }); await fade(1, 1.6);
}
// ═════════ 二　約旦河西 ═════════
async function westOfTheJordan() {
  const map = openMap(MAP_DAY, { from: '吉甲' }); setMood('sky'); await title(2); await walkToPlace('示羅', '過約旦河，走到西邊的山地', '#ffe2a0');
  await readPlaces(map, 7, 8, { seconds: 4.6, last: 2.4, cues: { 7: { '分給他們為業': () => { leadTo('示羅'); ['猶大', '以法蓮', '瑪拿西', '便雅憫'].forEach((name, index) => later(index * 0.5, () => fillTribe(map, name, { lead: false, label: false, seconds: 2 }))); } }, 8: { '高原亞拉巴': () => leadTo('耶利哥'), '曠野': () => leadTo('隱‧基底'), '南地': () => leadTo('別是巴') } } }); await fade(1, 1.6);
}
// ═════════ 三　諸王的名單 ═════════
async function thirtyOneKings() {
  const map = openMap(MAP_EVENING, { from: '吉甲' }); setMood('hold'); await title(3); await walkToPlace('耶利哥', '走到耶利哥', '#ffe2a0'); let kings = 0; const count = number => { const verse = S.ch.verses[number - 1], cues = {}; let at = -1; const text = verse.replaceAll('|', ''); while ((at = text.indexOf('一個是', at + 1)) >= 0) cues['#' + at] = () => { kings++; age('第', kings, '個王'); }; return cues; };
  // 他普亞、亞弗、拉瑪這些同名的地方，照這一章的次序放在合適的位置
  await readPlaces(map, 9, 23, { colour: '#ffc46a', art: 'town', hold: 0.35, seconds: 2.6, moves: { 吉甲: null, 希弗: null }, cues: Object.fromEntries(Array.from({ length: 15 }, (_, index) => [9 + index, count(9 + index)])) });
  await readPlaces(map, 24, 24, { colour: '#ffc46a', last: 3, cues: { 24: { '一個是得撒王': () => { kings = 31; age('第', kings, '個王'); }, '三十一個王': () => { age('共計', 31, '個王'); play('harp'); play('light'); } } } }); age(); await fade(1, 1.8);
}
export const SCENES = [eastOfTheJordan, westOfTheJordan, thirtyOneKings];
