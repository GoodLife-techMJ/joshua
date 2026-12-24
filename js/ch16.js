// 約書亞記第十六章：兩幕，都在地圖上。約瑟的子孫 → 以法蓮的境界
import { fade, later, play, setMood, title } from './kit.js';
import { MAP_DAY, MAP_EVENING, border, castLot, fillTribe, leadTo, openMap, readPlaces, walkToPlace } from './land.js';

async function sonsOfJoseph() {
  const map = openMap(MAP_DAY, { from: '吉甲' }); setMood('sky'); await title(1); await walkToPlace('耶利哥', '從約旦河走到耶利哥', '#b8f08c'); await readPlaces(map, 1, 3, { colour: '#b8f08c', border: true, cues: { 1: { '拈鬮': () => castLot(map, '以法蓮') }, 3: { '通到海為止': () => { border(map, ['基色', [34.78, 32]], '#b8f08c', 1.2); play('splash'); } } } });
  await readPlaces(map, 4, 4, { last: 2.4, cues: { 4: { '瑪拿西': () => fillTribe(map, '瑪拿西', { seconds: 2 }), '以法蓮': () => later(0.8, () => fillTribe(map, '以法蓮', { seconds: 2 })) } } }); await fade(1, 1.5);
}
async function ephraim() {
  const map = openMap(MAP_EVENING, { from: '示羅' }); setMood('rest'); await title(2); await walkToPlace('伯‧和崙', '走到以法蓮的南界', '#b8f08c'); await readPlaces(map, 5, 8, { colour: '#b8f08c', border: true, cues: { 7: { '約旦河為止': () => { leadTo([35.52, 31.98]); play('splash'); } }, 8: { '直通到海': () => { border(map, ['加拿河', [34.8, 32.12]], '#b8f08c', 1.2); play('splash'); }, '以法蓮支派': () => fillTribe(map, '以法蓮') } } });
  await readPlaces(map, 9, 10, { colour: '#b8f08c', last: 2.8, seconds: 5, cues: { 9: { '瑪拿西人': () => fillTribe(map, '瑪拿西', { lead: false, seconds: 2 }) }, 10: { '沒有趕出': () => play('low'), '苦工': () => play('low') } } }); await fade(1, 1.8);
}
export const SCENES = [sonsOfJoseph, ephraim];
