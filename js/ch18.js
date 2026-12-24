// 約書亞記第十八章：四幕。會幕 → 走遍那地 → 便雅憫的境界 → 便雅憫的城
import { Actor, G, P2, age, bg, enter, fade, glint, groundAt, later, look, me, onUpdate, people, plant, play, presence, setMood, tally, title, toMarker, tween } from './kit.js';
import { tell, tellAll } from './narrate.js';
import { faceEveryone, israelites, labelAt, shiftEveryone, showName, tremble } from './troupe.js';
import { MAP_DAY, MAP_EVENING, castLot, fillTribe, leadTo, nameTribe, openMap, readPlaces, spot, walkToPlace } from './land.js';
import { PLACES } from './gazetteer.js';
import { EARLY, LATE_DAY, heads, joshuaAt, lotJar, meetingTent, plain } from './camp.js';

const RED = '#ff9aa6';
// ═════════ 一　會幕 ═════════
async function tentAtShiloh() {
  plain(EARLY, { hill: 1, grass: 300, sun: [0.3, 0.1] }); setMood('light'); const tent = meetingTent(15, -6.2, 1.2); tent.mesh.visible = false; plant([[-9, -5.6, 'olive'], [30, -5.6, 'olive']]); const joshua = joshuaAt(9.6, -0.6, { old: true }), crowd = israelites(8, -1.4, { spacing: 1.05, z: -0.6, spread: 1.3 }), men = heads(7, 17.6, { spacing: 1.02 }), light = presence(15, -5, 0.6, 9); joshua.face('up'); faceEveryone(crowd, 'side'); faceEveryone(men, 'side', true);
  enter(-4, 2, -9, 32, 3.4); await title(1); await toMarker(6, 2, '走到示羅', { color: '#ffe2a0' }); look(12.4, [6.6, 11, 9.4], { turn: 'up', up: [3.8, 3.3] });
  await tellAll(1, 7, { 1: { '會幕': () => { tent.mesh.visible = true; bg(tent.birth(3)); bg(light.to(1.3, 3)); play('creak'); play('light'); faceEveryone([...crowd, ...men], 'up'); }, '示羅': () => { showName(labelAt('示羅', 15, 6.8, -5), 3); } }, 2: { '七個支派': () => { faceEveryone(men, 'down'); tally('還有', 0, 7, '個支派', 1.2); play('low'); } }, 3: { '起': () => { age(); joshua.face('side'); faceEveryone(men, 'side', true); }, '要到幾時呢': () => { play('thud'); tremble(men, 0.05); } }, 4: { '三個人': () => play('step'), '寫明': () => play('chime') }, 5: { '七分': () => play('chime') }, 6: { '拈鬮': () => { bg(light.to(1.7, 1)); play('light'); } }, 7: { '祭司的職任': () => { play('harp'); glint(15, 3.4, -4.6, '#ffe2a0', 24); } } }, { hold: 0.8, last: 1.8 }); await fade(1, 1.5);
}
// ═════════ 二　走遍那地 ═════════
async function walkThroughTheLand() {
  const map = openMap(MAP_DAY, { from: '示羅' }); setMood('land'); await title(2); await walkToPlace('示劍', '跟著劃地勢的人出發', '#ffd070'); const teams = Array.from({ length: 3 }, (_, index) => new Actor('human:surveyor:side:ochre', 0, 0, { scale: 0.62, anim: true, fps: 8, shadow: true })), routes = [['示劍', '米吉多', '他泊', '夏瑣', '示羅'], ['示劍', '伯‧善', '基尼烈', '大比拉', '示羅'], ['示劍', '亞弗', '約帕', '別是巴', '示羅']]; let progress = 0;
  onUpdate(dt => teams.forEach((walker, index) => { const route = routes[index].map(name => spot(...PLACES[name])), at = progress * (route.length - 1), leg = Math.min(route.length - 2, Math.floor(at)), t = at - leg, [ax, az] = route[leg], [bx, bz] = route[leg + 1], x = ax + (bx - ax) * t, z = az + (bz - az) * t; walker.frame(dt); walker.flip = bx < ax; walker.p.set(x, Math.max(0.1, groundAt(x, z)), z); if (index === 0) me.auto = { x: x - 0.8, z: z + 1 }; }));
  bg(tween(24, t => { progress = t; }, t => t)); routes.forEach((route, index) => { for (let i = 0; i < route.length - 1; i++) map.glows.path(spot(...PLACES[route[i]]), spot(...PLACES[route[i + 1]]), ['#ffd070', '#ffb0a0', '#a8d8ff'][index], G.time + i * 6, 6, { bend: 0.02 }); });
  await tell(8, { '走遍那地': () => play('step'), '拈鬮': () => play('chime') }, { hold: 0.6 }); await tell(9, { '七分': () => { tally('分做', 1, 7, '分', 2); play('chime'); }, '回到示羅': () => play('step') }, { hold: 0.8 }); age(); await fade(1, 1.2);
  plain(LATE_DAY, { hill: 1, grass: 300, sun: [-0.2, 0.14] }); meetingTent(14, -6.2, 1.2); plant([[-9, -5.6, 'olive'], [30, -5.6, 'olive']]); const joshua = joshuaAt(12.6, -0.7, { old: true }), jar = lotJar(14, 0.3), surveyors = people([['surveyor', 6.4, -0.5, 'ochre'], ['surveyor', 5.2, -0.9, 'moss'], ['surveyor', 4, -0.5, 'sky']], { sp: 2.6 }), men = heads(7, 16, { spacing: 1.02 }), book = new Actor('register', 11.2, -0.4, { y: 1.5, scale: 1, shadow: false, birth: 0.001 }), light = presence(14, -5, 0.6, 9); joshua.face('side', true); faceEveryone(surveyors, 'side'); faceEveryone(men, 'side', true); shiftEveryone(surveyors, 3.4); bg(book.birth(1)); enter(0, 2, -8, 30, 3.4); look(12, [6.4, 10.8, 9.2], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
  await tell(10, { '耶和華面前': () => { bg(light.to(1.4, 1.2)); play('light'); joshua.face('up'); }, '拈鬮': () => { jar.draw(); }, '分給他們': () => { ['#ff7c8c', '#b8a4ff', '#e8f0ff', '#7ce0d0', '#ffe89a', '#8fc0ff', '#7ad8ff'].forEach((colour, index) => later(index * 0.45, () => jar.draw(colour))); play('harp'); } }, { hold: 3 }); await fade(1, 1.6);
}
// ═════════ 三　便雅憫的境界 ═════════
async function borderOfBenjamin() {
  const map = openMap(MAP_DAY, { from: '示羅' }); setMood('sky'); await title(3); await walkToPlace('伯‧曷拉', '走到約旦河邊', RED); await readPlaces(map, 11, 14, { colour: RED, art: null, border: true, cues: { 11: { '拈鬮': () => castLot(map, '便雅憫', 1), '中間': () => fillTribe(map, '便雅憫', { lead: false }) }, 12: { '起': () => age() } } });
  await readPlaces(map, 15, 20, { colour: RED, art: null, border: true, last: 2.2, cues: { 20: { '東界是約旦河': () => { leadTo('伯‧曷拉'); play('splash'); }, '便雅憫人': () => nameTribe(map, '便雅憫') } } }); await fade(1, 1.5);
}
// ═════════ 四　便雅憫的城 ═════════
async function citiesOfBenjamin() {
  const map = openMap(MAP_EVENING, { from: '伯‧曷拉', half: P2() ? 4.8 : 7.6 }); setMood('rest'); fillTribe(map, '便雅憫', { lead: false, label: false, seconds: 0.5, quiet: true }); await title(4); await walkToPlace('耶利哥', '走到耶利哥', RED); await readPlaces(map, 21, 28, { colour: RED, hold: 0.4, last: 2.8, seconds: 4.4, except: ['基列'], cues: { 24: { '十二座城': () => { tally('共', 0, 12, '座城', 1); play('chime'); } }, 25: { '起': () => age() }, 28: { '十四座城': () => { tally('共', 0, 14, '座城', 1); play('chime'); }, '便雅憫人': () => { nameTribe(map, '便雅憫'); play('harp'); } } } }); age(); await fade(1, 1.8);
}
export const SCENES = [tentAtShiloh, walkThroughTheLand, borderOfBenjamin, citiesOfBenjamin];
